-- 基礎知識マスタ整備 #6(バジル・ツルムラサキ)。2026-12-15。公開(published)で登録。regional_scheduleは触らない
-- 注意【暫定掲載】: バジルは旭川市の1資料、ツルムラサキは宮城県の1資料のみ(モミタカ承認 2026-12-15)。sources欄に【暫定】と明記。画面には出ない。ほかの公的資料が見つかったら差し替える。適温ゾーン(tempZones)・病害虫は資料が無いため入れていない
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('basil', $json${
 "family": "シソ科",
 "scientificName": "Ocimum basilicum",
 "edibleParts": "葉(香りを楽しむ。茎の先端の葉を摘んで使う)",
 "heatTolerance": "熱帯の原産で、暑い夏にどんどん育つ。ただし夏の強い日ざしには弱い。強い西日があたると葉焼けして枯れる原因になるので、時間帯によって日かげになる風通しのよい場所に置く(旭川市)。",
 "wetTolerance": "土の表面が乾いたら、たっぷり水をやる(旭川市)。",
 "plantingDepthAndSpacing": "プランターは深さ15cmほどの中型を使う。苗の大きさほどの穴をあけて植える。幅広のプランターなら複数株を植えられ、株間は20cmほどあける(旭川市)。根が浅いので、根の深いトマトとなら大きめのプランターで一緒に育てられる(旭川市)。",
 "harvestSigns": "植え付けて2週間ほどしたころ、草丈が20cmほどになったら、下から2節(茎が横に出ている所)を残して先端を切る(摘芯)。切った下の脇芽が次々のび、新しい葉がつく。茎の先に花芽が出たら、のびる前にもう一度摘芯する。摘芯をくり返しながら、重なった部分を中心に葉を摘むと、秋まで長く収穫できる(旭川市)。",
 "seasons": {
  "harvest": "秋まで長く収穫できる(旭川市)。苗を植えて約2週間後に最初の摘芯(旭川市)。"
 },
 "pests": [],
 "diseases": [],
 "sources": {
  "数値": {
   "URL": "https://www.city.asahikawa.hokkaido.jp/kurashi/364/374/385/d070804.html",
   "機関": "旭川市(農業センター)",
   "資料": "旭川市 農業センター「バジル」 https://www.city.asahikawa.hokkaido.jp/kurashi/364/374/385/d070804.html を加工して作成。【暫定】公的資料が旭川市の1件のみ(プランターでの苗栽培の案内)。数値は株間・草丈の目安だけ。",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.city.asahikawa.hokkaido.jp/kurashi/364/374/385/d070804.html",
   "機関": "旭川市(農業センター)",
   "資料": "旭川市 農業センター「バジル」 https://www.city.asahikawa.hokkaido.jp/kurashi/364/374/385/d070804.html を加工して作成。【暫定】公的資料が旭川市の1件のみ。種まきの時期・発芽適温・病害虫は資料が無いため空。",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://www.city.asahikawa.hokkaido.jp/kurashi/364/374/385/d070804.html",
   "機関": "旭川市(農業センター)",
   "資料": "旭川市 農業センター「バジル」 https://www.city.asahikawa.hokkaido.jp/kurashi/364/374/385/d070804.html を加工して作成。【暫定】公的資料が旭川市の1件のみで、プランターでの苗栽培が中心。ほかの資料が見つかれば差し替える。薬剤の記載は載せていない。",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #107')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('tsurumurasaki', $json${
 "family": "ツルムラサキ科",
 "scientificName": "Basella alba",
 "edibleParts": "若い茎と葉(つるの先を摘んで収穫する)",
 "germinationTemp": "育苗は、128穴のセルトレイに市販の培養土を入れて1粒ずつまき、25℃に加温して発芽させた(宮城県の試験)。",
 "coldTolerance": "霜に弱い。4月中に畑へ植えると、降霜の害を受けるおそれがある(宮城県)。",
 "plantingDepthAndSpacing": "株間は30cmが適する。20cmの密植より、株あたりの収穫本数が多く、収量も高かった(宮城県)。2条植えで、条間40cm・畝間150cmの例(宮城県)。主枝の摘心は第5〜7節が適する。第10節で摘心すると第5節よりやや劣る傾向があった(宮城県)。",
 "yieldPerPlant": "露地の品種「特選種」で、1株あたり収穫約25本、1本あたり約23g(宮城県の試験。株間30cm)。",
 "harvestSigns": "若い茎と葉を摘み取る。宮城県の試験では、露地で7月上旬に収穫をはじめ、9〜10月上旬まで続けた。早く植えるほど収穫の開始が早く、収穫期間が長くなる(宮城県)。",
 "seasons": {
  "sowing": "4月中旬〜下旬にセルトレイでまいて育苗した例(宮城県。東北南部の露地)。",
  "planting": "畑に植えるのは5月10日ごろが適期。播種から約4週間後(宮城県)。4月中の定植は霜害のおそれがある。",
  "harvest": "7月上〜中旬から10月上旬(宮城県の露地の例)。"
 },
 "pests": [],
 "diseases": [],
 "sources": {
  "数値": {
   "URL": "https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/076/076-083.pdf",
   "機関": "宮城県農業・園芸総合研究所",
   "資料": "佐藤侑樹ほか「露地ツルムラサキ栽培の適品種と栽培方法」東北農業研究 76, 83-84 (2023) https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/076/076-083.pdf を加工して作成。【暫定】公的資料が宮城県の試験報告1件のみ。株間・摘心位置・収量は2020〜2022年の試験(品種「つるむらさき特選種」)による。",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/076/076-083.pdf",
   "機関": "宮城県農業・園芸総合研究所",
   "資料": "佐藤侑樹ほか「露地ツルムラサキ栽培の適品種と栽培方法」東北農業研究 76, 83-84 (2023) https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/076/076-083.pdf を加工して作成。【暫定】公的資料が宮城県の1件のみ。時期は東北南部(名取市)の試験日による。地域によって差がある。",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/076/076-083.pdf",
   "機関": "宮城県農業・園芸総合研究所",
   "資料": "佐藤侑樹ほか「露地ツルムラサキ栽培の適品種と栽培方法」東北農業研究 76, 83-84 (2023) https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/076/076-083.pdf を加工して作成。【暫定】公的資料が宮城県の1件のみ。発芽適温・病害虫・連作は資料が無いため空。ほかの資料が見つかれば差し替える。薬剤の記載は載せていない。",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #107')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('basil','tsurumurasaki');
commit;
