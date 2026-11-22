-- シシトウ(shishito)に「辛くなる」注意を追加(モミタカ判断で資料1件のみを暫定掲載)。2026-11-22。他の項目は触らない
begin;
update veg_basic_info_defaults
set basic_info = jsonb_set(basic_info, '{harvestSigns}', to_jsonb('実が大きくなりすぎると辛くなるので、早めに収穫する。生育中に土が乾いても辛くなるため、水やりを欠かさない(香川県の資料1件のみ。2件目の公的資料が見つかるまでの暫定掲載)。'::text)),
    updated_by = 'claude #103'
where veg_key = 'shishito';
select veg_key, status, basic_info->>'harvestSigns' as harvest_signs from veg_basic_info_defaults where veg_key = 'shishito';
commit;
