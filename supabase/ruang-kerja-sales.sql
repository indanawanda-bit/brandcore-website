-- Ruang kerja tim sales (brandcore.id/sales).
--
-- Semua data ada di schema `sales`, terpisah dari tabel aplikasi CorePR dan tidak dibuka lewat API Supabase.
-- Satu-satunya pintu adalah fungsi public.sales_api, yang meminta dua hal:
--   1. kunci server (hanya ada di environment variable Vercel; di sini hanya disimpan sidik SHA-256-nya), dan
--   2. token sesi sales yang sedang masuk (juga hanya sidiknya yang disimpan).
-- Hak lihat/ubah (sales hanya leads miliknya, admin semua) diperiksa di dalam fungsi ini.
-- Aman dijalankan berulang kali.

create extension if not exists pgcrypto with schema extensions;
create schema if not exists sales;
revoke all on schema sales from public, anon, authenticated;

create table if not exists sales.config (
  only_row boolean primary key default true check (only_row),
  api_key_hash text not null
);

-- Teks template pesan yang diubah admin; yang tidak ada di sini memakai teks awal dari kode (app/sales/pesan.ts).
alter table sales.config add column if not exists templates jsonb not null default '{}'::jsonb;

create table if not exists sales.members (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  email text unique check (email = lower(email)),
  role text not null default 'sales' check (role in ('admin','sales')),
  active boolean not null default true,
  password_hash text,
  invite_hash text unique,
  invite_expires timestamptz,
  failed_count int not null default 0,
  locked_until timestamptz,
  last_login_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists sales.sessions (
  token_hash text primary key,
  member_id uuid not null references sales.members(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists sessions_member_idx on sales.sessions (member_id);

create table if not exists sales.leads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references sales.members(id),
  name text not null default '' check (char_length(name) <= 120),
  company text not null default '' check (char_length(company) <= 160),
  title text not null default '' check (char_length(title) <= 120),
  phone text not null default '' check (phone ~ '^[0-9]{0,18}$'),
  email text not null default '' check (char_length(email) <= 160),
  source text not null default 'lainnya' check (source in ('linkedin','wa','referral','website','pr_agency','siaran_pers','riset','kontak_db','file','lainnya')),
  status text not null default 'baru' check (status in ('baru','dihubungi','demo','penawaran','deal','gagal')),
  notes text not null default '' check (char_length(notes) <= 4000),
  value bigint check (value between 0 and 1000000000000),
  next_follow_up date,
  last_touch_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (name <> '' or company <> '')
);
create index if not exists leads_owner_created_idx on sales.leads (owner_id, created_at desc);
create index if not exists leads_phone_idx on sales.leads (phone) where phone <> '';
create index if not exists leads_email_idx on sales.leads (email) where email <> '';

create table if not exists sales.activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references sales.leads(id) on delete cascade,
  member_id uuid not null references sales.members(id),
  owner_id uuid not null references sales.members(id), -- pemilik lead saat itu; dasar hitungan target
  type text not null check (type in ('chat','telepon','email','demo','penawaran','catatan','status')),
  to_status text check (to_status in ('baru','dihubungi','demo','penawaran','deal','gagal')),
  note text not null default '' check (char_length(note) <= 2000),
  happened_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index if not exists activities_lead_idx on sales.activities (lead_id, happened_at desc);
create index if not exists activities_owner_idx on sales.activities (owner_id, happened_at desc);
create index if not exists activities_member_idx on sales.activities (member_id);

create table if not exists sales.targets (
  member_id uuid not null references sales.members(id) on delete cascade,
  month date not null check (extract(day from month) = 1),
  leads int not null default 0 check (leads between 0 and 100000),
  contacted int not null default 0 check (contacted between 0 and 100000),
  demos int not null default 0 check (demos between 0 and 100000),
  deals int not null default 0 check (deals between 0 and 100000),
  primary key (member_id, month)
);

-- Absensi sales: satu baris per orang per hari (tanggal Jakarta). Jam selalu dari server; hanya admin yang bisa mengoreksi, dengan alasan.
alter table sales.config add column if not exists late_after time not null default '09:00';
-- Jam pulang standar: terisi otomatis saat admin menekan Pulang di koreksi absensi.
alter table sales.config add column if not exists out_after time not null default '17:00';
alter table sales.config add column if not exists attendance_since date not null default (now() at time zone 'Asia/Jakarta')::date;

create table if not exists sales.attendance (
  member_id uuid not null references sales.members(id) on delete cascade,
  day date not null,
  status text not null check (status in ('hadir','dinas','izin','sakit')),
  check_in timestamptz,
  check_out timestamptz,
  late_after time, -- jam batas yang berlaku saat itu; kosong = tidak dinilai (akhir pekan). Mengubah jam batas tidak mengubah hari yang sudah lewat.
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  primary key (member_id, day),
  check (check_out is null or check_out >= check_in),
  check (case when status in ('hadir','dinas') then check_in is not null else check_in is null and check_out is null end)
);
create index if not exists attendance_day_idx on sales.attendance (day);

-- Jejak koreksi admin: isi sebelum dan sesudahnya tidak pernah ditimpa.
create table if not exists sales.attendance_fixes (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references sales.members(id) on delete cascade,
  day date not null,
  admin_id uuid not null references sales.members(id),
  reason text not null check (char_length(reason) between 3 and 300),
  before jsonb,
  after jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists attendance_fixes_idx on sales.attendance_fixes (member_id, day, created_at desc);
create index if not exists attendance_fixes_admin_idx on sales.attendance_fixes (admin_id);

-- Lapis kedua: RLS aktif tanpa kebijakan = tertutup untuk semua peran API.
alter table sales.config enable row level security;
alter table sales.members enable row level security;
alter table sales.sessions enable row level security;
alter table sales.leads enable row level security;
alter table sales.activities enable row level security;
alter table sales.targets enable row level security;
alter table sales.attendance enable row level security;
alter table sales.attendance_fixes enable row level security;
revoke all on all tables in schema sales from public, anon, authenticated;

create or replace function sales.sha(p text) returns text language sql immutable set search_path = '' as
$$ select encode(extensions.digest(p, 'sha256'), 'hex') $$;

create or replace function sales.fail(p text) returns void language plpgsql set search_path = '' as
$$ begin raise exception using errcode = 'SL001', message = p; end $$;

create or replace function sales.today() returns date language sql stable set search_path = '' as
$$ select (now() at time zone 'Asia/Jakarta')::date $$;

-- 0812..., +62 812..., 812... semuanya menjadi 62812...
create or replace function sales.phone(p text) returns text language sql immutable set search_path = '' as $$
  select case when d ~ '^0[1-9]' then '62' || substr(d, 2) when d ~ '^8' then '62' || d when d ~ '^620' then '62' || substr(d, 4) else d end
  from (select regexp_replace(coalesce(p, ''), '[^0-9]', '', 'g') d) x
$$;

create or replace function sales.stage(p text) returns int language sql immutable set search_path = '' as
$$ select array_position(array['baru','dihubungi','demo','penawaran','deal','gagal'], p) $$;

create or replace function sales.lead_json(l sales.leads) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', l.id, 'owner_id', l.owner_id, 'name', l.name, 'company', l.company, 'title', l.title,
    'phone', l.phone, 'email', l.email, 'source', l.source, 'status', l.status, 'notes', l.notes, 'value', l.value,
    'next_follow_up', l.next_follow_up, 'last_touch_at', l.last_touch_at, 'created_at', l.created_at)
$$;

create or replace function sales.member_json(m sales.members) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', m.id, 'name', m.name, 'email', m.email, 'role', m.role, 'active', m.active,
    'ready', m.password_hash is not null, 'last_login_at', m.last_login_at)
$$;

create or replace function sales.activities_json(p_lead uuid) returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(x.j order by x.happened_at desc, x.created_at desc), '[]'::jsonb) from (
    select a.happened_at, a.created_at, jsonb_build_object('id', a.id, 'type', a.type, 'to_status', a.to_status, 'note', a.note,
      'happened_at', a.happened_at, 'member_id', a.member_id, 'member', m.name) j
    from sales.activities a join sales.members m on m.id = a.member_id
    where a.lead_id = p_lead order by a.happened_at desc, a.created_at desc limit 300) x
