-- 基礎知識マスタ整備 #2(ピーマン・パプリカ・シシトウ)。2026-11-19。公開(published)で登録。regional_scheduleは触らない
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('pepper', $json${
 "family": "ナス科",
 "scientificName": "Capsicum annuum",
 "edibleParts": "果実",
 "germinationTemp": "発芽適温は28〜30℃。高温を好む作物で、発芽や育苗には温度の管理が要る。",
 "sproutingTemp": "生育適温は昼25〜30℃・夜15〜20℃とする資料と、昼27〜28℃・夜18〜20℃とする資料がある。",
 "coldTolerance": "低温に弱い。夜温は12℃が下限の目安で、地温が低いと根の勢いが落ち、花数が減る。果菜類の中で最も遅く植え付ける。",
 "heatTolerance": "暑さにも強くない。昼温は32〜35℃が限界の目安で、30℃以上が続くと株の勢いが落ち、実がつきにくくなる。",
 "wetTolerance": "乾燥にも過湿にも弱い。根は浅く、酸素を多く必要とする。水が不足すると尻腐れ果や落花が増えるので、梅雨明け後は株元以外にワラや刈り草を敷き、乾きすぎを防ぐ。",
 "continuousCropping": "ナス科(ピーマン・トマト・ナス・ジャガイモ)を3〜4年作付けしていない場所を選ぶ。疫病が出た畑では、ナス科以外の作物で4年ほど間をあける。",
 "seedlingQuality": "最初の花が開く直前で、全体ががっしりした苗を選ぶ。早く植えると、花は早く咲いても実がつきにくい。",
 "pests": [
  {
   "name": "アザミウマ類",
   "symptoms": "細く小さな虫が花や新芽に寄って汁を吸い、葉や実を傷める。ピーマンで被害の大きい害虫。"
  }
 ],
 "diseases": [
  {
   "name": "疫病",
   "symptoms": "苗や株元が水浸状に変色してしおれ、枯れる。葉には暗緑色で水浸状の大きな斑ができ、実も水浸状から軟らかくなって褐色に変わる。多湿のとき病斑に白いかびが出る。水はけの悪い畑や、冠水したあとに多い。"
  },
  {
   "name": "尻腐れ果",
   "symptoms": "実の先に近いところが変色する生理障害。土の水分が足りないときに出やすい。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 28,
    "optMax": 30
   },
   "note": "発芽は地温の影響が大きい。気温は目安。長野県の数値(28〜30℃)による。"
  },
  "growth": {
   "mean": {
    "optMin": 20,
    "optMax": 28
   },
   "limit": {
    "dayMax": 35,
    "nightMin": 12
   },
   "note": "適温は昼25〜30℃・夜15〜20℃(長野県)と昼27〜28℃・夜18〜20℃(高知県)の中間に置いた。障害域は長野県の限界温度(昼32〜35℃・夜12℃)による。"
  }
 },
 "size": "収穫の目安は1果30〜40gほど(30g前後の若どり)。",
 "plantingDepthAndSpacing": "株間は50cm程度。根鉢の肩がうねの面より1〜1.5cm出る程度に浅く植え、深植えは避ける。",
 "harvestSigns": "1果が30〜40gほどのうちに収穫し、とくに初めは若どりして株の勢いを落とさない。開花から収穫までは、暑い時期で15〜20日、涼しい時期で25〜30日ほど。秋は少し遅らせて、赤く熟した実をサラダなどに使える。",
 "seasons": {
  "planting": "5月中旬ごろ(高知県)。4月下旬〜5月上旬の暖かい日に植える例もある(香川県)。"
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf",
   "機関": "長野県・高知県",
   "資料": "長野県「主な果菜類の発芽適温と育苗温度(生育適温)のめやす」、高知県「こうち農業ネット 家庭菜園(ピーマン)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=582、同「ピーマンの栽培方法－定植後の管理－」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6332、同「ピーマンの栽培方法－本圃の準備～定植－」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6331 を加工して作成",
   "確認日": "2026-11-19"
  },
  "時期": {
   "URL": "https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=582",
   "機関": "高知県・香川県",
   "資料": "高知県「こうち農業ネット 家庭菜園(ピーマン)」、香川県「楽しい家庭菜園 シシトウ」(農業香川 1999.12)https://www.pref.kagawa.lg.jp/documents/27834/1sisitou.pdf を加工して作成",
   "確認日": "2026-11-19"
  },
  "一般情報": {
   "URL": "https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3396",
   "機関": "高知県・茨城県",
   "資料": "高知県「こうち農業ネット ピーマン・ししとう 疫病」、茨城県「ナス科野菜の耕種的防除」https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/nasuka-kousyuteki.html、高知県「家庭菜園(ピーマン)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=582 を加工して作成",
   "確認日": "2026-11-19"
  }
 }
}$json$::jsonb, 'published', 'claude #103')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('shishito', $json${
 "family": "ナス科",
 "scientificName": "Capsicum annuum",
 "edibleParts": "果実",
 "germinationTemp": "発芽適温は28〜30℃。高温を好む作物で、発芽や育苗には温度の管理が要る。",
 "sproutingTemp": "生育適温は昼25〜30℃・夜15〜20℃とする資料と、昼27〜28℃・夜18〜20℃とする資料がある。",
 "coldTolerance": "低温に弱い。夜温は12℃が下限の目安で、地温が低いと根の勢いが落ち、花数が減る。果菜類の中で最も遅く植え付ける。",
 "heatTolerance": "暑さにも強くない。昼温は32〜35℃が限界の目安で、30℃以上が続くと株の勢いが落ち、実がつきにくくなる。",
 "wetTolerance": "乾燥にも過湿にも弱い。根は浅く、酸素を多く必要とする。水が不足すると尻腐れ果や落花が増えるので、梅雨明け後は株元以外にワラや刈り草を敷き、乾きすぎを防ぐ。",
 "continuousCropping": "ナス科(ピーマン・トマト・ナス・ジャガイモ)を3〜4年作付けしていない場所を選ぶ。疫病が出た畑では、ナス科以外の作物で4年ほど間をあける。",
 "seedlingQuality": "最初の花が開く直前で、全体ががっしりした苗を選ぶ。早く植えると、花は早く咲いても実がつきにくい。",
 "pests": [
  {
   "name": "アザミウマ類",
   "symptoms": "細く小さな虫が花や新芽に寄って汁を吸い、葉や実を傷める。ピーマンで被害の大きい害虫。"
  }
 ],
 "diseases": [
  {
   "name": "疫病",
   "symptoms": "苗や株元が水浸状に変色してしおれ、枯れる。葉には暗緑色で水浸状の大きな斑ができ、実も水浸状から軟らかくなって褐色に変わる。多湿のとき病斑に白いかびが出る。水はけの悪い畑や、冠水したあとに多い。"
  },
  {
   "name": "尻腐れ果",
   "symptoms": "実の先に近いところが変色する生理障害。土の水分が足りないときに出やすい。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 28,
    "optMax": 30
   },
   "note": "発芽は地温の影響が大きい。気温は目安。長野県の数値(28〜30℃)による。"
  },
  "growth": {
   "mean": {
    "optMin": 20,
    "optMax": 28
   },
   "limit": {
    "dayMax": 35,
    "nightMin": 12
   },
   "note": "適温は昼25〜30℃・夜15〜20℃(長野県)と昼27〜28℃・夜18〜20℃(高知県)の中間に置いた。障害域は長野県の限界温度(昼32〜35℃・夜12℃)による。"
  }
 },
 "plantingDepthAndSpacing": "株間は45〜50cm程度。浅く植え、深植えは避ける。",
 "harvestSigns": "実が大きくなりすぎると辛くなるので、早めに収穫する。生育中に土が乾いても辛くなるため、水やりを欠かさない(香川県の資料1件のみ。2件目の公的資料が見つかるまでの暫定掲載)。",
 "seasons": {
  "planting": "4月下旬〜5月上旬の暖かい日に植える(香川県)。5月中旬ごろとする資料もある(高知県・ピーマン)。"
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf",
   "機関": "長野県・高知県",
   "資料": "長野県「主な果菜類の発芽適温と育苗温度(生育適温)のめやす」(ピーマンの値を使用)、高知県「こうち農業ネット ピーマンの栽培方法－定植後の管理－」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6332 を加工して作成",
   "確認日": "2026-11-19"
  },
  "時期": {
   "URL": "https://www.pref.kagawa.lg.jp/documents/27834/1sisitou.pdf",
   "機関": "香川県・高知県",
   "資料": "香川県「楽しい家庭菜園 シシトウ」(農業香川 1999.12)、高知県「こうち農業ネット 家庭菜園(ピーマン)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=582 を加工して作成",
   "確認日": "2026-11-19"
  },
  "一般情報": {
   "URL": "https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3396",
   "機関": "高知県・茨城県・香川県",
   "資料": "高知県「こうち農業ネット ピーマン・ししとう 疫病」、茨城県「ナス科野菜の耕種的防除」https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/nasuka-kousyuteki.html、香川県「楽しい家庭菜園 シシトウ」https://www.pref.kagawa.lg.jp/documents/27834/1sisitou.pdf を加工して作成",
   "確認日": "2026-11-19"
  }
 }
}$json$::jsonb, 'published', 'claude #103')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('paprika', $json${
 "family": "ナス科",
 "scientificName": "Capsicum annuum",
 "edibleParts": "果実",
 "germinationTemp": "発芽適温は28〜30℃。高温を好む作物で、発芽や育苗には温度の管理が要る。",
 "sproutingTemp": "生育適温は昼25〜30℃・夜15〜20℃とする資料と、昼27〜28℃・夜18〜20℃とする資料がある。",
 "coldTolerance": "低温に弱い。ピーマンと同じ温度の目安(夜温12℃が下限)で、遅霜の心配がなくなる5月中旬以降に植える。",
 "heatTolerance": "暑さにも強くない。ピーマンと同じ温度の目安(昼温32〜35℃が限界、30℃以上で株の勢いが落ちる)。夏の地温の上がりすぎを防ぐため、白と黒のマルチを使う例がある。",
 "wetTolerance": "乾燥にも過湿にも弱い。根は浅く、酸素を多く必要とする。水が不足すると尻腐れ果や落花が増えるので、梅雨明け後は株元以外にワラや刈り草を敷き、乾きすぎを防ぐ。",
 "continuousCropping": "ナス科(ピーマン・トマト・ナス・ジャガイモ)を3〜4年作付けしていない場所を選ぶ。疫病が出た畑では、ナス科以外の作物で4年ほど間をあける。",
 "seedlingQuality": "最初の花が開く直前で、全体ががっしりした苗を選ぶ。早く植えると、花は早く咲いても実がつきにくい。",
 "pests": [
  {
   "name": "アザミウマ類",
   "symptoms": "細く小さな虫が花や新芽に寄って汁を吸い、葉や実を傷める。ピーマンで被害の大きい害虫。"
  }
 ],
 "diseases": [
  {
   "name": "疫病",
   "symptoms": "苗や株元が水浸状に変色してしおれ、枯れる。葉には暗緑色で水浸状の大きな斑ができ、実も水浸状から軟らかくなって褐色に変わる。多湿のとき病斑に白いかびが出る。水はけの悪い畑や、冠水したあとに多い。"
  },
  {
   "name": "尻腐れ果",
   "symptoms": "実の先に近いところが変色する生理障害。土の水分が足りないときに出やすい。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 28,
    "optMax": 30
   },
   "note": "発芽は地温の影響が大きい。気温は目安。長野県の数値(28〜30℃)による。"
  },
  "growth": {
   "mean": {
    "optMin": 20,
    "optMax": 28
   },
   "limit": {
    "dayMax": 35,
    "nightMin": 12
   },
   "note": "パプリカもピーマンと同じトウガラシ属のため、ピーマンの数値(長野県・高知県)を目安にした。"
  }
 },
 "size": "大玉の品種は1果175〜205gほど、小玉系の品種は1果60〜90gほど。",
 "seasons": {
  "sowing": "3月上旬(山梨県・標高747mの高冷地、露地の簡易雨よけ)。",
  "planting": "5月下旬(山梨県・高冷地)。遅霜の心配がなくなる5月中旬以降に植える。",
  "harvest": "大玉は8〜11月、小玉系は7月下旬〜11月上旬(山梨県・高冷地)。"
 },
 "plantingDepthAndSpacing": "株間は50cm程度(ピーマンの家庭菜園の目安)。浅く植え、深植えは避ける。",
 "harvestSigns": "赤・黄・橙などに色づいた実を収穫する。ピーマンに比べ、植えてから収穫が始まるまでに時間がかかる(5月下旬に植えて8月から収穫)。",
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf",
   "機関": "長野県・高知県・山梨県",
   "資料": "長野県「主な果菜類の発芽適温と育苗温度(生育適温)のめやす」(ピーマンの値を使用)、高知県「こうち農業ネット ピーマンの栽培方法－定植後の管理－」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6332、山梨県「高冷地における夏秋パプリカの露地簡易雨除け栽培」https://www.pref.yamanashi.jp/documents/119387/r6_11_papurikasaibai.pdf を加工して作成",
   "確認日": "2026-11-19"
  },
  "時期": {
   "URL": "https://www.pref.yamanashi.jp/documents/119387/r6_11_papurikasaibai.pdf",
   "機関": "山梨県・高知県",
   "資料": "山梨県「高冷地における夏秋パプリカの露地簡易雨除け栽培」、同「高冷地における小玉系品種を用いた夏秋パプリカの露地簡易雨除け栽培」https://www.pref.yamanashi.jp/documents/124608/1-01.pdf、高知県「こうち農業ネット 家庭菜園(ピーマン)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=582 を加工して作成",
   "確認日": "2026-11-19"
  },
  "一般情報": {
   "URL": "https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3396",
   "機関": "高知県・茨城県",
   "資料": "高知県「こうち農業ネット ピーマン・ししとう 疫病」、茨城県「ナス科野菜の耕種的防除」https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/nasuka-kousyuteki.html、高知県「家庭菜園(ピーマン)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=582 を加工して作成",
   "確認日": "2026-11-19"
  }
 }
}$json$::jsonb, 'published', 'claude #103')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status,jsonb_object_keys(basic_info) is not null as ok from veg_basic_info_defaults where veg_key in ('pepper','shishito','paprika') group by 1,2,3;
commit;
