-- 基礎知識マスタ整備 #7(サトイモ・ショウガ・ミョウガ)。2026-12-15。公開(published)で登録。regional_scheduleは触らない
-- 注意【暫定掲載】(モミタカ承認 2026-12-15): サトイモの生育適温25〜30℃(富山県のみ)・サトイモ疫病(埼玉県のみ)、ショウガの乾燥に弱い点・植え付け手順・病害虫(埼玉県のみ)、ミョウガの生育適温21〜23℃・発芽地温・暑さの影響(群馬県のみ)。sources欄に【暫定】と明記。画面には出ない。ほかの公的資料が見つかったら差し替える
-- 出典に農畜産業振興機構(ALIC・国の独立行政法人)を使用(モミタカ承認 2026-12-15)。ショウガの生育適温・発芽適温は公的資料が無いため入れていない(tempZonesなし)。サトイモ・ショウガ・ミョウガにyieldPerPlantは入れていない
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('satoimo', $json${
 "family": "サトイモ科",
 "scientificName": "Colocasia esculenta",
 "edibleParts": "子いも・孫いも(主に食べる品種が多い)。品種によっては親いも、葉柄(ズイキ)も食べる。",
 "sproutingTemp": "熱帯の原産で、高温で湿った環境を好む(農畜産業振興機構・富山県)。生育適温は25〜30℃で、この温度の期間を5か月以上確保したい(富山県)。いもが太る適温は22〜27℃で、35℃以上や15℃以下では太りが止まる(富山県)。",
 "coldTolerance": "低温に弱い。収穫したいもは冷蔵庫に入れず、直射日光のあたらない常温で保存する(農畜産業振興機構)。貯蔵の適温は8〜10℃で、5℃以下に長くあうと芽が枯れたり腐ったりする(富山県)。",
 "wetTolerance": "乾燥に非常に弱く、水分が足りないとすぐ生育が落ちる。夏の乾燥期は水を切らさないようにする(香川県・富山県・埼玉県)。湿り気のある畑でよく育つ(農畜産業振興機構)。",
 "continuousCropping": "連作に弱い。同じ畑では最低3年(香川県)〜4年以上(富山県)あける。",
 "plantingDepthAndSpacing": "株間は品種で変わり、石川早生で30cm、セレベスで40cm(香川県)。畝幅は100〜120cm(香川県)。種いもは芽を上にして植え、覆土は5〜10cm(香川県)。富山県のマルチ栽培では、種いもの上に12〜15cmの土をかぶせる(植え穴は深さ18〜20cm)。植え付け前に芽出しをしておくと、芽がそろいやすい(香川県)。植え付け後は、1か月おきに追肥し、同時に土寄せをする(計3回、香川県)。マルチ栽培では土寄せは不要(富山県)。",
 "harvestSigns": "普通栽培では10〜12月(農畜産業振興機構)。香川県は普通栽培で10月、マルチ栽培で9月。早生の石川早生は植え付け後約4か月、8月下旬から収穫できる(富山県)。いもが太っていれば、いつでも収穫できる(香川県)。収穫が遅れると、割れが出たり、子いもが透けたようになって食感が落ちたりする(富山県)。",
 "seasons": {
  "soilPrep": "植え付けの前に堆肥と元肥を入れてよく耕し、畝を立てる(香川県)。畝は高さ30cmほどにして、深く耕すと、いもが太りやすい(富山県)。",
  "planting": "4月ごろに種いもを植える(農畜産業振興機構)。香川県は普通栽培で4月下旬から(マルチの早生は4月中旬)。富山県は4月上旬から芽出しをして、5月上旬までに植える。温暖地の例で、地域によって差がある。",
  "harvest": "普通栽培は10〜12月(農畜産業振興機構)。マルチ栽培で3月ごろに植えると7〜8月に収穫できる(同)。"
 },
 "pests": [
  {
   "name": "アブラムシ類",
   "symptoms": "葉の裏に小さな虫が群がって汁を吸う。7月下旬〜8月中旬に大発生しやすい(富山県)。植え付け前から対策をする(埼玉県)。"
  },
  {
   "name": "ハスモンヨトウ",
   "symptoms": "卵を塊で産み、ふ化した幼虫が集まって葉を食べる。大きくなると畑中に広がる(富山県)。本葉4枚以降に食害が出る(埼玉県)。"
  }
 ],
 "diseases": [
  {
   "name": "サトイモ疫病",
   "symptoms": "梅雨のころから出やすい。病気にかかった種いもから広がるので、水に入れて浮く種いもを除くなど、無病の種いもを選ぶ(埼玉県)。"
  }
 ],
 "tempZones": {
  "growth": {
   "mean": {
    "optMin": 25,
    "optMax": 30
   },
   "note": "【暫定】富山県の1資料による生育適温。いもの肥大適温22〜27℃は適温ゾーンに入れていない。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.kagawa.lg.jp/documents/27834/17satoimo.pdf",
   "機関": "香川県・富山県・埼玉県・農畜産業振興機構",
   "資料": "香川県農業試験場「サトイモ」(農業香川に掲載) https://www.pref.kagawa.lg.jp/documents/27834/17satoimo.pdf、富山県「生分解性マルチを活用したさといも安定生産マニュアル」(2023年3月) https://www.pref.toyama.jp/documents/36022/05marutimanyualsatoimo.pdf、農畜産業振興機構(ALIC)「野菜ブック さといも」 https://alic.go.jp/content/001237387.pdf、埼玉県農業技術研究センター「水田におけるサトイモ栽培マニュアル」(2024年3月) https://www.pref.saitama.lg.jp/documents/104573/manyuaru.pdf を加工して作成。【暫定】生育適温25〜30℃・サトイモ疫病は1資料のみの内容。株間・覆土は香川県の品種別の値。",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://alic.go.jp/content/001237387.pdf",
   "機関": "香川県・富山県・農畜産業振興機構",
   "資料": "香川県農業試験場「サトイモ」(農業香川に掲載) https://www.pref.kagawa.lg.jp/documents/27834/17satoimo.pdf、富山県「生分解性マルチを活用したさといも安定生産マニュアル」(2023年3月) https://www.pref.toyama.jp/documents/36022/05marutimanyualsatoimo.pdf、農畜産業振興機構(ALIC)「野菜ブック さといも」 https://alic.go.jp/content/001237387.pdf、埼玉県農業技術研究センター「水田におけるサトイモ栽培マニュアル」(2024年3月) https://www.pref.saitama.lg.jp/documents/104573/manyuaru.pdf を加工して作成。時期は温暖地の例で、地域によって差がある。",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://alic.go.jp/content/001237387.pdf",
   "機関": "農畜産業振興機構・富山県・埼玉県",
   "資料": "香川県農業試験場「サトイモ」(農業香川に掲載) https://www.pref.kagawa.lg.jp/documents/27834/17satoimo.pdf、富山県「生分解性マルチを活用したさといも安定生産マニュアル」(2023年3月) https://www.pref.toyama.jp/documents/36022/05marutimanyualsatoimo.pdf、農畜産業振興機構(ALIC)「野菜ブック さといも」 https://alic.go.jp/content/001237387.pdf、埼玉県農業技術研究センター「水田におけるサトイモ栽培マニュアル」(2024年3月) https://www.pref.saitama.lg.jp/documents/104573/manyuaru.pdf を加工して作成。薬剤の記載は載せていない。",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #108')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('ginger', $json${
 "family": "ショウガ科",
 "scientificName": "Zingiber officinale",
 "edibleParts": "地下でふくらむ塊茎(根しょうが)。小さいうちに葉つきで収穫する葉しょうがもある。",
 "coldTolerance": "寒さに弱い。植え付けは、遅霜の心配がなくなってから(農畜産業振興機構)。収穫は霜が降りる前に行う(埼玉県)。",
 "heatTolerance": "植え付けが遅れると、芽が出てすぐ高温にあって枯れるおそれがある(埼玉県)。",
 "wetTolerance": "乾燥に弱く、土の水分を保つことが収量を左右する。保水性のある畑を選ぶ。肥大する7〜9月は、畝の上を稲わらなどで5cmほど覆い、乾いたらかん水する。日かげにも耐える(埼玉県)。",
 "continuousCropping": "連作を嫌う。2〜3年はショウガを作っていない畑を選ぶ(埼玉県)。連作は避ける(農畜産業振興機構)。",
 "plantingDepthAndSpacing": "種ショウガは、芽が2〜3個つくよう手で折って使う(埼玉県)。株間は、畝幅100cmに条間40cmで2条植えする場合30cm(埼玉県)。種ショウガをとる砂地の畑では、畝幅90〜110cmの2条千鳥植えで株間20〜25cmが適した(和歌山県)。芽を上か横に向けて植え、覆土は5cmほど(埼玉県)。好適なpHは5.5〜6.0(埼玉県)。6月下旬以降、茎が20cm以上になったら追肥と土寄せをする。8月以降は根を切らないよう、土寄せはしない(埼玉県)。種ショウガは貯蔵が難しいので、購入するのが基本(埼玉県)。",
 "harvestSigns": "根しょうがは11月ごろ収穫する(農畜産業振興機構)。霜が降りる前に掘り上げる(埼玉県)。葉しょうがは、塊茎が小さいうちに葉をつけて収穫する(農畜産業振興機構)。",
 "seasons": {
  "planting": "遅霜の心配がなくなった4〜5月に植え付ける(農畜産業振興機構)。埼玉県は4月上中旬が望ましい。植え付けから芽が出るまで1か月以上かかる(埼玉県)。温暖地の例で、地域によって差がある。",
  "harvest": "11月ごろ(農畜産業振興機構)。霜が降りる前(埼玉県)。"
 },
 "pests": [
  {
   "name": "ハスモンヨトウ",
   "symptoms": "新しい葉を食べる。葉の表皮を残して食べるため、食べられた所が白くなる。6月ごろから見られ、8月下旬〜9月に最も多い(埼玉県)。"
  },
  {
   "name": "アワノメイガ",
   "symptoms": "幼虫が新しい葉を食べて葉がかすり状になり、茎の中に入って心が枯れる。8月下旬〜9月の被害が多い。近くにトウモロコシなどイネ科作物があると増える(埼玉県)。"
  },
  {
   "name": "ネキリムシ",
   "symptoms": "芽が出た初めのころ、茎の地ぎわを食べる。被害株の株もとの土の中に幼虫がいる(埼玉県)。"
  }
 ],
 "diseases": [
  {
   "name": "根茎腐敗病",
   "symptoms": "塊茎が腐る。連作で出やすいので連作を避ける(農畜産業振興機構)。病気のない種ショウガを使う(埼玉県)。"
  },
  {
   "name": "青枯病",
   "symptoms": "病気のない種ショウガを使い、早めに見つけて対処する(埼玉県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://www.pref.saitama.lg.jp/documents/103704/syougamanyuaru.pdf",
   "機関": "埼玉県・和歌山県・農畜産業振興機構",
   "資料": "埼玉県農業技術研究センター「ショウガの栽培マニュアル」(2024年4月) https://www.pref.saitama.lg.jp/documents/103704/syougamanyuaru.pdf、和歌山県農業試験場「砂地ほ場における高品質ショウガ生産技術」 https://www.pref.wakayama.lg.jp/prefg/070100/070109/gaiyou/001/d00205145_d/fil/3k3syouga.pdf、農畜産業振興機構(ALIC)「野菜ブック しょうが」 https://alic.go.jp/content/001238552.pdf を加工して作成。【暫定】埼玉県の1資料による内容(乾燥に弱い点、植え付けの手順、土寄せ、病害虫)を含む。株間は埼玉県30cmと和歌山県20〜25cm(種ショウガ生産)で幅がある。生育適温・発芽適温は公的資料が1件だけのため入れていない。",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.pref.saitama.lg.jp/documents/103704/syougamanyuaru.pdf",
   "機関": "埼玉県・農畜産業振興機構",
   "資料": "埼玉県農業技術研究センター「ショウガの栽培マニュアル」(2024年4月) https://www.pref.saitama.lg.jp/documents/103704/syougamanyuaru.pdf、和歌山県農業試験場「砂地ほ場における高品質ショウガ生産技術」 https://www.pref.wakayama.lg.jp/prefg/070100/070109/gaiyou/001/d00205145_d/fil/3k3syouga.pdf、農畜産業振興機構(ALIC)「野菜ブック しょうが」 https://alic.go.jp/content/001238552.pdf を加工して作成。時期は温暖地の例で、地域によって差がある。",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://alic.go.jp/content/001238552.pdf",
   "機関": "農畜産業振興機構・埼玉県",
   "資料": "埼玉県農業技術研究センター「ショウガの栽培マニュアル」(2024年4月) https://www.pref.saitama.lg.jp/documents/103704/syougamanyuaru.pdf、和歌山県農業試験場「砂地ほ場における高品質ショウガ生産技術」 https://www.pref.wakayama.lg.jp/prefg/070100/070109/gaiyou/001/d00205145_d/fil/3k3syouga.pdf、農畜産業振興機構(ALIC)「野菜ブック しょうが」 https://alic.go.jp/content/001238552.pdf を加工して作成。薬剤の記載は載せていない。",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #108')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('myoga', $json${
 "family": "ショウガ科",
 "scientificName": "Zingiber mioga",
 "edibleParts": "地下茎の先にできる花のつぼみ(花みょうが。花が咲く前に収穫する)。",
 "germinationTemp": "地温が15℃前後になると、地下茎の芽が動いて根が出る(群馬県)。",
 "sproutingTemp": "生育適温は21〜23℃で、この温度で草丈・葉数とも大きくふえる(群馬県)。",
 "coldTolerance": "地下茎は低温に強く、土が凍る場所でも冬を越す。地上部は霜が降りると枯れて倒れる(群馬県)。",
 "heatTolerance": "高温と乾燥で葉が傷み(葉枯病)、収量や品質が落ちる。つぼみは秋の低温で鮮やかな赤になり、暑い時期は色づきが悪い(群馬県)。",
 "wetTolerance": "半日陰で、乾燥しない場所が向く。過湿には弱い(農畜産業振興機構)。腐植質に富み、保水性と排水性のよい畑がよい(群馬県)。乾燥や雑草を防ぎ品質を上げるため、落ち葉やバーク堆肥を畝の表面に敷く(群馬県・高知県)。",
 "continuousCropping": "宿根性の多年草で、一度植えると何年も収穫できる。根茎腐敗病は連作や水はけの悪い畑で出やすい(群馬県・高知県)。種にする地下茎は、病気が出ていない畑のものを使う(高知県)。",
 "plantingDepthAndSpacing": "地下茎(種茎)を植える。株間は、畝幅60cmで15cm(群馬県)、畝幅100cmの2条植え(条間30cm)で20cm(高知県)など、資料で幅がある。覆土は5cmほど(群馬県・高知県)。種茎は20cmほどに切り、1㎡あたり10本ほど(高知県)。植え付けから2〜3年目は茎がふえすぎるので、本葉4〜6枚のころに間引く。5葉期より前に間引くと、かえって茎がふえて収量・品質が落ちる(群馬県・高知県)。株が混みあってきたら、冬に畝を掘って地下茎を間引く(群馬県・高知県)。",
 "harvestSigns": "本格的な収穫は2年目から(群馬県)。つぼみの直径が1.5cm以上になったら収穫する(群馬県)。収穫が遅れると、つぼみの先から花びらが出てくる(高知県)。つぼみが出る時期に幅があるので、1回目の収穫の7〜10日あとに2回目を収穫する(群馬県)。収穫後は、枯れた茎葉を畑の外に出し、病害虫の対策を続けると、翌年の養分がふえる(高知県)。",
 "seasons": {
  "soilPrep": "植え付けの20日〜1か月前までに、堆肥・苦土石灰などを入れて耕す(群馬県・高知県)。",
  "planting": "春植えは3月上旬〜4月上旬(群馬県)・3月上〜中旬(高知県)。秋植えは11月下旬〜12月下旬(高知県)。温暖地の例で、凍る心配のある地域は、地下茎が動き出す前に植える(群馬県)。",
  "harvest": "夏みょうがは6月下旬ごろ、秋みょうがは8月下旬ごろから(高知県)。群馬県は7月中旬〜10月上旬で、標高や系統で変わる。"
 },
 "pests": [],
 "diseases": [
  {
   "name": "根茎腐敗病",
   "symptoms": "連作や水はけの悪い畑で、梅雨明け後から出る。高温の時期に日よけをして地温の上昇をおさえると出にくい(群馬県・高知県)。"
  },
  {
   "name": "葉枯病",
   "symptoms": "5月中旬以降に出て、気温が高いほど、また軟らかく育った葉ほど多い(群馬県・高知県)。"
  }
 ],
 "tempZones": {
  "growth": {
   "mean": {
    "optMin": 21,
    "optMax": 23
   },
   "note": "【暫定】群馬県の1資料による生育適温。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://aic.pref.gunma.jp/vegetable/myouga",
   "機関": "群馬県・高知県・農畜産業振興機構",
   "資料": "群馬県「家庭菜園サポート みょうが」 https://aic.pref.gunma.jp/vegetable/myouga、高知県 こうち農業ネット「家庭菜園(ミョウガ)」(2012年11月掲載) https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=615、農畜産業振興機構(ALIC)「野菜情報 今月の野菜 みょうがの需給動向」(2022年8月) https://www.alic.go.jp/content/001211632.pdf を加工して作成。【暫定】生育適温21〜23℃・発芽の地温15℃・暑さの影響は群馬県の1資料のみ。株間は群馬県15cmと高知県20cmで幅がある。",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://aic.pref.gunma.jp/vegetable/myouga",
   "機関": "群馬県・高知県",
   "資料": "群馬県「家庭菜園サポート みょうが」 https://aic.pref.gunma.jp/vegetable/myouga、高知県 こうち農業ネット「家庭菜園(ミョウガ)」(2012年11月掲載) https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=615、農畜産業振興機構(ALIC)「野菜情報 今月の野菜 みょうがの需給動向」(2022年8月) https://www.alic.go.jp/content/001211632.pdf を加工して作成。時期は温暖地の例で、地域によって差がある。秋植えは高知県の1資料のみ。",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://www.alic.go.jp/content/001211632.pdf",
   "機関": "農畜産業振興機構・群馬県・高知県",
   "資料": "群馬県「家庭菜園サポート みょうが」 https://aic.pref.gunma.jp/vegetable/myouga、高知県 こうち農業ネット「家庭菜園(ミョウガ)」(2012年11月掲載) https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=615、農畜産業振興機構(ALIC)「野菜情報 今月の野菜 みょうがの需給動向」(2022年8月) https://www.alic.go.jp/content/001211632.pdf を加工して作成。薬剤の記載は載せていない。害虫は公的資料が1件だけのため入れていない。",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #108')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('satoimo','ginger','myoga');
commit;
