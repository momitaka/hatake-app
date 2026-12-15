-- ビーツを公開から外す(見送り)。2026-12-15。公的資料が1件もなく、種苗会社2社(トーホク・タキイ)の資料だけで作っていたため。
-- 行は消さず status を draft に戻す(内容は残す。公的資料が見つかったら published に戻して再公開できる)
begin;
update veg_basic_info_defaults set status='draft', updated_at=now() where veg_key='beet';
commit;
select veg_key, status from veg_basic_info_defaults where veg_key='beet';
select count(*) as published_count from veg_basic_info_defaults where status='published';
