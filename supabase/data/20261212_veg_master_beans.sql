-- 基礎知識マスタ整備 #5(枝豆・大豆・ラッカセイ)。2026-12-12。公開(published)で登録。regional_scheduleは触らない
-- 注意: ラッカセイは公的資料が千葉県が中心(いわき市・茨城県は補助)で、病害虫・一般情報は暫定掲載。適温ゾーン(tempZones)は入れていない。枝豆・大豆の発芽適温は長野県(枝豆)と秋田県(大豆)による。大豆は産地向けの指針が中心
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('edamame', $json${
 "family": "マメ科",
 "scientificName": "Glycine max",
 "edibleParts": "未熟な豆(さやごと収穫する。大豆を未熟なうちに食べるもの)",
 "germinationTemp": "発芽適温は30〜35℃(長野県)。大豆では、15℃以下で発芽が遅れ、10℃以下ではきわめて不良になる(秋田県)。早まきで地温が低いと、出芽までが長引いて鳥やタネバエの被害が出やすい(秋田県・群馬県)。",
 "sproutingTemp": "生育の適温の幅が広い(高知県)。育苗の目安は日中15〜25℃・夜間4〜10℃(長野県)。",
 "coldTolerance": "早めにまくときは、トンネルや不織布で保温する。トンネルなどの被覆を外す時期が開花期と重なると低温・風害が出やすいので、着莢を確認してから外す(群馬県・高知県)。",
 "wetTolerance": "地下水の高い田は過湿になりやすいので避ける(高知県)。水は好むが、開花時に乾くと生育・着莢が悪くなる。開花の1週間ほど前から登熟のはじめにかけて、通路にたっぷりかん水する(群馬県・高知県)。",
 "continuousCropping": "連作や、土を介する病害の出た畑での続けての作付けは避け、輪作する(徳島県)。大豆では3年以上の連作で障害が出やすい(島根県)。",
 "seedlingQuality": "育苗するときは、本葉が出はじめたころ(育苗25日ほど)に植え、1か所2本にする(高知県)。直まきは、鳥よけに不織布や寒冷紗でおおう(群馬県・高知県)。",
 "plantingDepthAndSpacing": "資料で幅がある。群馬県は株間30cm・条間60cmの1条植え。高知県は畝70cmほどで1条、株間20cm・1か所3粒まき、または畝120cmほどで2条、株間25〜40cm。株間が詰まりすぎると実つきが悪くなる(高知県)。覆土は3〜4cm(高知県)。土寄せは、倒れ防止と除草を兼ねて2回。本葉2〜3枚のころと、6〜7枚のころ(群馬県・高知県)。",
 "harvestSigns": "さやが鮮やかな緑色で、豆がふくらんだら収穫する。開花後35〜40日が目安で、さやが退色しないうちに、少し若めで始め、さやの温度が低い早朝に収穫する(群馬県)。種まきから収穫までは極早生で80日前後、早生で86〜90日(高知県)。遅れるとさやが黄色くなり、豆が硬くなって味が落ちる(高知県)。",
 "seasons": {
  "soilPrep": "種まきの15日〜5日前までに肥料を入れて、よく耕す(群馬県・高知県)。窒素肥料が多いと、葉ばかり茂ってさやがつきにくくなるので控えめにする(群馬県・高知県)。",
  "sowing": "4月下旬〜5月下旬(群馬県の露地の例)。トンネルを使えば、早どりで2月下旬から(高知県)。",
  "harvest": "種まきから80〜90日、開花後35〜40日が目安(高知県・群馬県)。"
 },
 "pests": [
  {
   "name": "アブラムシ類",
   "symptoms": "葉の汁を吸い、多いと葉が黄色くなって早く落ち、豆の実入りが悪くなる。ウイルス病も運ぶ。畑のまわりのクローバーなどのマメ科の雑草や、ナス科の雑草を取り除くと出にくい(徳島県)。"
  },
  {
   "name": "吸実性カメムシ類",
   "symptoms": "さやがのびるころから飛んできて、豆の汁を吸う。吸われると豆が太らず、さやが平らになる(板莢)。畑のまわりに雑草が多いと出やすいので、草を刈っておく(徳島県・埼玉県)。"
  },
  {
   "name": "ハスモンヨトウ",
   "symptoms": "8月中旬以降に多く、10月下旬ごろまで続く。幼虫が葉を食べる。大きくなってからは対処しにくいので、小さいうちに見つける(徳島県)。"
  },
  {
   "name": "ハダニ類",
   "symptoms": "乾燥が続くと、葉の裏に付いて汁を吸い、葉に白い小さな点が出て、進むと葉が褐色になって落ちる。"
  }
 ],
 "diseases": [
  {
   "name": "べと病",
   "symptoms": "梅雨ごろから、葉の表に淡い黄色の斑点が出て、裏にかびが生える。種子や、被害を受けた茎葉の残りから伝染するので、収穫後の残りは畑に放置しない(群馬県・島根県)。"
  },
  {
   "name": "モザイク病",
   "symptoms": "葉が黄色と緑のまだらになり、縮む。種子から伝染し、アブラムシが運ぶ。見つけた株は早めに抜いて処分する(島根県・徳島県)。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 30,
    "optMax": 35
   },
   "limit": {
    "nightMin": 10
   },
   "note": "適温は長野県の温度表(エダマメ30〜35℃)による。大豆の資料(秋田県)でも30〜35℃で、15℃以下で遅れ、10℃以下ではきわめて不良。発芽は地温の影響が大きく、気温は目安。生育側は資料で数値が揃わないため入れていない。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf",
   "機関": "長野県・秋田県・高知県",
   "資料": "長野県「主な果菜類の発芽適温と育苗温度のめやす」 https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf、秋田県「大豆指導指針(令和6年)」 https://www.pref.akita.lg.jp/uploads/public/archive_0000009511_00/R6_大豆指導指針.pdf、高知県 こうち農業ネット「家庭菜園(エダマメ)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=671 を加工して作成。発芽適温は長野県(枝豆)と秋田県(大豆)による",
   "確認日": "2026-12-12"
  },
  "時期": {
   "URL": "https://aic.pref.gunma.jp/vegetable/edamame",
   "機関": "群馬県・高知県",
   "資料": "群馬県「家庭菜園サポート えだまめ」 https://aic.pref.gunma.jp/vegetable/edamame、高知県 こうち農業ネット「家庭菜園(エダマメ)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=671 を加工して作成。時期は温暖地の例で、地域によって差がある",
   "確認日": "2026-12-12"
  },
  "一般情報": {
   "URL": "https://aic.pref.gunma.jp/vegetable/edamame",
   "機関": "群馬県・高知県・徳島県・島根県・埼玉県",
   "資料": "群馬県「家庭菜園サポート えだまめ」 https://aic.pref.gunma.jp/vegetable/edamame、高知県 こうち農業ネット「家庭菜園(エダマメ)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=671、徳島県「病害虫総合防除計画」(だいず・えだまめ) https://www.pref.tokushima.lg.jp/file/attachment/916363.pdf、島根県「大豆栽培技術」 https://www.pref.shimane.lg.jp/industry/norin/gijutsu/nougyo_tech/kenyui/sisin_manyuaru/ine-sisin/ine-sisin.data/P97-108daizu.pdf、埼玉県「病害虫診断のポイントと防除対策 No.15 ダイズのカメムシ類」 https://www.pref.saitama.lg.jp/documents/63415/15daizukamemusi.pdf を加工して作成。病害虫は徳島県の防除計画の対象に、群馬県・島根県・埼玉県の記述を合わせた。薬剤の記載は載せていない。1株あたりの収穫量は資料が1件以下のため空",
   "確認日": "2026-12-12"
  }
 }
}$json$::jsonb, 'published', 'claude #106')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('soybean', $json${
 "family": "マメ科",
 "scientificName": "Glycine max",
 "edibleParts": "完熟した豆(乾燥させて使う。味噌・豆腐・煮豆など)",
 "germinationTemp": "発芽の適温は30〜35℃。15℃以下で発芽が遅れ、10℃以下ではきわめて不良になる(秋田県)。極端な早まきは、出芽までが長引いて、タネバエや鳥(ハト)の被害が出やすい(秋田県・島根県)。",
 "sproutingTemp": "生育の適温は25℃付近(秋田県)。",
 "coldTolerance": "18℃以下の低温が続くと、花粉の働きが落ちたり実が太りにくくなる冷害が出る。低温に日照不足や多雨が重なると影響が大きい(秋田県)。",
 "wetTolerance": "生育のはじめは湿気に弱い。一方で、開花後40〜50日は水をよく必要とし、不足すると花や実が落ちたり、豆が小さくなる。開花後に晴天が7日以上続いて、葉がしおれるようなら、かん水する(島根県)。排水のよい畑を選ぶ(島根県・秋田県)。",
 "continuousCropping": "3年以上の連作は、地力の低下や障害が出やすいので、ほかの作物と輪作する(島根県)。連作ではマメシンクイガも増える(秋田県・徳島県)。",
 "seedlingQuality": "毎年の種は、病害虫のない畑のものを使い、紫斑粒・虫食いの粒などを取り除いて、大きさのそろった種を使う(島根県)。",
 "plantingDepthAndSpacing": "畝幅80cmほどで栽培する例が一般的(島根県)。適期の栽植は1㎡あたり8〜12本(島根県の10aあたり8,000〜12,000本から換算)。覆土は2〜4cm(島根県)。土寄せは2回。1回目は種まき後20〜25日(第2複葉のころ)に子葉の節まで、2回目は30〜35日(第5複葉のころ)に最初の複葉の節まで。開花はじめまでに終える。遅れると株を傷める(島根県)。",
 "harvestSigns": "ほとんどの葉が落ち、茎やさやが変色して、軽く振ると豆がカラカラ鳴るころが収穫期(島根県)。早すぎると茎の汁で豆が汚れ、遅れるとさやがはじけて豆がこぼれる(島根県)。茎が手で折るとポキッと折れる程度に乾いたら刈る。乾燥はゆっくり行う(島根県)。",
 "seasons": {
  "sowing": "平坦地は6月中旬〜下旬、山間部は5月下旬〜6月中旬(島根県の例)。早まきは茎葉が茂りすぎて実の害虫も増え、遅まきは生育が不足して収量が下がる(島根県)。",
  "harvest": "葉が落ちて豆がカラカラ鳴るころ(島根県)。"
 },
 "pests": [
  {
   "name": "カメムシ類",
   "symptoms": "開花のころから畑に飛んできて、さやがのびる時期や豆が太る時期に、豆の汁を吸う。吸われると豆が太らず、さやが平らな「板莢」になり、葉がなかなか黄色くならない。山林や川原など、まわりに雑草が多い畑で多い。マメ科の雑草を茂らせない。開花時期の遅い品種を選んだり、種まきを遅らせたりすると飛来が減る(埼玉県・島根県・徳島県)。"
  },
  {
   "name": "アブラムシ類",
   "symptoms": "葉の汁を吸って、多いと葉が黄色くなり、早く落ちて豆の実入りが悪くなる。モザイク病を運ぶ。畑のまわりのクローバーなどマメ科の雑草を取り除く(徳島県・島根県)。"
  },
  {
   "name": "ハスモンヨトウ",
   "symptoms": "夏が高温で乾燥する年には8月ごろから多く、10月下旬まで続く。幼虫が葉を食べる。大きくなると対処しにくいので、若いうちに見つける(徳島県・島根県)。"
  },
  {
   "name": "マメシンクイガ",
   "symptoms": "幼虫がさやに入って豆を食べる。9月上旬が最盛期。連作すると増える。収穫後は早めに畑を耕して残りを土にすき込む(徳島県・秋田県)。"
  }
 ],
 "diseases": [
  {
   "name": "紫斑病",
   "symptoms": "豆の表面に紫色の斑点ができる。実のなる時期に雨が多いと多く出る。収穫後に湿気の高い場所に放置すると被害が増えるので、早く収穫して乾かす。被害の茎葉は畑の外へ持ち出して処分する(徳島県・島根県)。"
  },
  {
   "name": "モザイク病",
   "symptoms": "葉が黄色と緑のまだらになり、縮む。種子から伝染し、アブラムシが運ぶ。見つけた株は早めに抜いて処分する(島根県・徳島県)。"
  },
  {
   "name": "べと病",
   "symptoms": "梅雨ごろから、葉に淡い黄色の斑点が出て、裏にかびが生える。種子や被害の茎葉の残りから伝染する(島根県)。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 30,
    "optMax": 35
   },
   "limit": {
    "nightMin": 10
   },
   "note": "秋田県の数値(適温30〜35℃、15℃以下で遅れ、10℃以下ではきわめて不良)による。枝豆(同じ種)の長野県の温度表も30〜35℃。発芽は地温の影響が大きく、気温は目安。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.akita.lg.jp/uploads/public/archive_0000009511_00/R6_大豆指導指針.pdf",
   "機関": "秋田県・長野県",
   "資料": "秋田県「大豆指導指針(令和6年)」 https://www.pref.akita.lg.jp/uploads/public/archive_0000009511_00/R6_大豆指導指針.pdf、長野県「主な果菜類の発芽適温と育苗温度のめやす」 https://www.pref.nagano.lg.jp/sakuchi/nosei-aec/joho/gijutsu/documents/kasai-ondo.pdf を加工して作成。発芽適温は秋田県(大豆)と長野県(枝豆。同じ種)による。生育の適温(25℃付近)は秋田県のみのため文章にとどめた",
   "確認日": "2026-12-12"
  },
  "時期": {
   "URL": "https://www.pref.shimane.lg.jp/industry/norin/gijutsu/nougyo_tech/kenyui/sisin_manyuaru/ine-sisin/ine-sisin.data/P97-108daizu.pdf",
   "機関": "島根県・秋田県",
   "資料": "島根県「大豆栽培技術」 https://www.pref.shimane.lg.jp/industry/norin/gijutsu/nougyo_tech/kenyui/sisin_manyuaru/ine-sisin/ine-sisin.data/P97-108daizu.pdf、秋田県「大豆指導指針(令和6年)」 https://www.pref.akita.lg.jp/uploads/public/archive_0000009511_00/R6_大豆指導指針.pdf を加工して作成。時期は島根県の例で、地域によって差がある。畑作の産地向けの指針が中心で、家庭菜園向けの資料は見つからなかった",
   "確認日": "2026-12-12"
  },
  "一般情報": {
   "URL": "https://www.pref.shimane.lg.jp/industry/norin/gijutsu/nougyo_tech/kenyui/sisin_manyuaru/ine-sisin/ine-sisin.data/P97-108daizu.pdf",
   "機関": "島根県・徳島県・埼玉県・秋田県",
   "資料": "島根県「大豆栽培技術」 https://www.pref.shimane.lg.jp/industry/norin/gijutsu/nougyo_tech/kenyui/sisin_manyuaru/ine-sisin/ine-sisin.data/P97-108daizu.pdf、徳島県「病害虫総合防除計画」(だいず・えだまめ) https://www.pref.tokushima.lg.jp/file/attachment/916363.pdf、埼玉県「病害虫診断のポイントと防除対策 No.15 ダイズのカメムシ類」 https://www.pref.saitama.lg.jp/documents/63415/15daizukamemusi.pdf、秋田県「大豆指導指針(令和6年)」 https://www.pref.akita.lg.jp/uploads/public/archive_0000009511_00/R6_大豆指導指針.pdf を加工して作成。栽植は10aあたり8,000〜12,000本(島根県)から1㎡あたりに換算。薬剤の記載は載せていない。1株あたりの収穫量は資料が無いため空",
   "確認日": "2026-12-12"
  }
 }
}$json$::jsonb, 'published', 'claude #106')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('rakkasei', $json${
 "family": "マメ科",
 "scientificName": "Arachis hypogaea",
 "edibleParts": "地中でできる豆(さやの中の種子)。未熟なものはゆで豆に使う",
 "germinationTemp": "種まきは5月中〜下旬が目安(千葉県・いわき市)。早まきや、降雨の直前・直後の種まきは、発芽不良になりやすい(千葉県)。種まき後にかん水しない(千葉県)。種はカラスやハト、もぐらに食べられやすいので、不織布やテグスでおおい、出芽したら外す(千葉県・いわき市)。",
 "continuousCropping": "連作すると白絹病などの土の病気が出やすく、収量や品質が下がる。3〜4年に1作が望ましい(千葉県)。茎腐病が出た畑は4〜5年、白絹病が出た畑は5〜6年あける(千葉県)。",
 "seedlingQuality": "種は、病気のない大粒で形のよい豆を選び、殻をむいて、まく直前に出す(千葉県・いわき市)。",
 "wetTolerance": "水はけのよい畑を選ぶ(千葉県)。畝は幅80cm・高さ20cmほどにした例がある(いわき市)。結莢期(開花後約20日以降)と莢が太るころ(7月下旬〜8月中旬)に土が乾くと、莢が減り空莢が増えるので、1週間おきにたっぷりかん水する(千葉県)。",
 "plantingDepthAndSpacing": "株間は27〜30cm、条間45cmの2条植えが基本(千葉県)。1か所に1〜2粒を横向きにまき、覆土は3〜5cm(千葉県・いわき市)。土のpHは6.0〜6.5(苦土石灰で調整)。石灰が足りないと空莢が増える(千葉県)。開花のはじめから、除草を兼ねて中耕・土寄せを2〜3回する(千葉県)。マルチは開花後7〜10日までに外す(千葉県)。",
 "harvestSigns": "葉が半分ほど落ち、黄色くなるころが目安(いわき市)。開花期後の日数では、品種によって約80〜95日(千葉県・茨城県)。収穫の5〜7日前に試し掘りをして、莢の網目がはっきり出たものが8割ほどになったら適期(千葉県)。掘り上げたら、根ごと逆さにして畑で数日干し、その後、殻のまま2〜3週間、日に当てて乾かす(千葉県・いわき市)。",
 "seasons": {
  "sowing": "5月中旬〜下旬(千葉県・いわき市)。遅くとも6月上〜中旬(千葉県)。",
  "harvest": "9月中旬〜10月中旬(千葉県)。10月中旬に葉が半分ほど落ちるころ(いわき市)。"
 },
 "pests": [
  {
   "name": "コガネムシ類",
   "symptoms": "幼虫が莢や根を食べ、莢の表面が網のようになったり、株が弱って枯れたりする。未熟な堆肥は成虫を呼ぶので畑に入れない(千葉県)。"
  },
  {
   "name": "ハダニ類",
   "symptoms": "乾燥するときに、葉の裏に付いて汁を吸う。はじめ小さな白い点が出て、増えると葉が褐色になって早く落ちる(千葉県)。"
  },
  {
   "name": "ヒョウタンゾウムシ類",
   "symptoms": "成虫は葉を食べて左右対称の食べ跡をつけ、幼虫は土の中で莢に穴をあける。成虫は歩いて畑に入る。畑の中と外の雑草を取り除く(千葉県)。"
  }
 ],
 "diseases": [
  {
   "name": "茎腐病",
   "symptoms": "6〜7月ごろ、株が急にしおれて黄色くなり、枯れる。枯れた茎に小さな黒い点がたくさん出る。畑の決まった所に固まって出やすい。見つけた株は早めに抜いて畑の外へ出し、堆肥にしない(千葉県)。"
  },
  {
   "name": "白絹病",
   "symptoms": "高温の時期に、株元が白い糸状のかびにおおわれて、生育が悪くなり枯れる。のちに小さな茶色の粒ができる。茎葉に異常が見えなくても、根や莢に被害が出ることがある。被害の株は周りの土ごと抜いて畑の外へ出す(千葉県)。"
  },
  {
   "name": "褐斑病・黒渋病",
   "symptoms": "葉に円形の斑点ができる。褐斑病は6〜8月中旬に多く、黄色い輪のある褐色の斑点。黒渋病は8月上〜中旬から下の葉に黒褐色の斑点が出て、進むと早く落葉する(千葉県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://www.pref.chiba.lg.jp/ninaite/seikafukyu/documents/05_rakkasei-tebiki.pdf",
   "機関": "千葉県・茨城県",
   "資料": "千葉県「落花生栽培の手引」 https://www.pref.chiba.lg.jp/ninaite/seikafukyu/documents/05_rakkasei-tebiki.pdf、茨城県農業研究所 農研速報(落花生) https://www.pref.ibaraki.jp/nourinsuisan/noken/sokuho/documents/mr20250828.pdf を加工して作成。開花期後の日数は千葉県と茨城県(ナカテユタカ80日)による。温度の数値は公的資料が揃わず、適温ゾーン(tempZones)は入れていない",
   "確認日": "2026-12-12"
  },
  "時期": {
   "URL": "https://www.pref.chiba.lg.jp/ninaite/seikafukyu/documents/05_rakkasei-tebiki.pdf",
   "機関": "千葉県・いわき市",
   "資料": "千葉県「落花生栽培の手引」 https://www.pref.chiba.lg.jp/ninaite/seikafukyu/documents/05_rakkasei-tebiki.pdf、千葉県「温暖化による落花生の開花期の前進と初期の栽培管理のポイント」 https://www.pref.chiba.lg.jp/ninaite/network/field-hata/hata-2025-05.html、いわき市「落花生」 https://www.city.iwaki.lg.jp/www/contents/1001000000756/simple/rakkasei.pdf を加工して作成。時期は関東の例で、地域によって差がある",
   "確認日": "2026-12-12"
  },
  "一般情報": {
   "URL": "https://www.pref.chiba.lg.jp/ninaite/seikafukyu/documents/05_rakkasei-tebiki.pdf",
   "機関": "千葉県・いわき市",
   "資料": "千葉県「落花生栽培の手引」 https://www.pref.chiba.lg.jp/ninaite/seikafukyu/documents/05_rakkasei-tebiki.pdf、千葉県「温暖化による落花生の開花期の前進と初期の栽培管理のポイント」 https://www.pref.chiba.lg.jp/ninaite/network/field-hata/hata-2025-05.html、いわき市「落花生」 https://www.city.iwaki.lg.jp/www/contents/1001000000756/simple/rakkasei.pdf を加工して作成。病害虫は千葉県の資料が中心(暫定)。複数の機関の資料が確認できていない。収穫量は千葉県の10aあたり収量(約237kg、莢つき)を栽植5,000〜5,500株で割った概算(約40〜50g/株)",
   "確認日": "2026-12-12"
  }
 },
 "yieldPerPlant": "1株あたり、乾燥した殻つきで40〜50g前後(千葉県の10aあたり収量約237kgを、栽植5,000〜5,500株で割った概算)。"
}$json$::jsonb, 'published', 'claude #106')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('edamame','soybean','rakkasei');
commit;