$$;

-- Pencapaian per sales dalam satu bulan. Dihubungi/demo/deal dihitung per lead, bukan per kegiatan.
create or replace function sales.stats(p_month date) returns table (
  member_id uuid, leads int, contacted int, demos int, deals int, deal_value bigint, activities int)
language sql stable set search_path = '' as $$
  with b as (
    select (p_month::timestamp at time zone 'Asia/Jakarta') a, ((p_month + interval '1 month')::timestamp at time zone 'Asia/Jakarta') z
  ), nl as (
    select l.owner_id, count(*)::int n from sales.leads l, b where l.created_at >= b.a and l.created_at < b.z group by 1
  ), ev as (
    select a.owner_id, a.lead_id, max(l.value) as value, count(*) filter (where a.type <> 'status')::int n,
      bool_or(a.type in ('chat','telepon','email','demo','penawaran')
        or (a.to_status in ('dihubungi','demo','penawaran','deal') and l.status <> 'baru')) c,
      bool_or(a.type = 'demo' or (a.to_status = 'demo' and l.status not in ('baru','dihubungi'))) d,
      bool_or(a.to_status = 'deal' and l.status = 'deal') w
    from sales.activities a join sales.leads l on l.id = a.lead_id, b
    where a.happened_at >= b.a and a.happened_at < b.z group by 1, 2
  ), es as (
    select e.owner_id, count(*) filter (where c)::int c, count(*) filter (where d)::int d, count(*) filter (where w)::int w,
      coalesce(sum(e.value) filter (where w), 0)::bigint v, sum(n)::int n from ev e group by 1
  )
  select m.id, coalesce(nl.n, 0), coalesce(es.c, 0), coalesce(es.d, 0), coalesce(es.w, 0), coalesce(es.v, 0), coalesce(es.n, 0)
  from sales.members m left join nl on nl.owner_id = m.id left join es on es.owner_id = m.id
$$;

