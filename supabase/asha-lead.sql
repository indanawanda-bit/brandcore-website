-- Kontak yang ditinggalkan pengunjung lewat Asha (chat di brandcore.id) masuk ke Leads di ruang kerja sales.
-- Jalankan setelah ruang-kerja-sales.sql. Aman dijalankan berulang kali.
alter table sales.leads drop constraint if exists leads_source_check;
alter table sales.leads add constraint leads_source_check check (source in ('linkedin','wa','referral','website','pr_agency','siaran_pers','riset','kontak_db','file','lainnya'));

-- Hanya bisa menambah, tidak pernah membaca. Meminta kunci server yang sama dengan sales_api.
create or replace function public.site_lead(p_key text, p_name text, p_phone text, p_company text, p_note text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_phone text := sales.phone(p_phone);
  v_name text := left(trim(coalesce(p_name, '')), 120);
  v_company text := left(trim(coalesce(p_company, '')), 160);
  v_note text := left(trim(coalesce(p_note, '')), 1000);
  v_owner uuid; l sales.leads;
begin
  if not exists (select 1 from sales.config where api_key_hash = sales.sha(coalesce(p_key, ''))) then
    raise exception using errcode = '42501', message = 'Tidak diizinkan';
  end if;
  if v_name = '' then return '{"error":"Isi nama dulu ya, Kak."}'; end if;
  if char_length(v_phone) not between 9 and 15 then return '{"error":"Nomor WhatsApp belum benar. Contoh: 0812 3456 7890."}'; end if;
  perform pg_advisory_xact_lock(hashtext('site_lead'));
  if (select count(*) from sales.activities where note like 'Dari Asha di website.%' and created_at > now() - interval '1 day') >= 60 then
    return '{"error":"Lagi ramai banget, Kak. Langsung chat admin lewat WhatsApp aja ya."}';
  end if;

  select * into l from sales.leads where phone = v_phone order by created_at limit 1 for update;
  if found then
    -- Kontak lama: data yang sudah dirapikan sales tidak ditimpa, cukup dicatat dan dijadwalkan hari ini.
    if exists (select 1 from sales.activities where lead_id = l.id and note like 'Dari Asha di website.%' and created_at > now() - interval '1 hour') then return '{"ok":true}'; end if;
    update sales.leads set updated_at = now(), next_follow_up = case when status in ('deal','gagal') then next_follow_up else sales.today() end where id = l.id;
  else
    select id into v_owner from sales.members where role = 'admin' and active order by created_at limit 1;
    if v_owner is null then return '{"error":"Belum bisa disimpan. Langsung chat admin lewat WhatsApp aja ya, Kak."}'; end if;
    insert into sales.leads (owner_id, name, company, phone, source, notes, next_follow_up)
      values (v_owner, v_name, v_company, v_phone, 'website', v_note, sales.today()) returning * into l;
  end if;
  insert into sales.activities (lead_id, member_id, owner_id, type, note) values (l.id, l.owner_id, l.owner_id, 'catatan', v_note);
  return '{"ok":true}';
end $$;
revoke all on function public.site_lead(text, text, text, text, text) from public, authenticated;
grant execute on function public.site_lead(text, text, text, text, text) to anon;
notify pgrst, 'reload schema';
