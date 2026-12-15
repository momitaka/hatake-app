-- 基礎知識マスタ整備 #11(レタスのみ)。2026-12-15。公開(published)で登録。regional_scheduleは触らない
-- 注意【暫定掲載】(モミタカ承認 2026-12-15): 公的資料が2件しか見つからなかったため、入れた項目は全て【暫定】。①温度(発芽適温・限界・生育適温)は長野県「主な葉洋菜類の発芽適温と育苗温度のめやす」「主な葉洋菜類(根菜類)の生育適温のめやす」1件のみ。②高温での結球不良・とう立ち、多湿に弱いことは農畜産業振興機構(ALIC)「野菜情報 2025年5月号 レタスの需給動向」1件のみ。sources 欄にも【暫定】と明記。画面には出ない。公的資料が増えたら【暫定】を外し、時期・土の酸度・株間・収穫の目安・病害虫を足す
-- ラディッシュ・ルッコラは、公的資料(県・市・農研機構・ALIC)がほぼ見つからず(奈良県「菜園づくりのポイント」にもページなし)、今回は見送り(モミタカ判断 2026-12-15)
-- 商業法人の資料は使っていない(検索で目にした種苗会社等の資料は転記していない)。tempZones・yieldPerPlant・size は公的資料が無いため入れていない。薬剤の記載なし
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('lettuce', $json${
 "family": "キク科",
 "scientificName": "Lactuca sativa",
 "edibleParts": "葉。生で食べるのが一般的。葉や茎を切ると白い乳状の液が出る(農畜産業振興機構)。",
 "germinationTemp": "発芽適温は18〜20℃で、25℃が高温の限界(長野県)。",
 "sproutingTemp": "生育適温は15〜22℃。25℃が高温の限界で、最低は4〜8℃(長野県)。",
 "coldTolerance": "生育の最低温度は4〜8℃(長野県)。",
 "heatTolerance": "冷涼な気候を好む。25℃を超える高温が続くと、育ちや結球が悪くなり、とう立ちの危険が出てくる(農畜産業振興機構、長野県)。",
 "wetTolerance": "多湿に弱い。雨が続くと病気で腐りやすい(農畜産業振興機構)。",
 "seasons": {
  "sowing": "産地では、夏は冷涼な高冷地、冬は暖地で作り、産地を移して一年中出荷している(農畜産業振興機構)。"
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/hayousai-ondo.pdf",
   "機関": "長野県【暫定】",
   "資料": "【暫定・公的資料1件のみ】長野県(農業改良普及センター等の技術情報)「主な葉洋菜類の発芽適温と育苗温度のめやす」「主な葉洋菜類(根菜類)の生育適温のめやす」(参考:野菜栽培指標(長野県)、農業技術大系) https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/hayousai-ondo.pdf のみ。発芽適温18〜20℃・高温限界25℃・生育適温15〜22℃・最低4〜8℃",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://vegetable.alic.go.jp/yasaijoho/yasai/2505_yasai1.html",
   "機関": "農畜産業振興機構(ALIC)【暫定】",
   "資料": "【暫定・公的資料1件のみ】農畜産業振興機構「野菜情報 2025年5月号 今月の野菜 レタスの需給動向」 https://vegetable.alic.go.jp/yasaijoho/yasai/2505_yasai1.html のみ。産地リレー(夏は高冷地・冬は暖地)の記載。家庭菜園のまき時期・収穫日数は公的資料が見つからず入れていない",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://vegetable.alic.go.jp/yasaijoho/yasai/2505_yasai1.html",
   "機関": "農畜産業振興機構(ALIC)【暫定】",
   "資料": "【暫定・公的資料1件のみ】農畜産業振興機構「野菜情報 2025年5月号 今月の野菜 レタスの需給動向」 https://vegetable.alic.go.jp/yasaijoho/yasai/2505_yasai1.html のみ(高温と結球・とう立ち、多湿、食べる部分)。学名・科は一般に知られた分類。病害虫・土の酸度・株間・収穫の目安は公的資料が見つからず入れていない。薬剤の記載は載せていない",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #112')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('lettuce');
commit;
