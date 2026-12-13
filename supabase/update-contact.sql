-- Contact details + store timings. Safe to re-run.
-- Run once in Supabase → SQL Editor to enable the "Store timings" field in the
-- admin. (The phone/Instagram/map changes are also applied here, but have
-- already been pushed to the live row, so this mainly adds the store_hours column.)
begin;

alter table public.site_settings add column if not exists store_hours text;

update public.site_settings set
  phones        = array['+91 80179 69914']::text[],
  whatsapp      = '+918017969914',
  instagram_url = 'https://www.instagram.com/newankurfurnishers',
  facebook_url  = null,
  map_embed_url = 'https://www.google.com/maps?q=New+Ankur+Furnishers,+S.P.+Verma+Road,+Patna,+Bihar+800001&output=embed',
  store_hours   = 'Monday to Saturday · 10:30 AM – 8:00 PM'
where id = 1;

commit;
