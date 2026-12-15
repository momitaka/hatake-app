-- 基礎知識マスタ トマトを1つの種別(tomato)にまとめる。2026-12-16(TSK-94)。
-- 経緯: 大玉・中玉・ミニは、サイズ(果重)と1花房の着果数以外はほぼ同じ(調査: btwセッション「トマトの大玉・中玉・小玉の基礎情報」)。
-- 種別は「時期・手順のどちらかが別物になる単位」で分ける(TSK-79)ので、tomato 1行で持ち、違う2点を併記する。
-- アプリ側は js/helpers.js の別名(mini_tomato → tomato)でミニトマトも tomato の行を引く。IDは変えない。
-- 暫定: ミニの着果数(基本は絞らない・愛知県の試験で20果ほどに制限した例)は愛知県の1件のみ。中玉の着果数は資料に数値なし。画面には出さず、sources 欄に【暫定】と書く。
-- 先にアプリ側(別名)を push・デプロイしてから実行すること(実行後、mini_tomato の行は draft になり、別名が無いとミニトマトが「整備中」になる)。
begin;
update veg_basic_info_defaults
set basic_info = basic_info
  || jsonb_build_object(
    'size', $s$果重の目安は、大玉が100g以上(150g・200g以上とする資料もある)、中玉が30〜60g(佐賀県)から40〜150gまで資料で幅があり、ミニは30g以下。境界は資料で割れ、公的な統一基準は見つからない。$s$,
    'fruitThinning', $s$大玉は1花房3〜6果ほどに絞る。ミニは基本的に絞らない(愛知県の試験では、1花房20果ほどに制限した例がある)。中玉は資料に数値がなく、摘果して育てるなら大玉、房のまま育てるならミニに準じる。$s$
  )
  || jsonb_build_object('sources', jsonb_set(
      jsonb_set(basic_info->'sources', '{数値,機関}', to_jsonb((basic_info->'sources'->'数値'->>'機関') || '・佐賀県・農畜産業振興機構・愛知県')),
      '{数値,資料}', to_jsonb(regexp_replace(basic_info->'sources'->'数値'->>'資料', 'を加工して作成$', '') || '、佐賀県の資料(中玉の定義)https://www.pref.saga.lg.jp/kiji003100708/3_100708_up_bz5azt1d.pdf、農畜産業振興機構の資料(大・中・ミニの区分)https://alic.go.jp/content/001237377.pdf、愛知県の資料(ミニの着果制限。1件のみで【暫定】)https://www.pref.aichi.jp/uploaded/attachment/528025.pdf を加工して作成')
  )),
  updated_at = now()
where veg_key = 'tomato';
-- ミニトマトの行は使わなくなるので draft に戻す(内容は残す)
update veg_basic_info_defaults set status = 'draft', updated_at = now() where veg_key = 'mini_tomato';
commit;
select veg_key, status, basic_info->>'size' as size, basic_info->>'fruitThinning' as fruit_thinning from veg_basic_info_defaults where veg_key in ('tomato','mini_tomato');
