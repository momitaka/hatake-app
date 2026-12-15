-- 基礎知識マスタ整備 #9(ナガネギ・コネギ・ニラ)。2026-12-15。公開(published)で登録。regional_scheduleは触らない
-- 注意【暫定掲載】(モミタカ承認 2026-12-15): ①ネギ類(ナガネギ・コネギ)の発芽適温・生育適温・pH範囲は、熊本県の「栽培指針 葉ネギ」1件のみ。②ニラの発芽適温は、農林水産省ウェブサイト掲載の施肥基準資料(ニラ・露地栽培)1件のみ(作成元の都道府県は資料に明記がなく未確認)。sources 欄にも【暫定】と明記。画面には出ない。2件目の公的資料が見つかったら【暫定】を外す
-- ナガネギは群馬県(下仁田ねぎ)・千葉県(秋冬ねぎ)、コネギは奈良県・熊本県(葉ネギ)、ニラは奈良県・高知県・農林水産省掲載資料が中心。病害虫はネギ類を宮城県・高知県・茨城県・群馬県、ニラを高知県・宮城県・農林水産省掲載資料で整理(薬剤の記載なし)
-- 商業法人の資料は使っていない。tempZones・size・yieldPerPlantは公的資料が揃わないため入れていない。種まき・土寄せの量や肥料の量は栽培手順の細部として入れていない
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('negi', $json${
 "family": "ヒガンバナ科",
 "scientificName": "Allium fistulosum",
 "edibleParts": "葉鞘(土に埋めて白くした部分)と葉。",
 "germinationTemp": "発芽適温は15〜25℃。30℃では発芽率が下がり、10℃以下では遅れる(熊本県)。",
 "sproutingTemp": "生育適温は15〜20℃。25℃以上では生育が抑えられる(熊本県)。",
 "soilPH": "pH5.7〜7.4の範囲ならほぼ正常に育ち、酸性が強いと生育が急に悪くなる(熊本県)。黒腐菌核病は、石灰で酸性を直して防ぐ(群馬県)。",
 "coldTolerance": "品種によっては耐寒性がとても強い(熊本県)。1月以降は低温で葉枯れが目立つので、できるだけ年内に収穫する(群馬県)。",
 "heatTolerance": "25℃以上では生育が抑えられる(熊本県)。秋冬どりは畑で夏を越すため、高温時に雨が多いと土が過湿になって酸素が足りず、株が弱って欠株が出やすい(千葉県)。",
 "wetTolerance": "湿害に弱い。根は浅く、酸素を多く必要とするので、排水のよい畑を選ぶ(群馬県・千葉県・熊本県)。",
 "continuousCropping": "育苗床は連作を極力避ける(群馬県)。白絹病などの土壌病害が出やすいので、定植直前に未熟な堆肥を入れない(千葉県)。",
 "plantingDepthAndSpacing": "苗を溝に植え、育ちに合わせて株元に土を寄せて白い部分を作る。群馬県(下仁田ねぎ)は畝幅65〜75cm・株間9〜12cm・深さ8〜10cm、千葉県は定植溝の深さ10〜15cm。土寄せは2回ほどに分け、収穫予定の30〜40日前までに終える。土は葉の分かれ目の下まで(群馬県・千葉県)。",
 "harvestSigns": "霜に2〜3回あたると甘みがのってくる。掘り取ったネギは、夜露や霜のあたらない場所で2日ほど干す(群馬県・下仁田ねぎ)。",
 "seasons": {
  "soilPrep": "作土を膨軟にするため、牛ふん堆肥や緑肥を入れる。未熟な堆肥を定植直前に入れると白絹病が出やすい(千葉県)。排水のよい肥沃な畑を選ぶ(群馬県)。",
  "sowing": "春まきは3月上旬〜5月下旬(千葉県)。群馬県の下仁田ねぎは、秋まき10月中旬〜11月上旬、春まき2月下旬〜3月中旬。温暖地の例で、地域によって差がある。",
  "planting": "5月上旬〜7月上旬(千葉県の秋冬どり)。群馬県の下仁田ねぎは7月中旬〜8月中旬。大雨が予想される日は避ける(千葉県)。",
  "harvest": "秋冬どりは11月中旬〜3月中旬(千葉県)。群馬県の下仁田ねぎは11月下旬〜12月中旬。"
 },
 "pests": [
  {
   "name": "ネギアザミウマ",
   "symptoms": "葉にかすり状の白い食害痕が出て、多発すると葉全体が白っぽくなる。高温・乾燥で増えやすく、4〜6月と9〜11月に多い。えそ条斑病のウイルスも運ぶ。畑のまわりの雑草を管理する(宮城県・高知県)。"
  }
 ],
 "diseases": [
  {
   "name": "さび病",
   "symptoms": "葉に橙黄色で少し盛り上がった斑点ができ、裂けて橙色の粉状の胞子が飛ぶ。ひどいと葉が黄白色になって枯れる。気温25℃以下で湿度が高いと出やすく、春と秋に多い。肥料切れで増える(宮城県・群馬県)。"
  },
  {
   "name": "黒斑病",
   "symptoms": "葉に紡錘形で輪の模様のある病斑ができ、黒いすす状のかびが出る。進むと病斑から上が枯れて折れ曲がる。梅雨や秋の長雨のころに多い。排水と風通しをよくする(宮城県・茨城県・群馬県)。"
  },
  {
   "name": "白絹病",
   "symptoms": "土の病気で、高温多湿で多く出る。酸性の土や、未熟な堆肥を株元に入れると増える(群馬県・千葉県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://k-engei.net/contents/koushu_standard/86%E6%B7%BB%E5%89%8A%E5%BE%8C%20%E8%91%89%E3%83%8D%E3%82%AE.pdf",
   "機関": "熊本県【暫定】",
   "資料": "【暫定・公的資料1件のみ】発芽適温・生育適温・pH範囲は熊本県農林水産部園芸生産・流通課「栽培指針 葉ネギ」(ネギの特性の項) https://k-engei.net/contents/koushu_standard/86%E6%B7%BB%E5%89%8A%E5%BE%8C%20%E8%91%89%E3%83%8D%E3%82%AE.pdf のみ。植え付けの間隔と土寄せの時期は群馬県「家庭菜園サポート 下仁田ねぎ」 https://aic.pref.gunma.jp/vegetable/shimonitanegi、千葉県「秋冬ねぎ栽培のポイント」 https://www.pref.chiba.lg.jp/ninaite/network/field-r6/rojiya-2024-02.html",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.pref.chiba.lg.jp/ninaite/network/field-r6/rojiya-2024-02.html",
   "機関": "千葉県・群馬県",
   "資料": "千葉県「秋冬ねぎ栽培(11月中旬から3月中旬出荷)のポイント」 https://www.pref.chiba.lg.jp/ninaite/network/field-r6/rojiya-2024-02.html、群馬県「家庭菜園サポート 下仁田ねぎ」 https://aic.pref.gunma.jp/vegetable/shimonitanegi",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://www.pref.miyagi.jp/documents/8593/02_negi-sabi.pdf",
   "機関": "宮城県・高知県・茨城県・群馬県・千葉県",
   "資料": "宮城県病害虫防除所「病害虫ライブラリー ねぎ(さび病・ネギアザミウマ・黒斑病)」 https://www.pref.miyagi.jp/documents/8593/02_negi-sabi.pdf https://www.pref.miyagi.jp/documents/8593/01_negi-negiazamiuma.pdf https://www.pref.miyagi.jp/documents/8593/04_negi-kokuhan.pdf、高知県「病害虫・生理障害台帳 ねぎ ネギアザミウマ」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3505、茨城県「ネギ-黒斑病」 https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/shiryoshitsu/shiryo-negi-kokuhan.html、群馬県・千葉県(上記)。薬剤の記載は載せていない",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #110')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('konegi', $json${
 "family": "ヒガンバナ科",
 "scientificName": "Allium fistulosum",
 "edibleParts": "葉(緑の部分)。根深ネギと違い、葉を食べる。",
 "germinationTemp": "発芽適温は15〜25℃。30℃では発芽率が下がり、10℃以下では遅れる(熊本県)。",
 "sproutingTemp": "生育適温は15〜20℃。25℃以上では生育が抑えられる(熊本県)。",
 "soilPH": "pH5.7〜7.4の範囲ならほぼ正常に育ち、酸性が強いと生育が急に悪くなる(熊本県)。",
 "coldTolerance": "栽培中に長く低温にあうと花芽ができるので、10月中旬以降の種まきは避ける(奈良県)。品種によっては耐寒性がとても強い(熊本県)。",
 "heatTolerance": "25℃以上では生育が抑えられる。耐暑性の強い品種もある(熊本県)。",
 "wetTolerance": "根は浅く、酸素を多く必要とするので、排水の悪い畑では生育が劣る(熊本県)。日当たりと排水のよい畑を選ぶ(奈良県)。",
 "continuousCropping": "ウイルス病や土壌病害を避けるため、育苗床は連作地を避ける(熊本県・群馬県)。",
 "plantingDepthAndSpacing": "直まきは条間25cmの条まきで、薄く土をかける。本葉が2〜3枚のころに株間1〜2cmに間引く(奈良県)。苗を植える場合は、畝幅80cmに2条植えとし、1か所に3〜4本を浅めに植える(熊本県)。",
 "harvestSigns": "直まきは草丈50cmほどで収穫する。地上部を刈り取れば、残った株から新芽が出て続けて収穫できる(奈良県)。産地では長さ60〜90cm、太さ5〜16mmほどの茎葉を収穫する(熊本県)。",
 "seasons": {
  "soilPrep": "日当たりと排水のよい畑を選ぶ。堆肥と石灰は、種まきや植え付けの10日〜2週間前までに入れておく(奈良県・熊本県)。",
  "sowing": "春まきは3〜4月に育苗する(熊本県の作型図の読み取り)。10月中旬以降の種まきは、花芽ができるので避ける(奈良県)。温暖地の例で、地域によって差がある。",
  "planting": "苗は、種まきから40〜60日を目安に植える。産地の例では7〜8月に定植する(熊本県の作型図の読み取り)。",
  "harvest": "春まきで、秋〜冬に収穫する(熊本県の作型図の読み取り)。直まきは、草丈50cmで収穫でき、刈りながら続けてとれる(奈良県)。"
 },
 "pests": [
  {
   "name": "ネギアザミウマ",
   "symptoms": "葉にかすり状の白い食害痕が出て、多発すると葉全体が白っぽくなる。高温・乾燥で増えやすく、4〜6月と9〜11月に多い。えそ条斑病のウイルスも運ぶ。畑のまわりの雑草を管理する(宮城県・高知県)。"
  }
 ],
 "diseases": [
  {
   "name": "さび病",
   "symptoms": "葉に橙黄色で少し盛り上がった斑点ができ、裂けて橙色の粉状の胞子が飛ぶ。ひどいと葉が黄白色になって枯れる。気温25℃以下で湿度が高いと出やすく、春と秋に多い。肥料切れで増える(宮城県・群馬県)。"
  },
  {
   "name": "黒斑病",
   "symptoms": "葉に紡錘形で輪の模様のある病斑ができ、黒いすす状のかびが出る。進むと病斑から上が枯れて折れ曲がる。梅雨や秋の長雨のころに多い。排水と風通しをよくする(宮城県・茨城県・群馬県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://k-engei.net/contents/koushu_standard/86%E6%B7%BB%E5%89%8A%E5%BE%8C%20%E8%91%89%E3%83%8D%E3%82%AE.pdf",
   "機関": "熊本県【暫定】",
   "資料": "【暫定・公的資料1件のみ】発芽適温・生育適温・pH範囲・植え付け(畝幅・本数)・収穫サイズは熊本県農林水産部園芸生産・流通課「栽培指針 葉ネギ」 https://k-engei.net/contents/koushu_standard/86%E6%B7%BB%E5%89%8A%E5%BE%8C%20%E8%91%89%E3%83%8D%E3%82%AE.pdf のみ。直まきの間隔と収穫の草丈は奈良県「ネギづくりのポイント」 https://www.pref.nara.lg.jp/n120/16285.html",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.pref.nara.lg.jp/n120/16285.html",
   "機関": "奈良県・熊本県",
   "資料": "奈良県「ネギづくりのポイント」(菜園づくりのポイント) https://www.pref.nara.lg.jp/n120/16285.html、熊本県「栽培指針 葉ネギ」(作型図の読み取り) https://k-engei.net/contents/koushu_standard/86%E6%B7%BB%E5%89%8A%E5%BE%8C%20%E8%91%89%E3%83%8D%E3%82%AE.pdf",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://www.pref.miyagi.jp/documents/8593/02_negi-sabi.pdf",
   "機関": "宮城県・高知県・茨城県・群馬県・熊本県",
   "資料": "宮城県病害虫防除所「病害虫ライブラリー ねぎ(さび病・ネギアザミウマ・黒斑病)」 https://www.pref.miyagi.jp/documents/8593/02_negi-sabi.pdf https://www.pref.miyagi.jp/documents/8593/01_negi-negiazamiuma.pdf https://www.pref.miyagi.jp/documents/8593/04_negi-kokuhan.pdf、高知県「病害虫・生理障害台帳 ねぎ ネギアザミウマ」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3505、茨城県「ネギ-黒斑病」 https://www.pref.ibaraki.jp/nourinsuisan/nosose/byobo/boujosidou/shiryoshitsu/shiryo-negi-kokuhan.html、群馬県「家庭菜園サポート 下仁田ねぎ」 https://aic.pref.gunma.jp/vegetable/shimonitanegi。ネギ類共通の病害虫の資料。薬剤の記載は載せていない",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #110')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('nira', $json${
 "family": "ヒガンバナ科",
 "scientificName": "Allium tuberosum",
 "edibleParts": "葉。花茎(花のつぼみがつく茎)も食べられる(奈良県)。",
 "germinationTemp": "発芽適温は20℃前後。10℃以下ではほとんど発芽せず、25℃以上や乾燥でも発芽が悪くなる(農林水産省掲載の施肥基準資料)。種まきから10日ほどで発芽する(奈良県・高知県)。",
 "soilPH": "酸性に弱いので、pH6.0〜6.8を目安に整える(資料によりpH6.0〜6.5、6.5〜6.8)(農林水産省掲載の施肥基準資料・高知県)。",
 "coldTolerance": "耐寒性が非常に強く、休眠して冬を越す(奈良県)。10月中旬ごろ、気温が5℃以下で休眠に入り、11月中旬ごろ葉が黄色くなったら地際で刈り取る(農林水産省掲載の施肥基準資料)。",
 "heatTolerance": "高温・長日の条件で花芽ができて、とう立ちする。8月ごろに花が咲くので、株が疲れないよう早めに摘み取る(高知県・農林水産省掲載の施肥基準資料)。",
 "wetTolerance": "過湿に弱い。排水がよく、通気性のある有機物の多い畑に植える(高知県・農林水産省掲載の施肥基準資料)。",
 "continuousCropping": "多年草で、1度植えると3年ほど続けて収穫できる(奈良県)。収穫2〜3年目を目安に株を更新する(農林水産省掲載の施肥基準資料)。ネダニは連作で増える(高知県・農林水産省掲載の施肥基準資料)。",
 "plantingDepthAndSpacing": "株間・条間は30〜35cm(高知県は30cm、農林水産省掲載の施肥基準資料は株間30〜35cm・条間35cm)。1か所に数本ずつまとめて植える。",
 "harvestSigns": "新しい葉が30cmほどのびたら、株元より少し上で刈り取る(奈良県)。刈り取りから15〜25日ほどで次の収穫になる。取り遅れると風や雨で倒れ、株が弱って病害虫が出やすい(高知県)。1年目は株を育てるため、収穫は10月中旬ごろまでにする(高知県)。",
 "seasons": {
  "soilPrep": "酸性を嫌うので、堆肥と石灰を入れて酸度を整え、深く耕す。多年草なので、他の野菜以上に土づくりをする(奈良県・高知県・農林水産省掲載の施肥基準資料)。",
  "sowing": "春まきは3月中旬〜4月上旬(奈良県)。秋まきは、植え付ける前年の9月上旬〜10月上旬(高知県)。温暖地の例で、地域によって差がある。",
  "planting": "春まきの苗は6月上旬〜7月上旬(奈良県)。7月上旬〜中旬の梅雨明け前に植える例もある(農林水産省掲載の施肥基準資料)。秋まきの苗は、翌年4月下旬までに植える(高知県)。植え付け後は2か月以上、株を育てる(高知県)。",
  "firstFlower": "8月ごろにとう立ちして、花が咲く(高知県・農林水産省掲載の施肥基準資料)。",
  "harvest": "4〜10月に、随時収穫する(奈良県)。1年目は10月中旬ごろまで(高知県)。"
 },
 "pests": [
  {
   "name": "ネダニ",
   "symptoms": "土に埋もれた株元に寄生し、まず外側の葉が枯れ、葉の数や幅が減って草丈ののびが鈍る。ひどいと株が欠ける。連作や酸性の土、高温多湿で増える。発生した畑では連作を避け、作物の残りを畑に残さない(高知県・農林水産省掲載の施肥基準資料)。"
  },
  {
   "name": "ネギアザミウマ",
   "symptoms": "葉にかすり状の白い食害痕が出て品質が落ち、多発すると葉全体が白っぽくなる。ネギ・タマネギなどにもつく(高知県・宮城県)。"
  }
 ],
 "diseases": [
  {
   "name": "白斑葉枯病",
   "symptoms": "葉に白い小さな斑点が出て、のち長い紡錘形〜楕円に広がる。健全な部分との境がはっきりせず、枯れた部分に小さな黒い粒(菌核)ができる。多湿で出やすく、露地では4〜5月に雨が続く年に多い。窒素が多すぎたり、混みすぎたりすると増える。排水をよくする(高知県・農林水産省掲載の施肥基準資料)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://www.maff.go.jp/j/seisan/kankyo/hozen_type/h_sehi_kizyun/attach/pdf/aki3-6.pdf",
   "機関": "農林水産省(掲載資料)・高知県・奈良県【暫定】",
   "資料": "【暫定・発芽適温は公的資料1件のみ】発芽適温は農林水産省ウェブサイト掲載の施肥基準資料「ニラ(露地栽培)」 https://www.maff.go.jp/j/seisan/kankyo/hozen_type/h_sehi_kizyun/attach/pdf/aki3-6.pdf のみ(作成した都道府県は資料に明記がなく未確認)。pH・株間は同資料と高知県「家庭菜園(ニラ)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=595、収穫の草丈は奈良県「ニラづくりのポイント」 https://www.pref.nara.lg.jp/n120/16282.html",
   "確認日": "2026-12-15"
  },
  "時期": {
   "URL": "https://www.pref.nara.lg.jp/n120/16282.html",
   "機関": "奈良県・高知県・農林水産省(掲載資料)",
   "資料": "奈良県「ニラづくりのポイント」 https://www.pref.nara.lg.jp/n120/16282.html、高知県「家庭菜園(ニラ)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=595、農林水産省掲載の施肥基準資料「ニラ(露地栽培)」 https://www.maff.go.jp/j/seisan/kankyo/hozen_type/h_sehi_kizyun/attach/pdf/aki3-6.pdf",
   "確認日": "2026-12-15"
  },
  "一般情報": {
   "URL": "https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3491",
   "機関": "高知県・宮城県・農林水産省(掲載資料)",
   "資料": "高知県「病害虫・生理障害台帳 にら(ネダニ・ネギアザミウマ・白斑葉枯病)」 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3491 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3488 https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=3480、宮城県病害虫防除所「病害虫ライブラリー ねぎ(ネギアザミウマ)」 https://www.pref.miyagi.jp/documents/8593/01_negi-negiazamiuma.pdf、農林水産省掲載の施肥基準資料「ニラ(露地栽培)」(白斑葉枯病・ネダニ)。薬剤の記載は載せていない",
   "確認日": "2026-12-15"
  }
 }
}$json$::jsonb, 'published', 'claude #110')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('negi','konegi','nira');
commit;
