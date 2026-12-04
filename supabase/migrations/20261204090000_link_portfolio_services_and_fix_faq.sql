-- Keep the public portfolio connected to the service catalogue.
-- Without these links the "Layanan" filter on /karya.html is empty and the
-- order form cannot show examples for the selected service.

update public.studio_portfolio p
set service_id = s.id,
    updated_at = now()
from public.studio_services s
where s.slug = case p.title
    when 'Poster Event' then 'poster-flyer'
    when 'Poster Promosi' then 'poster-flyer'
    when 'Konten Sosial' then 'konten-media-sosial'
    when 'Banner Marketplace' then 'banner-marketplace'
    when 'Logo Design' then 'logo-profesional'
    when 'Presentasi' then 'desain-presentasi'
    when 'Foto Produk' then 'edit-foto-produk'
  end
  and p.service_id is distinct from s.id;

-- The answer explains the available output format, so the question should
-- ask about available formats rather than received formats.
update public.studio_faq
set question = 'Format file apa yang tersedia?',
    updated_at = now()
where question = 'Format file apa yang diterima?';
