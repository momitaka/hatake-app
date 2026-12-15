-- 基礎知識マスタ整備 #10(コマツナ・ミズナ・モチナ)。2026-12-15。公開(published)で登録。regional_scheduleは触らない
-- 注意【暫定掲載】(モミタカ承認 2026-12-15): ①コマツナ・ミズナの土の酸度(pH5.5〜6.5)は、鹿児島県「栽培事例 軟弱野菜類(こまつな・みずな)」1件のみ。②ミズナの発芽適温・生育適温も同資料1件のみ(こまつな・みずな共通の記載)。③モチナは、岐阜県西濃農林事務所農業普及課が情報提供した記事(JAにしみの広報誌「じゃん!」2019年11月号に掲載・「作り方は小松菜と同じ」)1件のみ。県の公式ページ(愛知県「あいちの伝統野菜」)は取得できず読めていない。モチナの温度・病害虫は「小松菜と同じ作り方」を根拠にコマツナの公的資料(群馬県・鹿児島県)を流用。sources 欄にも【暫定】と明記。画面には出ない。2件目の公的資料が見つかったら【暫定】を外す
-- コマツナは群馬県・奈良県・鹿児島県・熊本県、ミズナは奈良県・農畜産業振興機構(ALIC)・鹿児島県・東京都・熊本県の資料で整理(薬剤の記載なし)。農畜産業振興機構(国の独立行政法人)は公的資料として使用
-- 商業法人の資料は使っていない(検索で目にした種苗会社等の資料は転記していない)。tempZones・yieldPerPlantは公的資料が揃わないため入れていない。肥料の量・堆肥の量は栽培手順の細部として入れていない
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('komatsuna', $json${
 "family": "アブラナ科",
 "scientificName": "Brassica rapa var. perviridis",
 "edibleParts": "葉と茎。",
 "germinationTemp": "発芽適温は15〜35℃と幅が広く、低温の限界は5℃、高温の限界は40℃。25〜35℃なら1日、15℃で3日、10℃では7日以上かかる(群馬県・鹿児島県)。",
 "sproutingTemp": "生育適温は20〜25℃。30℃を超えなければ順調に育つ(群馬県・鹿児島県)。",
 "soilPH": "pH5.5〜6.5がよい。土質を選ばず、酸性の土にも比較的強い(鹿児島県)。",
 "coldTolerance": "寒さには比較的強いが、厳寒期(12〜2月)にまくと、低温で花芽ができ、その後の高温・長日でとう立ちが進む(群馬県)。11月中旬〜3月中旬のまきは避ける(奈良県)。冬はトンネルやべたがけで防寒する(群馬県・奈良県)。",
 "heatTolerance": "30℃を超えなければ順調に育つ(群馬県)。高温乾燥では、葉が内側に巻くカッピングが出る(鹿児島県・熊本県)。高温期は収穫後に鮮度が落ちやすい(群馬県)。",
 "droughtTolerance": "乾燥には比較的強いが、乾くと生育と収量が落ちる(鹿児島県)。発芽から生育初期は十分に水を与え、育ってからは土の表面がかなり乾くまで待つ(群馬県)。",
 "wetTolerance": "日当たりと排水のよい畑を選ぶ。排水の悪い畑は高畝にする(奈良県)。高温期の多湿では立枯病が出やすい(群馬県)。",
 "plantingDepthAndSpacing": "条まきで、間引きながら育てる。家庭菜園では、本葉2〜3枚のころに株間10cmほどにする(奈良県)。産地の目安は、条間15〜18cm、株間2〜5cm(群馬県、夏は広め)。",
 "harvestSigns": "草丈20〜30cmで収穫する(群馬県20〜25cm・奈良県25cm・鹿児島県25〜30cm)。間引きながら順に収穫できる(奈良県)。高温期は、朝早く、葉の露が切れてから収穫する。適期の幅は2〜3日と短く、遅れないようにする(群馬県)。",
 "seasons": {
  "soilPrep": "堆肥と苦土石灰は、まく14日前までに入れてよく混ぜる(奈良県)。畝の表面は平らにならし、整地を丁寧にすると育ちがそろう(群馬県)。",
  "sowing": "ほぼ一年中まける。栽培期間は、高温期で20日ほど、低温期で80日ほど(群馬県)。11月中旬〜3月中旬のまきは、低温でとう立ちしやすいので避ける(奈良県)。温暖地の例で、地域によって差がある。",
  "harvest": "まいてから、高温期は20日ほど、低温期は80日ほどで、草丈20〜30cmになったら順に収穫(群馬県)。"
 },
 "pests": [
  {
   "name": "コナガ",
   "symptoms": "アブラナ科に多く、幼虫が葉の裏に寄生して、表皮を残して食べる。年10〜12回出る。薬が効きにくく、まいた直後から寒冷紗や防虫ネットで覆って侵入を防ぐのが最も効果的(群馬県)。"
  },
  {
   "name": "アブラムシ",
   "symptoms": "一年中発生する。薬が効きにくく、まいた直後から寒冷紗や防虫ネットで覆って侵入を防ぐ(群馬県)。害虫は春と秋に多い(鹿児島県)。"
  }
 ],
 "diseases": [
  {
   "name": "白さび病",
   "symptoms": "葉の裏に白い斑点ができて広がる。初めは葉の表に症状が出ないので見落としやすい。気温が低めで雨が多い5〜7月と10〜12月に出やすい。排水をよくして、株間の風通しをよくする(群馬県・鹿児島県)。"
  },
  {
   "name": "炭疽病",
   "symptoms": "葉に水がしみたような小さな斑点ができ、輪の模様に広がって、やがて破れて穴があく。6〜10月に雨が続くと多く出る。多湿と肥料の多すぎで増える。発病した株は取り除く(群馬県・鹿児島県)。"
  },
  {
   "name": "立枯病",
   "symptoms": "高温期の多湿で出やすい。深く耕し、高畝にして排水をよくする(群馬県)。"
  },
  {
   "name": "萎黄病",
   "symptoms": "フザリウム菌による病気で、高温期に多い。小さな苗が立ち枯れるほか、育ってから下の葉から黄色くなり、株全体が枯れることもある(群馬県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://aic.pref.gunma.jp/vegetable/komatuna",
   "機関": "群馬県・鹿児島県【暫定】",
   "資料": "発芽・生育適温は群馬県「家庭菜園サポート こまつな」 https://aic.pref.gunma.jp/vegetable/komatuna と鹿児島県「栽培事例 軟弱野菜類(こまつな・みずな)」 https://www.pref.kagoshima.jp/ag04/sangyo-rodo/nogyo/gizyutu/kankyo/yuuki/documents/71177_20190315143913-1.pdf の2件。【暫定・公的資料1件のみ】土の酸度pH5.5〜6.5は鹿児島県の同資料のみ。間引き後の株間は奈良県「コマツナづくりのポイント」 https://www.pref.nara.lg.jp/n120/16263.html。カッピングは熊本県「夏期のコマツナ・ミズナ栽培」 https://www.pref.kumamoto.jp/uploaded/attachment/6713.pdf",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.pref.nara.lg.jp/n120/16263.html",
   "機関": "奈良県・群馬県",
   "資料": "奈良県「コマツナづくりのポイント」 https://www.pref.nara.lg.jp/n120/16263.html、群馬県「家庭菜園サポート こまつな」 https://aic.pref.gunma.jp/vegetable/komatuna",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://aic.pref.gunma.jp/vegetable/komatuna",
   "機関": "群馬県・鹿児島県",
   "資料": "群馬県「家庭菜園サポート こまつな」 https://aic.pref.gunma.jp/vegetable/komatuna、鹿児島県「栽培事例 軟弱野菜類(こまつな・みずな)」 https://www.pref.kagoshima.jp/ag04/sangyo-rodo/nogyo/gizyutu/kankyo/yuuki/documents/71177_20190315143913-1.pdf。薬剤の記載は載せていない",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #111')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('mizuna', $json${
 "family": "アブラナ科",
 "scientificName": "Brassica rapa var. laciniifolia",
 "edibleParts": "葉と、白く細い葉柄(軸)。",
 "germinationTemp": "発芽適温は15〜35℃、低温の限界は4〜8℃、高温の限界は40℃(鹿児島県・こまつなと共通の記載)。",
 "sproutingTemp": "生育適温は20〜25℃(鹿児島県・こまつなと共通の記載)。",
 "soilPH": "pH5.5〜6.5がよい。土質を選ばず、酸性の土にも比較的強い(鹿児島県)。",
 "coldTolerance": "冬の栽培では、低温でとう立ちすることがある。とう立ちした株は商品にならないので、春先の収穫に注意する(農畜産業振興機構)。低温期は、まいてから収穫まで2〜3か月かかる(農畜産業振興機構・無加温ハウスの例)。",
 "heatTolerance": "暑さには弱い(奈良県)。春〜夏は、まいてから3〜4週間で収穫できる(農畜産業振興機構)。夏でも栽培できる品種がある(熊本県)。",
 "droughtTolerance": "乾燥には比較的強いが、乾くと生育と収量が落ちる(鹿児島県)。品質と収量は水分管理に大きく左右されるので、乾いたらすぐにかん水する(奈良県)。",
 "wetTolerance": "排水がよく、しかも湿り気のある畑を好む(奈良県)。低湿地での栽培は避け、排水のよい場所を選ぶ。高畝にすると排水がよくなる(東京都)。",
 "continuousCropping": "施設で続けて栽培すると、土に塩類がたまりやすい。他の作物との輪作が有効(東京都)。",
 "plantingDepthAndSpacing": "大株にする家庭菜園では、畝幅1.2mに条間40cmで2条まきにし、本葉4〜5枚で1本立ち・株間35cmにする。発芽後2週間ごろから、葉が軽く触れ合う間隔で間引いていく(奈良県)。小株にする産地では、条間20cm・株間8cmほど(鹿児島県)。",
 "harvestSigns": "小株どりは草丈30〜35cm(鹿児島県)、京都の小束は30cm余り(農畜産業振興機構)。大株どりは1株1kgほどが目安(奈良県)。収穫後はしおれやすい(鹿児島県)ので、収穫は晴天の日にして、収穫後の腐敗を防ぐ(奈良県)。",
 "seasons": {
  "soilPrep": "堆肥を入れて、排水と保水力のよい土をつくる(奈良県)。",
  "sowing": "ほぼ一年中まける。冬のまきは低温でとう立ちしやすい(農畜産業振興機構)。温暖地の例で、地域によって差がある。",
  "harvest": "春〜夏はまいてから3〜4週間、低温期は2〜3か月で収穫(農畜産業振興機構・産地の例)。草丈30cm前後から。"
 },
 "pests": [
  {
   "name": "コナガ・アブラムシ",
   "symptoms": "害虫は春と秋に多い。防虫ネットで覆って、侵入を防ぐ(鹿児島県・東京都)。"
  }
 ],
 "diseases": [
  {
   "name": "白さび病",
   "symptoms": "葉の裏に白い斑点ができて、広がる。梅雨や秋雨のころに多い。排水をよくして、株間の風通しをよくする。雨よけをすると防げる(鹿児島県・東京都)。"
  },
  {
   "name": "炭疽病",
   "symptoms": "葉に水がしみたような小さな斑点ができ、多湿で急に広がる。肥料の多すぎで増えるので、乾き気味に育てる(鹿児島県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://www.pref.kagoshima.jp/ag04/sangyo-rodo/nogyo/gizyutu/kankyo/yuuki/documents/71177_20190315143913-1.pdf",
   "機関": "鹿児島県【暫定】",
   "資料": "【暫定・公的資料1件のみ】発芽適温・生育適温・土の酸度pH5.5〜6.5は鹿児島県「栽培事例 軟弱野菜類(こまつな・みずな)」 https://www.pref.kagoshima.jp/ag04/sangyo-rodo/nogyo/gizyutu/kankyo/yuuki/documents/71177_20190315143913-1.pdf のみ(こまつな・みずな共通の記載)。株間・条間・収穫の目安は奈良県「ミズナ・ミブナづくりのポイント」 https://www.pref.nara.lg.jp/n120/16295.html、農畜産業振興機構「みず菜 JA京都やましろ」 https://vegetable.alic.go.jp/yasaijoho/santi/0711_santi2.html",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://vegetable.alic.go.jp/yasaijoho/santi/0711_santi2.html",
   "機関": "農畜産業振興機構・奈良県・熊本県",
   "資料": "農畜産業振興機構「みず菜 JA京都やましろ」 https://vegetable.alic.go.jp/yasaijoho/santi/0711_santi2.html、奈良県「ミズナ・ミブナづくりのポイント」 https://www.pref.nara.lg.jp/n120/16295.html、熊本県「夏期のコマツナ・ミズナ栽培」 https://www.pref.kumamoto.jp/uploaded/attachment/6713.pdf",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/47_010_mizuna",
   "機関": "東京都・鹿児島県・奈良県",
   "資料": "東京都「ミズナ(キョウナ)の持続性の高い農業生産方式」 https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/47_010_mizuna、鹿児島県「栽培事例 軟弱野菜類」(上記)、奈良県「ミズナ・ミブナづくりのポイント」(上記)。薬剤の記載は載せていない",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #111')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('mochinana', $json${
 "family": "アブラナ科",
 "scientificName": "Brassica rapa",
 "edibleParts": "葉と茎。茎は平らで細く、葉は小松菜より薄く、やわらかい(岐阜県)。",
 "germinationTemp": "作り方は小松菜と同じとされる(岐阜県)。小松菜の発芽適温は15〜35℃(群馬県・鹿児島県)。",
 "sproutingTemp": "作り方は小松菜と同じとされる(岐阜県)。小松菜の生育適温は20〜25℃(群馬県・鹿児島県)。",
 "coldTolerance": "気温が特に低い年は、12月にトンネルで覆うとよい(岐阜県)。",
 "plantingDepthAndSpacing": "畝幅80〜90cm、条間15cm、株間3〜5cmで条まきにし、間引きながら最終の株間を10cmほどにする。水はけの悪い畑は高畝にする(岐阜県)。",
 "harvestSigns": "本葉が4〜5枚、草丈20〜25cmのころが収穫の目安。間引いた小さな苗も料理に使える(岐阜県)。小松菜より葉が薄く、葉柄が細いため、日持ちはよくない(岐阜県)。",
 "seasons": {
  "soilPrep": "まく2週間前までに土づくりをしておく(岐阜県)。",
  "sowing": "10月上旬にまくと、年末に収穫できる(岐阜県)。温暖地の例で、地域によって差がある。",
  "harvest": "まいてから、夏は25日ほど、冬は90日ほどで収穫(岐阜県)。お雑煮に使う年末〜正月の収穫が中心。尾張地方・美濃地方で古くから栽培されてきた(岐阜県・名古屋市)。"
 },
 "pests": [
  {
   "name": "コナガ・アブラムシ",
   "symptoms": "アブラナ科に多い害虫。作り方が同じ小松菜では、まいた直後から寒冷紗や防虫ネットで覆うのが最も効果的(群馬県)。"
  }
 ],
 "diseases": [
  {
   "name": "白さび病",
   "symptoms": "小松菜では、葉の裏に白い斑点ができ、気温が低めで雨が多い時期(5〜7月と10〜12月)に出やすい。排水をよくして、風通しをよくする(群馬県・鹿児島県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://www.jan.or.jp/agriculture/pdf/guide_201911.pdf",
   "機関": "岐阜県西濃農林事務所農業普及課(JAにしみの広報誌に掲載)【暫定】",
   "資料": "【暫定・公的資料1件のみ】JAにしみの広報誌「じゃん!」2019年11月号「お正月に向け、餅菜(正月菜)を栽培しよう」(情報提供は岐阜県西濃農林事務所農業普及課) https://www.jan.or.jp/agriculture/pdf/guide_201911.pdf のみ。県の公式ページ(愛知県「あいちの伝統野菜」)は取得できず読めていない。温度は「小松菜と同じ作り方」を根拠に、群馬県「家庭菜園サポート こまつな」 https://aic.pref.gunma.jp/vegetable/komatuna と鹿児島県「栽培事例 軟弱野菜類」 https://www.pref.kagoshima.jp/ag04/sangyo-rodo/nogyo/gizyutu/kankyo/yuuki/documents/71177_20190315143913-1.pdf の小松菜の値を参考にした",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.jan.or.jp/agriculture/pdf/guide_201911.pdf",
   "機関": "岐阜県西濃農林事務所農業普及課(JAにしみの広報誌に掲載)【暫定】",
   "資料": "【暫定】同上(JAにしみの広報誌「じゃん!」2019年11月号) https://www.jan.or.jp/agriculture/pdf/guide_201911.pdf。尾張地方で栽培されてきた伝統野菜であることは名古屋市「調査報告」 https://www.library.city.nagoya.jp/img/reference/chosahoukoku_04.pdf",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://aic.pref.gunma.jp/vegetable/komatuna",
   "機関": "群馬県・鹿児島県",
   "資料": "病害虫は、作り方が同じ小松菜の資料から: 群馬県「家庭菜園サポート こまつな」 https://aic.pref.gunma.jp/vegetable/komatuna、鹿児島県「栽培事例 軟弱野菜類」(上記)。薬剤の記載は載せていない",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #111')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('komatsuna','mizuna','mochinana');
commit;