-- Target berlaku terus sampai diubah: dipakai baris terakhir pada atau sebelum bulan itu.
create or replace function sales.board(p_month date, p_me sales.members) returns jsonb language sql stable set search_path = '' as $$
  with s as (
    select m.id, m.name, m.active, st.*,
      rank() over (partition by m.active order by st.deals desc, st.demos desc, st.contacted desc, st.leads desc) as pos,
      count(*) over (partition by m.active) as total,
      (select jsonb_build_object('leads', t.leads, 'contacted', t.contacted, 'demos', t.demos, 'deals', t.deals)
         from sales.targets t where t.member_id = m.id and t.month <= p_month order by t.month desc limit 1) as target
    from sales.members m join sales.stats(p_month) st on st.member_id = m.id
    where m.role = 'sales' or st.leads + st.activities + st.deals > 0 or exists (select 1 from sales.targets t where t.member_id = m.id)
  )
  select coalesce(jsonb_agg(jsonb_build_object('member_id', s.id, 'name', s.name, 'active', s.active, 'leads', s.leads, 'contacted', s.contacted,
    'demos', s.demos, 'deals', s.deals, 'deal_value', s.deal_value, 'activities', s.activities, 'rank', s.pos, 'of', s.total,
    'target', coalesce(s.target, '{"leads":0,"contacted":0,"demos":0,"deals":0}'::jsonb)) order by s.active desc, s.pos, s.name), '[]'::jsonb)
  from s where p_me.role = 'admin' or s.id = p_me.id
$$;

-- Jumlah kegiatan per hari dan per pemilik lead, 12 minggu terakhir (untuk grafik di Beranda).
create or replace function sales.activity_days(p_me sales.members) returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('day', q.day, 'owner_id', q.owner_id, 'n', q.n) order by q.day), '[]'::jsonb) from (
    select (a.happened_at at time zone 'Asia/Jakarta')::date as day, a.owner_id, count(*)::int as n from sales.activities a
    where a.type <> 'status' and a.happened_at >= now() - interval '86 days' and (p_me.role = 'admin' or a.owner_id = p_me.id) group by 1, 2) q
$$;

---------- Absensi ----------
-- Senin sampai Jumat memakai jam batas; akhir pekan tidak dinilai terlambat.
create or replace function sales.late_limit(p_day date) returns time language sql stable set search_path = '' as
$$ select case when extract(isodow from p_day) < 6 then (select c.late_after from sales.config c) end $$;

-- `touched` = lead berbeda yang dicatat kegiatannya oleh orang itu pada hari itu; `fresh` = lead baru miliknya.
create or replace function sales.attendance_rows(p_from date, p_to date, p_me sales.members) returns jsonb language sql stable set search_path = '' as $$
  with b as (select (p_from::timestamp at time zone 'Asia/Jakarta') a, ((p_to + 1)::timestamp at time zone 'Asia/Jakarta') z),
  t as (
    select a.member_id, (a.created_at at time zone 'Asia/Jakarta')::date as day, count(distinct a.lead_id)::int n
    from sales.activities a, b where a.created_at >= b.a and a.created_at < b.z group by 1, 2
  ), f as (
    select l.owner_id, (l.created_at at time zone 'Asia/Jakarta')::date as day, count(*)::int n
    from sales.leads l, b where l.created_at >= b.a and l.created_at < b.z group by 1, 2
  )
  select coalesce(jsonb_agg(jsonb_build_object('member_id', x.member_id, 'day', x.day, 'status', x.status, 'check_in', x.check_in, 'check_out', x.check_out,
    'late', x.status = 'hadir' and x.late_after is not null and date_trunc('minute', x.check_in at time zone 'Asia/Jakarta')::time > x.late_after,
    'note', x.note, 'touched', coalesce(t.n, 0), 'fresh', coalesce(f.n, 0),
    'fix', (select jsonb_build_object('by', m.name, 'reason', q.reason, 'at', q.created_at) from sales.attendance_fixes q join sales.members m on m.id = q.admin_id
      where q.member_id = x.member_id and q.day = x.day order by q.created_at desc limit 1)) order by x.day desc, x.check_in), '[]'::jsonb)
  from sales.attendance x left join t on t.member_id = x.member_id and t.day = x.day left join f on f.owner_id = x.member_id and f.day = x.day
  where x.day between p_from and p_to and (p_me.role = 'admin' or x.member_id = p_me.id)
$$;

create or replace function sales.attendance_today(p_me sales.members) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('late_after', to_char(c.late_after, 'HH24:MI'), 'out_after', to_char(c.out_after, 'HH24:MI'), 'since', c.attendance_since, 'rows', sales.attendance_rows(sales.today(), sales.today(), p_me)) from sales.config c
$$;

create or replace function sales.attendance_api(p_action text, d jsonb, me sales.members) returns jsonb language plpgsql set search_path = '' as $$
declare
  x sales.attendance; m sales.members; v_day date := sales.today(); v_month date; v_status text; v_note text; v_in timestamptz; v_out timestamptz; v_before jsonb; c sales.config;
