-- 基礎知識マスタ整備 #6(トウモロコシ)。2026-12-15。公開(published)で登録。regional_scheduleは触らない
-- 注意: 対象は家庭菜園で一般的なスイートコーン。バジル・ツルムラサキは別ファイル(20261215_veg_master_basil_tsurumurasaki.sql)で暫定掲載。発芽適温は資料で25〜36℃と幅が分かれるため適温ゾーン(tempZones)は生育のみ。病気は公的資料が1件だけの内容のため載せていない
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('corn', $json${
 "family": "イネ科",
 "scientificName": "Zea mays",
 "edibleParts": "未熟な雌穂の粒(家庭菜園では、糖分の多いスイートコーンが一般的)",
 "germinationTemp": "発芽は地温の影響が大きい。適温は資料で幅が分かれ、25〜30℃(広島市)、30〜35℃(福井県)、32〜36℃(長野県)。最低でも地温12〜13℃は確保したい(福井県)。早い時期は低温で発芽や生育が悪くなりやすいので、早めにマルチを張って地温を確保する(群馬県)。",
 "sproutingTemp": "生育適温は22〜30℃(福井県・長野県)。25〜30℃とする資料もある(広島市)。35℃以上になると高温の害が出る(福井県)。",
 "coldTolerance": "低温に弱い。早まきでは、透明マルチやトンネルで地温を確保する(群馬県・高知県)。トンネルは、遅霜の心配がなくなる4月上〜中旬に外す。外す前に十分に換気して、外の空気に慣らす(高知県)。",
 "wetTolerance": "根が少なく深く入るので、耕土が深く、水はけのよい畑を選ぶ(高知県・広島市)。水は、雄穂が出る前から雌穂が大きくなるころにかけて切らさない(広島市)。追肥のときにもたっぷりかん水する(高知県)。",
 "continuousCropping": "連作を避ける(高知県)。イネ科なので、ほかの科の野菜と輪作しやすい(福井県)。",
 "seedlingQuality": "育苗は2週間ほどで、本葉3枚ほどで植える(福井県)。苗は、色が悪くひょろ長いものを避け、がっちりしたものを選ぶ(広島市)。",
 "pollination": "風で花粉が運ばれる。雄穂は雌穂より3〜4日以上早く咲く。1列だけだと受粉しにくく、粒の抜けた穂になるので、3列以上まとめて植える(広島市)。",
 "plantingDepthAndSpacing": "株間は25〜35cmの2条植えが基本。畝幅は、95cmの畝に通路50〜60cm(群馬県)、畝幅140〜180cmの2条(広島市・福井県・高知県)など資料で幅がある。種は1か所に2〜3粒、深さ2〜3cmにまく(群馬県・福井県・高知県)。本葉3〜5枚のころに、残す株の根を傷めないよう1本にする(群馬県・福井県・高知県)。株元から出るわき芽は、実の太りがよくなるので取らない(広島市・福井県・高知県)。ただし、茂りすぎたときや遅まきでは取ってもよい(群馬県)。追肥は、本葉5〜7枚のころと、雄穂が出はじめるころ(広島市・福井県・高知県)。追肥のときは土寄せをして、倒れるのを防ぐ(高知県)。",
 "yieldPerPlant": "1株に1本(最上位の1房取り)。2〜3本つくので、最上位だけ残し、下の穂は絹糸が出はじめるころに、茎を傷めないようかき取る(群馬県・広島市・福井県・高知県)。かき取った穂はヤングコーンとして使える(広島市)。",
 "harvestSigns": "絹糸が出てから20〜30日ほどが目安(福井県は20日を過ぎたら試し採り、広島市は22〜24日、群馬県は25〜30日)。絹糸が茶色くかれて、穂の先の粒が黄色く色づきはじめ、皮の上から指で押すと粒がつぶれるころが収穫のしどき(群馬県・福井県・広島市)。種まきから収穫までは、85〜90日が目安(高知県・広島市)。早すぎると甘みが少なく、遅れると粒の皮がかたくなる(広島市)。収穫後は急に甘みが落ちるので、涼しい朝のうちに収穫して、早めに食べる(群馬県・広島市)。",
 "seasons": {
  "soilPrep": "種まきの約1ヶ月前までに苦土石灰と堆肥を入れてよく耕す。元肥は種まきの7日前までに入れる(高知県)。吸肥力が強いので、堆肥を多めに入れる(群馬県)。",
  "sowing": "露地では4〜5月(広島市は5月のじかまきが一般的)。早まきは、トンネルやマルチを使って2月下旬〜3月中旬、または3月上旬〜4月上旬(高知県・群馬県の例)。続けて収穫するときは、3〜7日あけて少しずつまく(福井県)。",
  "planting": "苗は本葉3枚ほどで植える(福井県)。広島市は4月はじめにまいた苗を5月に植える例。",
  "harvest": "種まきから85〜90日、絹糸が出てから20〜30日が目安(高知県・広島市・群馬県・福井県)。"
 },
 "pests": [
  {
   "name": "アワノメイガ",
   "symptoms": "トウモロコシのいちばんの害虫。雄穂が出はじめるころから注意し、見つけたら捕殺する(群馬県・高知県)。穂の先の絹糸のあたりに幼虫が入り込むことがある。"
  },
  {
   "name": "アブラムシ類",
   "symptoms": "発生の多い害虫。絹糸が出るころなどに多い。見つけたら早めに対処する(群馬県・福井県)。"
  },
  {
   "name": "タネバエ",
   "symptoms": "堆肥や厩肥が多い畑や、5月下旬〜6月上旬のまき付けで出やすい。種や芽を食べる(群馬県)。"
  },
  {
   "name": "鳥獣害(カラス・ハト・タヌキなど)",
   "symptoms": "まいたあとの種や、芽が出たころの苗、実のなるころの穂が、鳥や獣に食べられる。種まき後は釣り糸を張る、実の時期は網をかけるなどで防ぐ(群馬県・広島市)。"
  }
 ],
 "diseases": [],
 "tempZones": {
  "growth": {
   "mean": {
    "optMin": 22,
    "optMax": 30
   },
   "limit": {
    "dayMax": 35
   },
   "note": "生育適温は福井県・長野県の22〜30℃による(広島市は25〜30℃)。高温側の障害域は福井県の35℃以上による。発芽の適温は資料で25〜36℃と幅が分かれるため、適温ゾーンには入れていない。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.fukui.lg.jp/doc/sakai-noso/enngeisinnkou/jissyouseika_d/fil/002.pdf",
   "機関": "福井県・長野県・広島市",
   "資料": "福井県農業試験場 園芸振興センター「直売所向け新規野菜の栽培マニュアル(スイートコーン)」 https://www.pref.fukui.lg.jp/doc/sakai-noso/enngeisinnkou/jissyouseika_d/fil/002.pdf、長野県「主な果菜類の発芽適温と育苗温度のめやす」 https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf、広島市農林水産振興センター「市民菜園 栽培ごよみ(スイートコーン)」 https://www.haff.city.hiroshima.jp/siminnsaienn/saibaigoyomi/corn.pdf を加工して作成。発芽適温は資料で幅が分かれるため文章で併記した",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://aic.pref.gunma.jp/vegetable/corn",
   "機関": "群馬県・高知県・広島市・福井県",
   "資料": "群馬県「家庭菜園サポート とうもろこし」 https://aic.pref.gunma.jp/vegetable/corn、高知県 こうち農業ネット「家庭菜園(スイートコーン)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=554、広島市「市民菜園 栽培ごよみ(スイートコーン)」 https://www.haff.city.hiroshima.jp/siminnsaienn/saibaigoyomi/corn.pdf、福井県「直売所向け新規野菜の栽培マニュアル」 https://www.pref.fukui.lg.jp/doc/sakai-noso/enngeisinnkou/jissyouseika_d/fil/002.pdf を加工して作成。時期は温暖地の例で、地域によって差がある",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://aic.pref.gunma.jp/vegetable/corn",
   "機関": "群馬県・高知県・広島市・福井県",
   "資料": "群馬県「家庭菜園サポート とうもろこし」 https://aic.pref.gunma.jp/vegetable/corn、高知県 こうち農業ネット「家庭菜園(スイートコーン)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=554、広島市「市民菜園 栽培ごよみ(スイートコーン)」 https://www.haff.city.hiroshima.jp/siminnsaienn/saibaigoyomi/corn.pdf、福井県「直売所向け新規野菜の栽培マニュアル」 https://www.pref.fukui.lg.jp/doc/sakai-noso/enngeisinnkou/jissyouseika_d/fil/002.pdf を加工して作成。薬剤の記載は載せていない。病気は公的資料が群馬県のみの内容(すじ萎縮病・倒伏細菌病)のため載せていない。サイズは家庭菜園向けの数値が無いため空",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #107')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('corn');
commit;
