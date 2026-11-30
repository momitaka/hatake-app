-- 基礎知識マスタ整備 #4(ズッキーニ・ゴーヤ・オクラ)。2026-11-30。公開(published)で登録。regional_scheduleは触らない
-- 注意: ゴーヤの数値(発芽・生育の適温と限界温度)は公的資料が熊本県(同県の2資料)のみ。暫定掲載。オクラは適温ゾーン(tempZones)を入れていない(公的資料に適温の数値が無いため)
begin;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('zucchini', $json${
 "family": "ウリ科",
 "scientificName": "Cucurbita pepo",
 "edibleParts": "未熟な果実(開花後2日ほどの花ごと収穫する「花ズッキーニ」もある)",
 "germinationTemp": "発芽適温は25〜30℃(福井県)。地温が20℃以下だと発芽に日数がかかるので、直まきは霜が降りなくなってから行う(青森県)。",
 "sproutingTemp": "生育適温は18〜25℃(福井県)。育苗は日中23〜24℃・夜間16〜18℃が目安(青森県)。",
 "coldTolerance": "低温に弱い。育苗中は本葉が出るときに10℃以下にならないようにする(青森県)。9℃以下になると花粉が少なくなり、受粉しにくい(青森県・岩手県)。",
 "heatTolerance": "35℃以上になると花粉の力が落ちて受粉しにくい(青森県)。25℃以上で不稔が増えるとする資料もある(岩手県)。高温や乾燥が続くと曲がり果やうどんこ病が出やすい(青森県・岩手県)。",
 "wetTolerance": "日当たりがよく、水持ちと水はけのよい畑を選ぶ。水田あと地など水はけの悪い畑は、高さ15〜20cmの高畝にする(青森県)。梅雨など雨が続くと軟腐細菌病が出やすいので、通路にわらを敷いて泥はねを防ぐ(青森県・岩手県)。",
 "seedlingQuality": "若い苗を植える。老化した苗は根の張りが悪く、収量が落ちる(青森県)。本葉1.5枚ほど(青森県)〜3〜4枚(福井県)で植える。",
 "pollination": "雌花と雄花が別々に咲く。虫や風でも受粉するが、低温や高温のときは受粉しにくいので、人工交配で確実にする。その日に咲いた雄花の花びらを取り、雄しべを雌花の柱頭に軽くなぞるようにつける。花は午前中の早いうちにしぼむので、早朝から午前9時ごろまでに済ませる。雄花1つで3〜6花分の受粉ができる(岩手県・青森県)。低温の時期は雌花が先に咲くので、最初の2〜3番果は開花前に摘み取り、株の勢いを保つ(青森県・岩手県)。",
 "plantingDepthAndSpacing": "株間は80〜90cm、畝の間は180cmが基本(青森県・郡山市)。根が浅いので強風で倒れやすく、植えた直後は支柱などで固定する(青森県・郡山市)。子葉の付け根から出るわき芽は、10cmほどのうちに取り除く(青森県・岩手県)。",
 "size": "収穫の目安は長さ15〜20cm(青森県・福井県)。20〜25cmで収穫する例もあり、1本400g前後(郡山市)。",
 "yieldPerPlant": "1株あたり10〜20本ほど(青森県)。郡山市の露地の試験では1株14.8本・1本あたり約390gで、1株約5.8kg(株間90cm・畝間180cm)。",
 "harvestSigns": "開花から3〜4日後(真夏は2〜3日後)で、長さ15〜20cmになったら収穫する。実はすぐ伸びるので、朝夕2回見るとよい(青森県)。交配から収穫までは、暑い時期で約4日、涼しい時期で約8日(福井県)。大きくしすぎると種が大きくなって食感が落ち、株の負担にもなる(福井県)。収穫期間は30〜45日ほどが目安で、50日を過ぎると収量が落ちる(青森県・郡山市)。",
 "seasons": {
  "soilPrep": "植え付けの約1ヶ月前に堆肥を入れる。土のpHは6.0〜6.5が合う。根が浅いので、肥料はマルチの下を中心に入れるとよい(青森県)。",
  "sowing": "露地で育苗してから植える場合は5月中旬〜8月上旬、直まきは6月上旬〜8月上旬(青森県の例)。",
  "planting": "直まきは霜が降りなくなってから(青森県)。苗を植える場合は本葉1.5〜4枚の若い苗で、植えるときは暖かい日を選ぶ。",
  "harvest": "定植後20〜30日で雌花が咲きはじめる(青森県)。収穫期間は30〜45日が目安(青森県)。"
 },
 "pests": [
  {
   "name": "アブラムシ類",
   "symptoms": "若葉の裏や蕾・花に群がって汁を吸い、ウイルス病をうつす。若葉が黄色と緑のまだら(モザイク)になる。生育の初めから見回り、見つけたら早めに対処する。"
  },
  {
   "name": "アザミウマ類",
   "symptoms": "果実の表面を食べ、かすったような傷をつける。花びらの間にひそむことが多い。畑のまわりの雑草にいて飛んでくるので、雑草を茂らせない。"
  },
  {
   "name": "ウリハムシ",
   "symptoms": "成虫は、自分の体を中心に円を描くように葉を食べる。幼虫は土の中で根を食べる。去年たくさん出た畑は、今年も注意する。"
  }
 ],
 "diseases": [
  {
   "name": "ウイルス病",
   "symptoms": "ズッキーニでもっとも被害が大きい病気。はじめ葉に黄色い斑点が出て、進むと葉が縮んで反り、変形した果実が多くなる。アブラムシが運ぶので、アブラムシを見つけたら早めに対処する。病気にかかった株は見つけしだい抜き、畑の外で処分する。"
  },
  {
   "name": "うどんこ病",
   "symptoms": "はじめ下の葉に、白い粉をまぶしたようなかびが出て、のちに上の葉や茎にも広がる。高温で乾燥したとき、また株の勢いが落ちたときに出やすい。"
  },
  {
   "name": "軟腐細菌病",
   "symptoms": "主茎や果実がやわらかく腐り、白いどろどろしたものが付いて悪臭がする。病原菌は土の中にいて、高温で湿ったときにふえ、雨でうつる。傷口や虫の食べあとから入る。病気の株は早く抜き、畑の外へ出す。"
  },
  {
   "name": "曲がり果・尻細り果・尻太り果(生理障害)",
   "symptoms": "曲がり果は高温や乾燥、肥料切れが原因。尻細り果は低温で花粉が少なかったり、雨で受粉がうまくいかなかったときに出る。尻太り果は株の勢いが落ちたときに出る。いずれも見つけたら早めに摘み取る。"
  }
 ],
 "tempZones": {
  "growth": {
   "mean": {
    "optMin": 18,
    "optMax": 25
   },
   "limit": {
    "nightMin": 10
   },
   "note": "適温は福井県の生育適温(18〜25℃)による。青森県の育苗温度(昼23〜24℃・夜16〜18℃)も、この範囲に収まる。障害域は夜10℃未満(青森県。育苗中に本葉が出るとき10℃以下にしない)。高温側は資料で25℃と35℃に分かれるため、障害域を置いていない。発芽の範囲は、公的資料が福井県のみのため入れていない。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://www.pref.fukui.lg.jp/doc/sakai-noso/enngeisinnkou/jissyouseika_d/fil/002.pdf",
   "機関": "福井県・青森県・岩手県・郡山市",
   "資料": "福井県農業試験場 園芸振興センター「直売所向け新規野菜の栽培マニュアル(ズッキーニ)」https://www.pref.fukui.lg.jp/doc/sakai-noso/enngeisinnkou/jissyouseika_d/fil/002.pdf、青森県西北地域県民局「ズッキーニ栽培マニュアル」https://www.pref.aomori.lg.jp/soshiki/kenmin/ni-nosui/files/zukkinisaibaimanyuaru.pdf、岩手県大船渡農業改良普及センター「ズッキーニ技術情報 No.2」https://www.pref.iwate.jp/agri/_res/projects/project_agri/_page_/002/012/732/zukki-ni2-2.pdf、郡山市園芸振興センター「スポット情報紙 ズッキーニを栽培してみませんか?」https://www.city.koriyama.lg.jp/uploaded/attachment/3587.pdf を加工して作成",
   "確認日": "2026-11-30"
  },
  "時期": {
   "URL": "https://www.pref.aomori.lg.jp/soshiki/kenmin/ni-nosui/files/zukkinisaibaimanyuaru.pdf",
   "機関": "青森県・福井県・郡山市",
   "資料": "青森県西北地域県民局「ズッキーニ栽培マニュアル」https://www.pref.aomori.lg.jp/soshiki/kenmin/ni-nosui/files/zukkinisaibaimanyuaru.pdf、福井県農業試験場 園芸振興センター「直売所向け新規野菜の栽培マニュアル(ズッキーニ)」https://www.pref.fukui.lg.jp/doc/sakai-noso/enngeisinnkou/jissyouseika_d/fil/002.pdf、郡山市園芸振興センター「スポット情報紙 ズッキーニを栽培してみませんか?」https://www.city.koriyama.lg.jp/uploaded/attachment/3587.pdf を加工して作成。青森県の時期は東北の例で、地域によって差がある",
   "確認日": "2026-11-30"
  },
  "一般情報": {
   "URL": "https://www.pref.iwate.jp/agri/_res/projects/project_agri/_page_/002/012/732/zukki-ni2-2.pdf",
   "機関": "岩手県・青森県・郡山市",
   "資料": "岩手県大船渡農業改良普及センター「ズッキーニ技術情報 No.2」https://www.pref.iwate.jp/agri/_res/projects/project_agri/_page_/002/012/732/zukki-ni2-2.pdf、青森県西北地域県民局「ズッキーニ栽培マニュアル」https://www.pref.aomori.lg.jp/soshiki/kenmin/ni-nosui/files/zukkinisaibaimanyuaru.pdf、郡山市園芸振興センター「スポット情報紙 ズッキーニを栽培してみませんか?」https://www.city.koriyama.lg.jp/uploaded/attachment/3587.pdf を加工して作成。1株あたりの収量は、青森県の収穫本数(10〜20本/株)と郡山市の試験(14.8本・約390g)による",
   "確認日": "2026-11-30"
  }
 }
}$json$::jsonb, 'published', 'claude #105')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('goya', $json${
 "family": "ウリ科",
 "scientificName": "Momordica charantia",
 "edibleParts": "未熟な果実",
 "germinationTemp": "発芽適温は28〜30℃(熊本県)。種の殻が硬いので、25〜30℃のぬるま湯に数時間〜半日ほどつけてからまくと、発芽が揃いやすい(熊本県)。",
 "sproutingTemp": "生育適温は20〜30℃(熊本県)。育苗では昼25〜28℃・夜15℃以上が目安(熊本県)。",
 "coldTolerance": "低温に弱い。15℃以下になると生育がとても悪くなる(熊本県)。鹿児島市は4月下旬〜5月上旬に植える例を示している。",
 "heatTolerance": "暑さと高温の乾燥に強い(熊本県)。35℃以上になると花粉の力が落ち、実がついても変形果が多くなる(熊本県)。",
 "wetTolerance": "水はけのよい土地を好み、乾燥には強い。水やりは控えめにし、植えた直後と実が大きくなる時期にほどよく与える。水を与えすぎると、葉ばかり茂って雌花の質が落ちる(熊本県)。酸性の土を嫌うので、石灰でpH6.5を目安に整える(熊本県)。",
 "continuousCropping": "つる割病やネコブセンチュウは、同じ畑で続けて作ると被害が大きくなる(熊本県・沖縄県)。つる割病には、カボチャ(新土佐)の台木に接ぎ木した苗が効く(熊本県・沖縄県)。立枯病は、ウリ科以外の作物との輪作が大切(沖縄県)。",
 "seedlingQuality": "本葉が4〜5枚出た苗を植える(熊本県・鹿児島市)。根元が太くてずんぐりした苗がよい(鹿児島市)。",
 "pollination": "雌花と雄花が別々に咲く。基本は虫が受粉するので人工交配はいらないが、初期に虫が少ないときは午前中に人工交配する(熊本県)。鹿児島市は、雄花を摘んで雌花につける手作業を勧めている。",
 "plantingDepthAndSpacing": "ネットや支柱につるをはわせる。つるの整え方は資料で違う。熊本県は親づるを7節で摘心して子づるを3本にし、孫づるを25節あたりまで取り、初期の実は摘んで草勢をつけてから着果させる。鹿児島市は、つるが50cmほど伸びたら先を切る摘心を3〜4回くり返す。プランターは約20cm間隔。",
 "harvestSigns": "開花から12〜20日ほどで収穫する(熊本県)。採り遅れると熟して黄色から赤に変わり、食べられなくなる。高温のときは赤くなるのが早いので注意する(熊本県・沖縄県)。小さくて充実の悪い花は肥大が悪いので、開花のときに取り除く(熊本県)。",
 "seasons": {
  "sowing": "播種から30〜45日で本葉4〜5枚の苗になる(熊本県)。",
  "planting": "4月下旬〜5月上旬(鹿児島市の例)。",
  "harvest": "開花から12〜20日(熊本県)。"
 },
 "pests": [
  {
   "name": "ウリノメイガ",
   "symptoms": "幼虫が葉の裏の葉肉を食べ、葉が白っぽく見える。大きくなると葉をつづり合わせて中で食べ、実も食べる。6月ごろに多い。若い幼虫のうちに気づくと対処しやすい。"
  },
  {
   "name": "アザミウマ類",
   "symptoms": "細かい虫が汁を吸い、育苗期の被害が大きい。実にも出て、多いと変形果になる。キュウリ・スイカなどのウリ科やナス科の苗と離して育てる。"
  },
  {
   "name": "ネコブセンチュウ",
   "symptoms": "根にこぶができる小さな虫で、連作した畑で激しく出る。苗や土から持ち込まれる。連作を避け、被害の根は抜いて処分する。"
  }
 ],
 "diseases": [
  {
   "name": "うどんこ病",
   "symptoms": "葉にはじめ黄色い円形の斑点が出て、その上に白い粉状のかびが広がり、下の葉から黄色くなって枯れる。窒素肥料が多いときや、葉が混み合って過繁茂のとき、高温で湿って日照が足りないときに出やすい。肥料を入れすぎず、古い葉を取って風通しをよくする。"
  },
  {
   "name": "つる割病",
   "symptoms": "はじめ葉の葉脈が黄色くなり、茎の地ぎわに亀裂が入って、しだいに株がしおれる。地ぎわの茎を切ると、中が茶色に変わっている。5〜7月に多く、自根の苗に多い。被害の株は畑の外へ出す。"
  }
 ],
 "tempZones": {
  "germination": {
   "mean": {
    "optMin": 28,
    "optMax": 30
   },
   "note": "発芽は地温の影響が大きい。気温は目安。熊本県の数値(28〜30℃)による。公的資料が熊本県のみのため、暫定の掲載。"
  },
  "growth": {
   "mean": {
    "optMin": 20,
    "optMax": 30
   },
   "limit": {
    "dayMax": 35,
    "nightMin": 15
   },
   "note": "適温は熊本県の生育適温(20〜30℃)による。障害域は熊本県の数値(15℃以下は生育不良、35℃以上は花粉の力が落ちる)による。公的資料が熊本県のみのため、暫定の掲載。"
  }
 },
 "sources": {
  "数値": {
   "URL": "https://k-engei.net/contents/koushu_standard/109%E8%80%95%E7%A8%AE%E5%9F%BA%E6%BA%96%E7%94%A8%E3%83%8B%E3%82%AC%E3%82%A6%E3%83%AA%EF%BC%88%E5%8D%8A%E4%BF%83%E6%88%90.pdf",
   "機関": "熊本県",
   "資料": "熊本県「耕種基準 ニガウリ(半促成)」https://k-engei.net/contents/koushu_standard/109%E8%80%95%E7%A8%AE%E5%9F%BA%E6%BA%96%E7%94%A8%E3%83%8B%E3%82%AC%E3%82%A6%E3%83%AA%EF%BC%88%E5%8D%8A%E4%BF%83%E6%88%90.pdf、熊本県農業研究センター「白ニガウリ」https://www.pref.kumamoto.jp/uploaded/attachment/5289.pdf を加工して作成。適温と限界温度は熊本県の資料のみ(暫定)",
   "確認日": "2026-11-30"
  },
  "時期": {
   "URL": "https://www.pref.kumamoto.jp/uploaded/attachment/5289.pdf",
   "機関": "熊本県・鹿児島市",
   "資料": "熊本県農業研究センター「白ニガウリ」https://www.pref.kumamoto.jp/uploaded/attachment/5289.pdf、熊本県「耕種基準 ニガウリ(半促成)」、鹿児島市「ゴーヤの育て方」https://www.city.kagoshima.lg.jp/kankyo/kankyo/kanseisaku/machizukuri/kankyo/ondanka/midori/documents/201041283649.pdf を加工して作成。熊本県の収穫までの日数はハウス栽培の例",
   "確認日": "2026-11-30"
  },
  "一般情報": {
   "URL": "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/034/947/goyanobbyougaityutati.pdf",
   "機関": "沖縄県・熊本県・鹿児島市",
   "資料": "沖縄県農林水産部「ゴーヤーの病害虫たち」https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/034/947/goyanobbyougaityutati.pdf、熊本県「耕種基準 ニガウリ(半促成)」、熊本県農業研究センター「白ニガウリ」、鹿児島市「ゴーヤの育て方」を加工して作成",
   "確認日": "2026-11-30"
  }
 }
}$json$::jsonb, 'published', 'claude #105')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
insert into veg_basic_info_defaults (veg_key,basic_info,status,updated_by) values ('okra', $json${
 "family": "アオイ科",
 "scientificName": "Abelmoschus esculentus",
 "edibleParts": "未熟なさや(果実)",
 "germinationTemp": "地温が15℃以下だと、発芽が悪くなり、苗立枯病が出やすい(高知県・徳島県)。種まきは地温が上がってから行い、マルチやトンネルで地温を確保する(高知県)。種は皮が固いので、前の晩にぬるま湯か水に浸してからまく(群馬県・高知県)。",
 "sproutingTemp": "暑さに強く、高温を好む作物(群馬県)。",
 "coldTolerance": "低温に弱い。10℃以下では生育が劣る(群馬県)。種まきが早すぎないよう、適期にまく。",
 "heatTolerance": "暑さに強い(群馬県)。気温が高い時期は実の肥大が速いので、採り遅れに注意する(高知県)。",
 "wetTolerance": "日当たりと水はけのよい畑が合う(群馬県・高知県)。排水の悪い畑は、高うねにして暗きょなどで水を抜く(徳島県)。種まき時の過湿は、発芽不良や立枯れの原因になる(高知県)。極端に乾く場合は、通路に水をやる(群馬県)。",
 "continuousCropping": "連作を嫌う。前の年に作った畑には作らない(群馬県)。続けて作ると土の病害虫が出やすいので、ほかの作物と輪作する(高知県・徳島県)。",
 "seedlingQuality": "根がまっすぐ深く伸びて細かい根が少なく、植え替えに向かないので、畑に直まきする(群馬県)。",
 "plantingDepthAndSpacing": "資料で幅がある。群馬県は条間45cm・株間30cmの2条植えで、1か所に4〜5粒まき、のちに3本立てにする。高知県は畝幅160〜180cmで、17〜18cm間隔に4〜5粒ずつ2条にまき、2〜3本立てにする。間引きは本葉3〜5枚のころ、形の悪いものや遅れているものから行う(群馬県・高知県)。通路は1m以上あると収穫しやすい(群馬県)。",
 "size": "収穫の目安は長さ7〜10cm(群馬県)。約7cmで収穫する例もある(高知県)。",
 "harvestSigns": "開花から4〜5日後で、長さ7〜10cmのさやをはさみで収穫する。最盛期は朝晩2回収穫できる(群馬県・高知県)。種まきから60〜70日で収穫がはじまる(高知県)。さやの毛でかゆみやかぶれが出ることがあるので、手袋などを着ける(群馬県・高知県)。収穫したさやより下の葉は取り、風通しと光をよくする。草勢が落ちているときは、さやの下に葉を2〜3枚残す(群馬県・高知県)。",
 "seasons": {
  "soilPrep": "種まきの10〜20日前までに石灰や元肥を入れてよく耕す(群馬県・高知県)。元肥が多すぎると着果しにくいので、追肥を中心にする(高知県)。",
  "sowing": "5月中旬〜下旬(群馬県)。トンネルを使うと、気温の低い時期の種まきができる(高知県)。",
  "harvest": "種まきから60〜70日で収穫がはじまる(高知県)。"
 },
 "pests": [
  {
   "name": "アブラムシ類",
   "symptoms": "本葉3枚ごろからつきやすくなる。葉裏に群がって汁を吸う。"
  },
  {
   "name": "カメムシ類",
   "symptoms": "さやが吸われると、その部分から曲がり、品質が大きく落ちる。見つけたら捕まえて処分する。"
  },
  {
   "name": "ハスモンヨトウ",
   "symptoms": "夏から秋に多い蛾の幼虫で、葉などを食べる。防虫ネットで成虫の飛来と産卵を防ぐ。"
  }
 ],
 "diseases": [
  {
   "name": "苗立枯病",
   "symptoms": "発芽したばかりの苗が立ち枯れる。種まき時の過湿や、地温が15℃以下のときに出やすい。トンネルなどで地温を上げておき、風のない晴れた日の午前中にまく(高知県・徳島県)。"
  }
 ],
 "sources": {
  "数値": {
   "URL": "https://aic.pref.gunma.jp/vegetable/okura",
   "機関": "群馬県・高知県・徳島県",
   "資料": "群馬県「オクラ(家庭菜園サポート)」https://aic.pref.gunma.jp/vegetable/okura、高知県「こうち農業ネット 家庭菜園(オクラ)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=592、徳島県「徳島県病害虫総合防除計画」(令和6年3月)https://www.pref.tokushima.lg.jp/file/attachment/916363.pdf を加工して作成。適温の数値は公的資料で複数見つからなかったため、適温ゾーンは入れていない",
   "確認日": "2026-11-30"
  },
  "時期": {
   "URL": "https://aic.pref.gunma.jp/vegetable/okura",
   "機関": "群馬県・高知県",
   "資料": "群馬県「オクラ(家庭菜園サポート)」https://aic.pref.gunma.jp/vegetable/okura、高知県「こうち農業ネット 家庭菜園(オクラ)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=592 を加工して作成。群馬県の時期は関東の例で、地域によって差がある",
   "確認日": "2026-11-30"
  },
  "一般情報": {
   "URL": "https://www.pref.tokushima.lg.jp/file/attachment/916363.pdf",
   "機関": "徳島県・群馬県・高知県",
   "資料": "徳島県「徳島県病害虫総合防除計画」(令和6年3月)https://www.pref.tokushima.lg.jp/file/attachment/916363.pdf、群馬県「オクラ(家庭菜園サポート)」https://aic.pref.gunma.jp/vegetable/okura、高知県「こうち農業ネット 家庭菜園(オクラ)」https://www.nogyo.tosa.pref.kochi.lg.jp/info/dtl.php?ID=592 を加工して作成",
   "確認日": "2026-11-30"
  }
 }
}$json$::jsonb, 'published', 'claude #105')
on conflict (veg_key) do update set basic_info=excluded.basic_info, status='published', updated_by=excluded.updated_by;
select veg_key,status from veg_basic_info_defaults where veg_key in ('zucchini','goya','okra');
commit;