begin
  if p_action = 'attendance_month' then
    v_month := date_trunc('month', coalesce((d->>'month')::date, v_day))::date;
    return jsonb_build_object('month', v_month, 'rows', sales.attendance_rows(v_month, (v_month + interval '1 month')::date - 1, me),
      'people', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'active', p.active, 'joined', (p.created_at at time zone 'Asia/Jakarta')::date) order by p.active desc, p.name), '[]'::jsonb)
        from sales.members p where p.role = 'sales' and (me.role = 'admin' or p.id = me.id)));
  end if;

  if p_action = 'attendance_mark' then
    if me.role <> 'sales' then perform sales.fail('Absensi hanya untuk akun sales.'); end if;
    v_status := d->>'status';
    v_note := left(trim(coalesce(d->>'note', '')), 500);
    if v_status is null or v_status not in ('hadir','dinas','izin','sakit') then perform sales.fail('Pilihan absen tidak dikenal.'); end if;
    if v_status = 'izin' and v_note = '' then perform sales.fail('Tulis alasan izinnya dulu.'); end if;
    v_in := case when v_status in ('hadir','dinas') then now() end;
    insert into sales.attendance (member_id, day, status, check_in, late_after, note) values (me.id, v_day, v_status, v_in, sales.late_limit(v_day), v_note)
      on conflict (member_id, day) do nothing returning * into x;
    if x.member_id is null then
      -- Yang sudah telanjur izin atau sakit boleh absen masuk; yang sudah masuk tidak bisa mengulang jamnya.
      update sales.attendance a set status = v_status, check_in = v_in, note = case when v_note <> '' then v_note else a.note end
        where a.member_id = me.id and a.day = v_day and a.check_in is null returning * into x;
      if x.member_id is null then perform sales.fail('Absen masuk hari ini sudah tercatat. Kalau ada yang keliru, minta admin mengoreksi.'); end if;
    end if;
    return sales.attendance_today(me);
  end if;

  if p_action = 'attendance_out' then
    update sales.attendance a set check_out = now(), note = coalesce(left(trim(d->>'note'), 500), a.note)
      where a.member_id = me.id and a.day = v_day and a.check_in is not null and a.check_out is null returning * into x;
    if x.member_id is null then perform sales.fail('Absen pulang belum bisa dicatat: hari ini belum absen masuk, atau sudah absen pulang.'); end if;
    return sales.attendance_today(me);
  end if;

  if p_action = 'attendance_note' then
    update sales.attendance a set note = left(trim(coalesce(d->>'note', '')), 500) where a.member_id = me.id and a.day = v_day returning * into x;
    if x.member_id is null then perform sales.fail('Absen masuk dulu, baru tulis catatan.'); end if;
    return sales.attendance_today(me);
  end if;

  if me.role <> 'admin' then perform sales.fail('Hanya admin yang bisa melakukan ini.'); end if;

  if p_action = 'attendance_limit' then
    if coalesce(d->>'late_after', '') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then perform sales.fail('Isi jam masuk, misalnya 09:00.'); end if;
    if coalesce(d->>'out_after', '17:00') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then perform sales.fail('Isi jam pulang, misalnya 17:00.'); end if;
    select * into c from sales.config where only_row;
    if coalesce((d->>'out_after')::time, c.out_after) <= (d->>'late_after')::time then perform sales.fail('Jam pulang harus setelah jam masuk.'); end if;
    update sales.config set late_after = (d->>'late_after')::time, out_after = coalesce((d->>'out_after')::time, out_after) where only_row;
    return sales.attendance_today(me);
  end if;

  -- Jam bisa ditulis sendiri ("09:15") atau "auto": jam yang sudah tercatat dipertahankan, yang kosong diisi jam standar
  -- (atau jam sekarang kalau jam standarnya belum lewat). Untuk pulang, "keep" berarti biarkan seperti sekarang.
  if p_action = 'attendance_fix' then
    select * into m from sales.members where id = (d->>'member_id')::uuid and role = 'sales';
    if m.id is null then perform sales.fail('Akun sales ini tidak ditemukan.'); end if;
    v_day := (d->>'day')::date;
    v_status := d->>'status';
    if v_day is null or v_day > sales.today() then perform sales.fail('Tanggalnya belum lewat, jadi belum bisa dikoreksi.'); end if;
    if v_status is null or v_status not in ('hadir','dinas','izin','sakit') then perform sales.fail('Pilih status dulu.'); end if;
    select * into c from sales.config where only_row;
    select * into x from sales.attendance a where a.member_id = m.id and a.day = v_day for update;
    if found then v_before := jsonb_build_object('status', x.status, 'check_in', x.check_in, 'check_out', x.check_out); end if;
    if v_status in ('hadir','dinas') then
      if d->>'in' = 'auto' then v_in := coalesce(x.check_in, least((v_day + c.late_after) at time zone 'Asia/Jakarta', now()));
      elsif coalesce(d->>'in', '') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then perform sales.fail('Isi jam masuk.');
      else v_in := (v_day + (d->>'in')::time) at time zone 'Asia/Jakarta'; end if;
      if d->>'out' = 'keep' then v_out := x.check_out;
      elsif d->>'out' = 'auto' then v_out := coalesce(x.check_out, least((v_day + c.out_after) at time zone 'Asia/Jakarta', now()));
        if v_out < v_in then perform sales.fail('Jam masuknya lewat dari jam pulang standar. Isi lewat Atur jam sendiri.'); end if;
      elsif coalesce(d->>'out', '') !~ '^(([01][0-9]|2[0-3]):[0-5][0-9])?$' then perform sales.fail('Jam pulang belum benar.');
      else v_out := (v_day + nullif(d->>'out', '')::time) at time zone 'Asia/Jakarta'; end if;
      if v_out < v_in then perform sales.fail('Jam pulang harus setelah jam masuk.'); end if;
      if greatest(v_in, v_out) > now() then perform sales.fail('Jamnya belum lewat. Periksa lagi jam masuk dan pulang.'); end if;
    end if;
    insert into sales.attendance (member_id, day, status, check_in, check_out, late_after) values (m.id, v_day, v_status, v_in, v_out, sales.late_limit(v_day))
      on conflict (member_id, day) do update set status = excluded.status, check_in = excluded.check_in, check_out = excluded.check_out;
    insert into sales.attendance_fixes (member_id, day, admin_id, reason, before, after)
      values (m.id, v_day, me.id, case when char_length(trim(coalesce(d->>'reason', ''))) < 3 then 'Tanpa keterangan' else left(trim(d->>'reason'), 300) end, v_before, jsonb_build_object('status', v_status, 'check_in', v_in, 'check_out', v_out));
    return sales.attendance_today(me);
  end if;

  perform sales.fail('Perintah tidak dikenal.');
  return null;
