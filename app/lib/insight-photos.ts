// Foto asli (bukan ilustrasi) untuk hero image artikel Insights.
// Sumber: Unsplash, lisensi Unsplash (gratis untuk komersial, atribusi tidak wajib).
// - Media relations: "a man is surrounded by reporters and microphones" oleh Philippe Murray-Pietsch
//   https://unsplash.com/photos/bCDnGQThtyc
// - Digital visibility: laptop dengan statistik media sosial oleh Walls.io
//   https://unsplash.com/photos/zKyy5qarc7g
// - Strategic PR: "Man presenting to colleagues in a modern office meeting"
//   https://unsplash.com/photos/dekx74fJUt4
// Bila admin mengisi URL foto (http/https, bukan .svg) di CMS, foto itu yang dipakai.
type PhotoInput={category?:string|null;title?:string|null;cover_image_url?:string|null};
const PARAMS="?auto=format&fit=crop&q=75&w=1600&h=900&crop=faces,edges";
const PHOTOS={
 media:{src:"https://images.unsplash.com/photo-1675190282312-b87810694d0d"+PARAMS,alt:"Narasumber dikelilingi wartawan dan mikrofon dalam sesi wawancara media"},
 digital:{src:"https://images.unsplash.com/photo-1712904311048-dd345c13a7c2"+PARAMS,alt:"Laptop di meja kerja menampilkan statistik kinerja konten digital"},
 strategic:{src:"https://images.unsplash.com/photo-1758691736493-aa6d22c0f8a6"+PARAMS,alt:"Tim komunikasi berdiskusi strategi dalam rapat di kantor"}
};
export function insightPhoto(a:PhotoInput){
 const own=(a.cover_image_url||"").trim();
 if(/^https?:\/\//i.test(own)&&!/\.svg(\?|$)/i.test(own))return {src:own,alt:"Foto artikel: "+(a.title||"")};
 const text=((a.category||"")+" "+(a.title||"")).toLowerCase();
 if(text.includes("media")||text.includes("press")||text.includes("relations"))return PHOTOS.media;
 if(text.includes("digital")||text.includes("seo")||text.includes("visibility"))return PHOTOS.digital;
 return PHOTOS.strategic;
}
