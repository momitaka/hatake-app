-- 基礎知識マスタ整備 #3(カボチャ・スイカ・メロン)。2026-11-30。公開(published)で登録。regional_scheduleは触らない
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('pumpkin', $json${
 "family": "ウリ科",
 "scientificName": "Cucurbita属(西洋カボチャは C. maxima、日本カボチャは C. moschata)",
 "edibleParts": "果実",
 "germinationTemp": "発芽適温は25〜28℃(長野県)。25〜30℃とする資料もあり、10℃以下や40℃以上では発芽しにくい。",
 "sproutingTemp": "生育適温は昼20〜22℃・夜10〜15℃(長野県)。育苗では日中18〜23℃・夜間10〜15℃が目安。",
 "coldTolerance": "発芽後は低温に耐えるが、霜には弱い。夜温の下限は8℃が目安。定植するときは地温15℃以上を確保し、マルチやトンネルで温めておく。",
 "heatTolerance": "昼温の限界は28〜35℃が目安。35℃を超えると種が腐りやすく、発芽が悪くなる。",
 "wetTolerance": "多湿に弱い。高うねにして水がたまらないようにする。雨が多いと疫病やべと病が出やすいので、排水をよくする。",
 "seedlingQuality": "本葉4〜5枚の苗を、晴れた日に植える。3.5〜4枚とする資料もある。",
 "pollination": "雌花と雄花が別々に咲く。暖かくなれば昆虫でも着果するが、確実に着果させるには人工交配を行う。花粉は気温が上がると働きが落ちるので、早朝から遅くとも午前10時まで(北海道は8時まで)に済ませる。",
 "plantingDepthAndSpacing": "株間は資料で幅がある(群馬県は株間30cm・条間60cmの1条植え、北海道は畝幅3m・株間60〜70cm、高知県は90cm)。親づるを本葉5〜10枚で摘心し、子づるを2〜4本伸ばす仕立て方が多い。",
 "harvestSigns": "交配から、日本カボチャは30〜40日、西洋カボチャは50〜60日が目安(高知県)。45日(群馬県)、40日前後(北海道)とする資料もある。なり首(果梗)にひびが入り、果皮の光沢が消えて品種特有の色になったころに、晴れた日に収穫する。",
 "seasons": {
  "soilPrep": "根が深くまで伸びるので、有機物の多い深い耕土を作る(高知県)。窒素肥料が多いと茎葉ばかり茂って着果が悪くなるので控えめにする(群馬県)。",
  "sowing": "3月下旬〜5月(群馬県)。定植の30〜45日前に育苗を始める(北海道・群馬県)。",
  "planting": "晩霜の心配がなくなってから(群馬県)。高知県では藤の花が満開のころが目安。",
  "harvest": "8月下旬〜10月上旬(北海道・根室地方の例)。"
 },
 "pests": [
  {
   "name": "ウリハムシ",
   "symptoms": "成虫は葉を輪のように食べ、食べあとの縁がギザギザの丸になる。幼虫は土の中で根を食べ、ひどいと日中しおれて枯れる。直まきや定植直後は注意する。寒冷紗などで成虫の飛来を防ぐ。"
  }
 ],
 "diseases": [
  {
   "name": "うどんこ病",
   "symptoms": "主に葉に、うどん粉をまぶしたような白いかびが出る。裏にも出て、多いと葉が枯れあがる。やや乾燥して暖かいときに出やすい。"
  },
  {
   "name": "べと病",
   "symptoms": "葉だけが侵される。葉の表に葉脈で区切られた角ばった褐色の病斑ができ、多湿のときは葉裏に黒っぽいかびが出る。低温で多湿のとき、また肥料切れのときに出やすい。"
  },
  {
   "name": "疫病",
   "symptoms": "葉・茎・果実が水に浸したように暗緑色に変わり、湿ると軟らかく腐る。茎は病斑でくびれて、その先が枯れる。果実は腐って悪臭が出る。梅雨など雨の多い時期や、水はけの悪い畑・肥料の多すぎる畑に多い。果実を直接地面につけないようにする。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 25,
    "optMax": 28
   },
   "note": "発芽は地温の影響が大きい。気温は目安。長野県の数値(25〜28℃)による。"
  },
  "growth": {
   "mean": {
    "optMin": 15,
    "optMax": 19
   },
   "limit": {
    "dayMax": 35,
    "nightMin": 8
   },
   "note": "適温は昼20〜22℃・夜10〜15℃(長野県)の平均として15〜19℃に置いた。障害域は長野県の数値(昼の限界28〜35℃・夜の最低8℃)による。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf",
   "機関": "長野県・北海道・群馬県・高知県",
   "資料": "長野県「主な果菜類の発芽適温と育苗温度(生育適温)のめやす」、北海道根室農業改良普及センター「かぼちゃ」https://www.nemuro.pref.hokkaido.lg.jp/fs/6/3/6/2/2/8/1/_/13kabotya.pdf、群馬県「家庭菜園サポート(かぼちゃ)」https://aic.pref.gunma.jp/vegetable/pumpkin、高知県「こうち農業ネット 家庭菜園(カボチャ)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=631 を加工して作成",
   "確認日": "2026-11-30"
  },
  "時期": {
   "URL": "https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=631",
   "機関": "高知県・群馬県・北海道",
   "資料": "高知県「こうち農業ネット 家庭菜園(カボチャ)」、群馬県「家庭菜園サポート(かぼちゃ)」https://aic.pref.gunma.jp/vegetable/pumpkin、北海道根室農業改良普及センター「かぼちゃ」https://www.nemuro.pref.hokkaido.lg.jp/fs/6/3/6/2/2/8/1/_/13kabotya.pdf を加工して作成",
   "確認日": "2026-11-30"
  },
  "一般情報": {
   "URL": "https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/utika-kousyuteki.html",
   "機関": "茨城県・高知県・群馬県",
   "資料": "茨城県「ウリ科野菜(カボチャ,キュウリ,スイカ,メロン)の耕種的防除」https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/utika-kousyuteki.html、高知県「こうち農業ネット 病害虫・生理障害台帳(すいか べと病・疫病、メロン うどんこ病・ウリハムシ)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3352 ほか、群馬県「家庭菜園サポート(かぼちゃ)」https://aic.pref.gunma.jp/vegetable/pumpkin を加工して作成。病気の症状の文は、同じウリ科のスイカ・メロンの台帳を参考に整理した",
   "確認日": "2026-11-30"
  }
 }
}$json$::jsonb, 'published', 'claude #104')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('watermelon', $json${
 "family": "ウリ科",
 "scientificName": "Citrullus lanatus",
 "edibleParts": "果実",
 "germinationTemp": "発芽適温は25〜30℃(長野県)。高知県は種まきから発芽までを25〜28℃で管理する。",
 "sproutingTemp": "生育適温は昼23〜28℃・夜13〜20℃(長野県)。高知県は発芽後の夜温を15℃前後で管理する。",
 "coldTolerance": "低温に弱い。夜温は10℃が下限の目安(長野県)。定植後のトンネル内の温度が15℃以上確保できる時期から逆算して種をまく(高知県)。",
 "heatTolerance": "昼温の限界は35℃が目安(長野県)。",
 "wetTolerance": "多湿や水はけの悪い畑に弱く、疫病やつる枯病が出やすい。うねを高くして排水をよくし、敷きわらやマルチで雨やかん水の水はねを防ぐ。",
 "continuousCropping": "つる割病など土の中の病原菌による病気が多く、病原菌は土や雑草の根のまわりで増えて死滅しにくい。病気の出た畑では続けて作らない。つる割病に強い台木(ユウガオ・カボチャ・トウガンなど)に接ぎ木した苗を使うと避けやすい。",
 "seedlingQuality": "つる割病を避けるため、抵抗性のある台木に接ぎ木した苗を使うのが一般的。",
 "pollination": "雌花と雄花が別々に咲く。雄花の花粉を雌花の柱頭にまんべんなくつける人工授粉(手交配)を行い、午前9時ごろまでに済ませる(高知県)。着果させる位置は3番花(子づるの18〜20節)が基本。",
 "plantingDepthAndSpacing": "つるの仕立て方で株間が変わる。子づる2本仕立てで40cm・3本仕立てで60cm・4本仕立てで75cm(高知県)。千葉県は子づる4本仕立てで株間90cm。浅植えにする。",
 "yieldPerPlant": "1株に2個ほど着果させる例がある(千葉県・子づる4本仕立て2果どり)。重さでは1株あたり約7〜14kg(概算)。高知県の10aあたりの目標収量6tを、同県の栽植本数440〜830本で割って換算した。",
 "harvestSigns": "交配から収穫までは40〜53日と、品種や栽培時期で違う(高知県)。露地トンネルで約40日、ハウスで約50日(千葉県)。交配日の標識を立てておき、標識ごとに2〜3果を試し切りして適期を決める。猛暑の年は熟すのが早いので、早めに試し切りする。",
 "seasons": {
  "sowing": "育苗日数は、無加温で約60日、加温で約45日(高知県)。",
  "planting": "定植後のトンネル内の温度が15℃以上確保できる時期(高知県)。",
  "harvest": "交配から40〜53日(高知県)。"
 },
 "pests": [
  {
   "name": "アブラムシ類",
   "symptoms": "葉の裏に群れて汁を吸い、多いと葉が縮んで生育が悪くなる。排せつ物にすす病が出て汚れる。モザイク病などのウイルス病を運ぶ。苗から持ち込まないことが大切。"
  }
 ],
 "diseases": [
  {
   "name": "べと病",
   "symptoms": "葉だけが侵される。葉の表に葉脈で区切られた角ばった褐色の病斑ができ、多湿のときは葉裏に黒っぽいかびが出る。低温で多湿のとき、また肥料切れのときに出やすい。"
  },
  {
   "name": "つる割病",
   "symptoms": "日中に下の葉からしおれはじめ、はじめは朝夕に戻るが、やがて戻らなくなって株全体が枯れる。茎の地際が黄褐色になってやにが出る。病原菌は土の中や雑草の根のまわりで増え、死滅しにくい。"
  },
  {
   "name": "つる枯病",
   "symptoms": "茎の地際近くの節に、淡褐色で水に浸したような病斑ができて軟らかくなり、やにが出る。葉には大きな褐色の病斑ができ、病斑の上に黒い小さな粒が出る。進みは遅いが、株全体がしおれて枯れる。雨やかん水の水はねでうつり、多湿のとき、肥料が多すぎるときに出やすい。"
  },
  {
   "name": "疫病",
   "symptoms": "葉・茎・果実が水に浸したように暗緑色に変わり、湿ると軟らかく腐る。茎は病斑でくびれて、その先が枯れる。果実は腐って悪臭が出る。梅雨など雨の多い時期や、水はけの悪い畑・肥料の多すぎる畑に多い。果実を直接地面につけないようにする。"
  },
  {
   "name": "炭疽病",
   "symptoms": "葉・茎・果実に出る。葉は油がしみたような小斑点から暗褐色の丸い病斑になり、同心円の模様が出て、乾くと裂ける。果実には黒褐色でへこんだ病斑ができ、雨が続くと鮭肉色のねばりが出る。多湿のときに出やすい。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 25,
    "optMax": 30
   },
   "note": "発芽は地温の影響が大きい。気温は目安。長野県の数値(25〜30℃)による。"
  },
  "growth": {
   "mean": {
    "optMin": 18,
    "optMax": 24
   },
   "limit": {
    "dayMax": 35,
    "nightMin": 10
   },
   "note": "適温は昼23〜28℃・夜13〜20℃(長野県)の平均として18〜24℃に置いた。障害域は長野県の数値(昼の限界35℃・夜の最低10℃)による。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf",
   "機関": "長野県・高知県・千葉県",
   "資料": "長野県「主な果菜類の発芽適温と育苗温度(生育適温)のめやす」、高知県「こうち農業ネット 露地早熟スイカ(育苗管理・本ぽ準備〜定植・定植後の管理)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6314、https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6315、https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6316、千葉県「黒皮種なしスイカ「ブラックジャック」を長期安定的に出荷するための栽培方法」https://www.pref.chiba.lg.jp/ninaite/network/field-r4/shisetsu-2022-09.html を加工して作成。収穫目安(1株あたりの重さ)は、高知県の10aあたり目標収量を換算した概算",
   "確認日": "2026-11-30"
  },
  "時期": {
   "URL": "https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6314",
   "機関": "高知県・千葉県",
   "資料": "高知県「こうち農業ネット 露地早熟スイカ(育苗管理・定植後の管理)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=6316、千葉県「黒皮種なしスイカ「ブラックジャック」を長期安定的に出荷するための栽培方法」https://www.pref.chiba.lg.jp/ninaite/network/field-r4/shisetsu-2022-09.html を加工して作成",
   "確認日": "2026-11-30"
  },
  "一般情報": {
   "URL": "https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/utika-kousyuteki.html",
   "機関": "茨城県・高知県・熊本県",
   "資料": "茨城県「ウリ科野菜(カボチャ,キュウリ,スイカ,メロン)の耕種的防除」https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/utika-kousyuteki.html、高知県「こうち農業ネット 病害虫・生理障害台帳(すいか べと病・つる割病・つる枯病・疫病・炭疽病・ワタアブラムシ)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3352 ほか、熊本県「促成スイカの台木」(農業の新しい技術 No.52)https://www.pref.kumamoto.jp/uploaded/attachment/5414.pdf を加工して作成",
   "確認日": "2026-11-30"
  }
 }
}$json$::jsonb, 'published', 'claude #104')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('melon', $json${
 "family": "ウリ科",
 "scientificName": "Cucumis melo",
 "edibleParts": "果実",
 "germinationTemp": "発芽適温は25〜30℃(マクワ型メロン)。温室メロンは28〜30℃(長野県)。",
 "sproutingTemp": "生育適温は、マクワ型メロンで昼20〜25℃・夜10〜15℃。温室メロンは昼25〜30℃・夜18〜23℃と高い(長野県)。露地で作るプリンス系などはマクワ型に近い。",
 "coldTolerance": "低温に弱い。夜温は8℃が下限の目安(マクワ型。温室メロンは10〜15℃、長野県)。",
 "heatTolerance": "昼温の限界は35℃が目安(長野県)。高温でやや乾燥すると、うどんこ病が出やすい(高知県)。",
 "wetTolerance": "雨や多湿が続くと、べと病やつる枯病が出やすい。排水をよくし、敷きわらやマルチで水はねを防ぐ(茨城県)。",
 "continuousCropping": "つる割病は土の中の病原菌による病気で、病気の出た畑では続けて作らない。つる割病に強い品種や、抵抗性のある台木に接ぎ木した苗を使うと避けやすい。",
 "seedlingQuality": "つる割病を避けるため、抵抗性のある品種や、抵抗性台木に接ぎ木した苗を選ぶ。",
 "pests": [
  {
   "name": "アブラムシ類",
   "symptoms": "葉の裏に群れて汁を吸い、多いと葉が縮んで生育が悪くなる。排せつ物にすす病が出て汚れる。モザイク病などのウイルス病を運ぶ。苗から持ち込まないことが大切。"
  },
  {
   "name": "ウリハムシ",
   "symptoms": "成虫は葉を輪のように食べ、食べあとの縁がギザギザの丸になる。幼虫は土の中で根を食べ、ひどいと日中しおれて枯れる。直まきや定植直後は注意する。寒冷紗などで成虫の飛来を防ぐ。"
  }
 ],
 "diseases": [
  {
   "name": "うどんこ病",
   "symptoms": "主に葉に、うどん粉をまぶしたような白いかびが出る。裏にも出て、多いと葉が枯れあがる。やや乾燥して暖かいときに出やすい。"
  },
  {
   "name": "べと病",
   "symptoms": "葉だけが侵される。葉の表に葉脈で区切られた角ばった褐色の病斑ができ、多湿のときは葉裏に黒っぽいかびが出る。低温で多湿のとき、また肥料切れのときに出やすい。"
  },
  {
   "name": "つる割病",
   "symptoms": "下の葉から順にしおれ、のちに株全体がしおれて枯れる。地際の茎に黒褐色のやにが出る。地温20〜23℃で出やすく、根が傷んでいると進みやすい。"
  },
  {
   "name": "つる枯病",
   "symptoms": "茎の地際近くの節に、淡褐色で水に浸したような病斑ができて軟らかくなり、やにが出る。葉には大きな褐色の病斑ができ、病斑の上に黒い小さな粒が出る。進みは遅いが、株全体がしおれて枯れる。雨やかん水の水はねでうつり、多湿のとき、肥料が多すぎるときに出やすい。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 25,
    "optMax": 30
   },
   "note": "発芽は地温の影響が大きい。気温は目安。長野県の数値(マクワ型メロン25〜30℃。温室メロンは28〜30℃)による。"
  },
  "growth": {
   "mean": {
    "optMin": 15,
    "optMax": 20
   },
   "limit": {
    "dayMax": 35,
    "nightMin": 8
   },
   "note": "露地で作るマクワ型の昼20〜25℃・夜10〜15℃(長野県)の平均として15〜20℃に置いた。温室メロンはこれより3〜5℃ほど高い。障害域は長野県の数値(昼の限界35℃・夜の最低8℃)による。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf",
   "機関": "長野県・高知県",
   "資料": "長野県「主な果菜類の発芽適温と育苗温度(生育適温)のめやす」、高知県「こうち農業ネット 病害虫・生理障害台帳(メロン うどんこ病)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3632 を加工して作成",
   "確認日": "2026-11-30"
  },
  "一般情報": {
   "URL": "https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/utika-kousyuteki.html",
   "機関": "茨城県・高知県",
   "資料": "茨城県「ウリ科野菜(カボチャ,キュウリ,スイカ,メロン)の耕種的防除」https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/kankyouniyasasii/utika-kousyuteki.html、高知県「こうち農業ネット 病害虫・生理障害台帳(メロン つる割病・うどんこ病・ウリハムシ、すいか べと病・つる枯病・ワタアブラムシ)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3626 ほか を加工して作成",
   "確認日": "2026-11-30"
  }
 }
}$json$::jsonb, 'published', 'claude #104')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('pumpkin','watermelon','melon');
commit;