end $$;

create or replace function sales.own_lead(p_id uuid, p_me sales.members) returns sales.leads language plpgsql set search_path = '' as $$
declare l sales.leads;
begin
  select * into l from sales.leads where id = p_id and (p_me.role = 'admin' or owner_id = p_me.id) for update;
  if not found then perform sales.fail('Lead ini tidak ditemukan atau sudah dipindahkan ke sales lain.'); end if;
  return l;
end $$;

create or replace function sales.open_session(p_member uuid, p_token text) returns void language plpgsql set search_path = '' as $$
begin
  if coalesce(char_length(p_token), 0) < 40 then perform sales.fail('Sesi tidak sah.'); end if;
  delete from sales.sessions where expires_at < now();
  insert into sales.sessions (token_hash, member_id, expires_at) values (sales.sha(p_token), p_member, now() + interval '30 days');
  update sales.members set failed_count = 0, locked_until = null, last_login_at = now() where id = p_member;
end $$;

create or replace function public.sales_api(p_key text, p_token text, p_action text, p_data jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  d jsonb := coalesce(p_data, '{}'::jsonb);
  me sales.members; m sales.members; l sales.leads; r jsonb;
  v_id uuid; v_owner uuid; v_month date; v_status text; v_type text; v_phone text; v_email text; v_at timestamptz; v_n int; v_dup int := 0; v_bad int := 0; v_add int := 0;
begin
  if not exists (select 1 from sales.config where api_key_hash = sales.sha(coalesce(p_key, ''))) then
    raise exception using errcode = '42501', message = 'Tidak diizinkan';
  end if;

  ---------- Tanpa sesi ----------
  if p_action = 'login' then
    select * into m from sales.members where email = lower(trim(d->>'email')) and active and password_hash is not null for update;
    if m.id is null then
      perform extensions.crypt(coalesce(d->>'password', ''), extensions.gen_salt('bf', 10)); -- waktu jawab disamakan
      return '{"error":"Email atau password belum cocok."}';
    end if;
    if m.locked_until > now() then return '{"error":"Terlalu banyak percobaan. Coba lagi 10 menit lagi."}'; end if;
    if m.password_hash <> extensions.crypt(coalesce(d->>'password', ''), m.password_hash) then
      update sales.members set failed_count = case when failed_count >= 7 then 0 else failed_count + 1 end,
        locked_until = case when failed_count >= 7 then now() + interval '10 minutes' end where id = m.id;
      return '{"error":"Email atau password belum cocok."}';
    end if;
    perform sales.open_session(m.id, d->>'token');
    return '{"ok":true}';
  end if;

  if p_action in ('invite', 'activate') then
    select * into m from sales.members where invite_hash = sales.sha(coalesce(d->>'code', '')) and invite_expires > now() and active for update;
    if m.id is null then return '{"error":"Tautan ini sudah dipakai atau kedaluwarsa. Minta tautan baru ke admin."}'; end if;
    if p_action = 'invite' then return jsonb_build_object('name', m.name, 'email', m.email); end if;
    v_email := coalesce(m.email, lower(trim(d->>'email')));
    if v_email is null or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then return '{"error":"Tulis alamat email yang lengkap."}'; end if;
    if char_length(coalesce(d->>'password', '')) < 8 or octet_length(d->>'password') > 72 then return '{"error":"Password minimal 8 karakter, maksimal 72."}'; end if;
    if exists (select 1 from sales.members where email = v_email and id <> m.id) then return '{"error":"Email ini sudah dipakai akun lain."}'; end if;
    update sales.members set email = v_email, name = coalesce(nullif(left(trim(d->>'name'), 80), ''), name),
      password_hash = extensions.crypt(d->>'password', extensions.gen_salt('bf', 10)), invite_hash = null, invite_expires = null where id = m.id;
    delete from sales.sessions where member_id = m.id;
    perform sales.open_session(m.id, d->>'token');
    return '{"ok":true}';
  end if;

  ---------- Wajib masuk ----------
  select mm.* into me from sales.sessions s join sales.members mm on mm.id = s.member_id
    where s.token_hash = sales.sha(coalesce(p_token, '')) and s.expires_at > now() and mm.active;
  if me.id is null then raise exception using errcode = 'SL401', message = 'Silakan masuk lagi.'; end if;

  if p_action = 'me' then return sales.member_json(me); end if;
  if p_action = 'logout' then delete from sales.sessions where token_hash = sales.sha(p_token); return '{"ok":true}'; end if;

  if p_action = 'password' then
    if me.password_hash <> extensions.crypt(coalesce(d->>'old', ''), me.password_hash) then return '{"error":"Password lama belum cocok."}'; end if;
    if char_length(coalesce(d->>'new', '')) < 8 or octet_length(d->>'new') > 72 then return '{"error":"Password baru minimal 8 karakter, maksimal 72."}'; end if;
    update sales.members set password_hash = extensions.crypt(d->>'new', extensions.gen_salt('bf', 10)) where id = me.id;
    delete from sales.sessions where member_id = me.id and token_hash <> sales.sha(p_token);
    return '{"ok":true}';
  end if;

  if p_action = 'name_save' then
    if trim(coalesce(d->>'name', '')) = '' then perform sales.fail('Isi nama dulu.'); end if;
    update sales.members set name = left(trim(d->>'name'), 80) where id = me.id returning * into me;
    return sales.member_json(me);
  end if;

  if p_action in ('load', 'board') then
    v_month := date_trunc('month', coalesce((d->>'month')::date, sales.today()))::date;
    if p_action = 'board' then return jsonb_build_object('month', v_month, 'board', sales.board(v_month, me)); end if;
    return jsonb_build_object(
      'me', sales.member_json(me), 'today', sales.today(), 'month', v_month, 'board', sales.board(v_month, me), 'activity_days', sales.activity_days(me), 'templates', (select c.templates from sales.config c), 'attendance', sales.attendance_today(me),
      'members', (select coalesce(jsonb_agg(sales.member_json(x) order by x.active desc, x.name), '[]'::jsonb) from sales.members x where me.role = 'admin' or x.id = me.id),
      'leads', (select coalesce(jsonb_agg(sales.lead_json(x) order by x.created_at desc), '[]'::jsonb) from sales.leads x where me.role = 'admin' or x.owner_id = me.id),
      'recent', (select coalesce(jsonb_agg(q.j order by q.created_at desc), '[]'::jsonb) from (
        select a.created_at, jsonb_build_object('id', a.id, 'lead_id', a.lead_id, 'type', a.type, 'to_status', a.to_status, 'note', left(a.note, 160),
          'happened_at', a.happened_at, 'created_at', a.created_at, 'member', mm.name, 'lead', coalesce(nullif(x.name, ''), x.company)) j
        from sales.activities a join sales.leads x on x.id = a.lead_id join sales.members mm on mm.id = a.member_id
        where me.role = 'admin' or x.owner_id = me.id order by a.created_at desc limit 10) q));
  end if;

  if p_action like 'attendance%' then return sales.attendance_api(p_action, d, me); end if;

  if p_action = 'lead_get' then
    l := sales.own_lead((d->>'id')::uuid, me);
    return jsonb_build_object('lead', sales.lead_json(l), 'activities', sales.activities_json(l.id));
  end if;

  if p_action = 'lead_save' then
    v_id := (d->>'id')::uuid;
    v_phone := sales.phone(d->>'phone');
    v_email := lower(trim(coalesce(d->>'email', '')));
    if trim(coalesce(d->>'name', '')) = '' and trim(coalesce(d->>'company', '')) = '' then perform sales.fail('Isi nama atau perusahaan dulu.'); end if;
    if v_phone <> '' and char_length(v_phone) not between 8 and 18 then perform sales.fail('Nomor WhatsApp belum benar. Contoh: 0812 3456 7890.'); end if;
    if v_email <> '' and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then perform sales.fail('Alamat email belum lengkap.'); end if;
    if v_id is not null then l := sales.own_lead(v_id, me); end if;
    v_owner := case when me.role = 'admin' then coalesce((d->>'owner_id')::uuid, l.owner_id, me.id) else me.id end;
    if v_owner is distinct from l.owner_id and not exists (select 1 from sales.members where id = v_owner and active) then perform sales.fail('Sales yang dipilih sudah tidak aktif.'); end if;
    select x.owner_id into v_owner from sales.leads x where x.id is distinct from v_id
      and ((v_phone <> '' and x.phone = v_phone) or (v_email <> '' and x.email = v_email)) order by (x.owner_id = me.id) desc limit 1;
    if found then
      if me.role = 'admin' or v_owner = me.id then perform sales.fail('Kontak ini sudah ada di database leads. Cari dengan nomor atau emailnya.');
      else perform sales.fail('Kontak ini sudah ditangani sales lain. Tanyakan ke admin.'); end if;
    end if;
    v_owner := case when me.role = 'admin' then coalesce((d->>'owner_id')::uuid, l.owner_id, me.id) else me.id end;
    v_status := coalesce(d->>'status', l.status, 'baru');
    if v_id is null then
      insert into sales.leads (owner_id, name, company, title, phone, email, source, status, notes, value, next_follow_up)
      values (v_owner, trim(coalesce(d->>'name', '')), trim(coalesce(d->>'company', '')), trim(coalesce(d->>'title', '')), v_phone, v_email,
        coalesce(d->>'source', 'lainnya'), v_status, trim(coalesce(d->>'notes', '')), (d->>'value')::bigint,
        case when v_status in ('deal','gagal') then null else (d->>'next_follow_up')::date end) returning * into l;
      if v_status <> 'baru' then
        insert into sales.activities (lead_id, member_id, owner_id, type, to_status) values (l.id, me.id, l.owner_id, 'status', v_status);
        update sales.leads set last_touch_at = now() where id = l.id returning * into l;
      end if;
    else
      if v_status <> l.status then
        insert into sales.activities (lead_id, member_id, owner_id, type, to_status) values (l.id, me.id, v_owner, 'status', v_status);
      end if;
      update sales.leads set owner_id = v_owner, name = trim(coalesce(d->>'name', '')), company = trim(coalesce(d->>'company', '')), title = trim(coalesce(d->>'title', '')),
        phone = v_phone, email = v_email, source = coalesce(d->>'source', source), notes = trim(coalesce(d->>'notes', '')), value = (d->>'value')::bigint,
        next_follow_up = case when v_status in ('deal','gagal') then null else (d->>'next_follow_up')::date end,
        last_touch_at = case when v_status <> status then now() else last_touch_at end, status = v_status, updated_at = now()
      where id = v_id returning * into l;
    end if;
    return jsonb_build_object('lead', sales.lead_json(l), 'activities', sales.activities_json(l.id));
  end if;

  if p_action = 'lead_status' then
    l := sales.own_lead((d->>'id')::uuid, me);
    v_status := d->>'status';
    if v_status is distinct from l.status then
      insert into sales.activities (lead_id, member_id, owner_id, type, to_status, note) values (l.id, me.id, l.owner_id, 'status', v_status, trim(coalesce(d->>'note', '')));
      update sales.leads set status = v_status, last_touch_at = now(), updated_at = now(),
        next_follow_up = case when v_status in ('deal','gagal') then null else next_follow_up end where id = l.id returning * into l;
    end if;
    return jsonb_build_object('lead', sales.lead_json(l), 'activities', sales.activities_json(l.id));
  end if;

  if p_action = 'activity_add' then
    l := sales.own_lead((d->>'lead_id')::uuid, me);
    v_type := d->>'type';
    if v_type = 'status' then perform sales.fail('Jenis kegiatan tidak dikenal.'); end if;
    v_at := case when d->>'date' is null or (d->>'date')::date = sales.today() then now()
      else ((d->>'date')::date + time '12:00') at time zone 'Asia/Jakarta' end;
    if v_at > now() then perform sales.fail('Tanggal kegiatan tidak boleh di masa depan. Untuk rencana, isi follow-up berikutnya.'); end if;
    -- Status ikut maju otomatis, tidak pernah mundur, dan tidak membuka lead yang sudah selesai.
    v_status := case v_type when 'demo' then 'demo' when 'penawaran' then 'penawaran' when 'catatan' then null else 'dihubungi' end;
    if l.status in ('deal','gagal') or sales.stage(v_status) <= sales.stage(l.status) then v_status := null; end if;
    insert into sales.activities (lead_id, member_id, owner_id, type, to_status, note, happened_at)
      values (l.id, me.id, l.owner_id, v_type, v_status, trim(coalesce(d->>'note', '')), v_at);
    update sales.leads set status = coalesce(v_status, status), last_touch_at = greatest(last_touch_at, v_at), updated_at = now(),
      next_follow_up = case when status in ('deal','gagal') then null when d ? 'next_follow_up' then (d->>'next_follow_up')::date else next_follow_up end
      where id = l.id returning * into l;
    return jsonb_build_object('lead', sales.lead_json(l), 'activities', sales.activities_json(l.id));
  end if;

  if p_action = 'activity_delete' then
    select a.lead_id into v_id from sales.activities a where a.id = (d->>'id')::uuid and a.type <> 'status' and (me.role = 'admin' or a.member_id = me.id);
    if v_id is null then perform sales.fail('Catatan ini tidak bisa dihapus.'); end if;
    l := sales.own_lead(v_id, me);
    delete from sales.activities where id = (d->>'id')::uuid;
    update sales.leads set last_touch_at = (select max(happened_at) from sales.activities where lead_id = l.id) where id = l.id returning * into l;
    return jsonb_build_object('lead', sales.lead_json(l), 'activities', sales.activities_json(l.id));
  end if;

  if p_action = 'leads_import' then
    v_owner := case when me.role = 'admin' then coalesce((d->>'owner_id')::uuid, me.id) else me.id end;
    if not exists (select 1 from sales.members where id = v_owner and active) then perform sales.fail('Sales yang dipilih sudah tidak aktif.'); end if;
    if jsonb_array_length(d->'rows') > 500 then perform sales.fail('Terlalu banyak baris sekaligus.'); end if;
    for r in select value from jsonb_array_elements(d->'rows') loop
      v_phone := sales.phone(r->>'phone');
      if char_length(v_phone) not between 8 and 18 then v_phone := ''; end if;
      v_email := lower(trim(coalesce(r->>'email', '')));
      if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then v_email := ''; end if;
      if trim(coalesce(r->>'name', '')) = '' and trim(coalesce(r->>'company', '')) = '' then v_bad := v_bad + 1; continue; end if;
      if exists (select 1 from sales.leads x where (v_phone <> '' and x.phone = v_phone) or (v_email <> '' and x.email = v_email)
        or (v_phone = '' and v_email = '' and x.owner_id = v_owner and lower(x.name) = lower(trim(coalesce(r->>'name', ''))) and lower(x.company) = lower(trim(coalesce(r->>'company', ''))))) then
        v_dup := v_dup + 1; continue;
      end if;
      v_status := coalesce(r->>'status', 'baru');
      insert into sales.leads (owner_id, name, company, title, phone, email, source, status, notes, value, next_follow_up, created_at)
      values (v_owner, left(trim(coalesce(r->>'name', '')), 120), left(trim(coalesce(r->>'company', '')), 160), left(trim(coalesce(r->>'title', '')), 120), v_phone, left(v_email, 160),
        coalesce(r->>'source', 'lainnya'), v_status, left(trim(coalesce(r->>'notes', '')), 4000), (r->>'value')::bigint,
        case when v_status in ('deal','gagal') then null else (r->>'next_follow_up')::date end,
        least(now(), coalesce(((r->>'created')::date + time '12:00') at time zone 'Asia/Jakarta', now())));
      v_add := v_add + 1;
    end loop;
    return jsonb_build_object('added', v_add, 'duplicates', v_dup, 'invalid', v_bad);
  end if;

  ---------- Khusus admin ----------
  if me.role <> 'admin' then perform sales.fail('Hanya admin yang bisa melakukan ini.'); end if;

  if p_action = 'lead_delete' then
    delete from sales.leads where id = (d->>'id')::uuid;
    return '{"ok":true}';
  end if;

  if p_action = 'member_add' then
    v_email := lower(trim(coalesce(d->>'email', '')));
    if trim(coalesce(d->>'name', '')) = '' then perform sales.fail('Isi nama sales dulu.'); end if;
    if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then perform sales.fail('Tulis alamat email yang lengkap.'); end if;
    if exists (select 1 from sales.members where email = v_email) then perform sales.fail('Email ini sudah punya akun.'); end if;
    if coalesce(char_length(d->>'code'), 0) < 40 then perform sales.fail('Kode undangan tidak sah.'); end if;
    insert into sales.members (name, email, role, invite_hash, invite_expires)
      values (left(trim(d->>'name'), 80), v_email, coalesce(d->>'role', 'sales'), sales.sha(d->>'code'), now() + interval '7 days') returning * into m;
    return sales.member_json(m);
  end if;

  if p_action = 'member_invite' then
    if coalesce(char_length(d->>'code'), 0) < 40 then perform sales.fail('Kode undangan tidak sah.'); end if;
    update sales.members set invite_hash = sales.sha(d->>'code'), invite_expires = now() + interval '7 days'
      where id = (d->>'id')::uuid and active returning * into m;
    if m.id is null then perform sales.fail('Akun ini sedang nonaktif.'); end if;
    return sales.member_json(m);
  end if;

  if p_action = 'member_active' then
    if (d->>'id')::uuid = me.id then perform sales.fail('Akun sendiri tidak bisa dinonaktifkan.'); end if;
    update sales.members set active = (d->>'active')::boolean, invite_hash = null, invite_expires = null, failed_count = 0, locked_until = null
      where id = (d->>'id')::uuid returning * into m;
    if not m.active then delete from sales.sessions where member_id = m.id; end if;
    return sales.member_json(m);
  end if;

  if p_action = 'member_transfer' then
    if not exists (select 1 from sales.members where id = (d->>'to')::uuid and active) then perform sales.fail('Sales tujuan sudah tidak aktif.'); end if;
    update sales.leads set owner_id = (d->>'to')::uuid, updated_at = now() where owner_id = (d->>'from')::uuid and status not in ('deal','gagal');
    get diagnostics v_n = row_count;
    return jsonb_build_object('moved', v_n);
  end if;

  if p_action = 'template_save' then
    if coalesce(d->>'key', '') !~ '^[ts]:[a-z-]{2,30}$' then perform sales.fail('Template tidak dikenal.'); end if;
    if d->>'body' is null then update sales.config set templates = templates - (d->>'key') where only_row;
    else
      if trim(d->>'body') = '' then perform sales.fail('Isi pesannya masih kosong.'); end if;
      if char_length(d->>'body') > 3000 or char_length(coalesce(d->>'subject', '')) > 200 then perform sales.fail('Pesannya terlalu panjang.'); end if;
      update sales.config set templates = templates || jsonb_build_object(d->>'key', jsonb_build_object('body', trim(d->>'body'), 'subject', trim(coalesce(d->>'subject', '')))) where only_row;
    end if;
    return (select templates from sales.config);
  end if;

  if p_action = 'target_save' then
    v_month := date_trunc('month', (d->>'month')::date)::date;
    insert into sales.targets (member_id, month, leads, contacted, demos, deals)
      values ((d->>'member_id')::uuid, v_month, (d->>'leads')::int, (d->>'contacted')::int, (d->>'demos')::int, (d->>'deals')::int)
      on conflict (member_id, month) do update set leads = excluded.leads, contacted = excluded.contacted, demos = excluded.demos, deals = excluded.deals;
    return jsonb_build_object('month', v_month, 'board', sales.board(v_month, me));
  end if;

  perform sales.fail('Perintah tidak dikenal.');
  return null;
end $$;

revoke all on all functions in schema sales from public, anon, authenticated;
revoke all on function public.sales_api(text, text, text, jsonb) from public, authenticated;
grant execute on function public.sales_api(text, text, text, jsonb) to anon;
notify pgrst, 'reload schema';
