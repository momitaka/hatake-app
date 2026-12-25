// @ts-check
// ===== 共通ヘルパー・マスタデータ =====
import { masterData, segData } from './state.js';

/** @param {string} cropId @returns {Object<string,string>} 現在の栽培レシピの{工程ID:工程名} */
export function recipeTaskNames(cropId){
  const veg=masterData.vegMaster[cropId];
  const names=/** @type {Object<string,string>} */({});
  if(veg&&veg.phases)veg.phases.forEach(/** @param {any} ph */ph=>ph.tasks.forEach(/** @param {any} t */t=>{names[t.id]=t.name;}));
  return names;
}
// 完了後に工程を削除・再生成しても作業記録が表示できるよう、過去データは工程名の控え(taskNames)を持つ(TSK-142)。
// 控えが無い過去データは読み込み時に現在のレシピから補う(ここでは保存せず、次の保存で一緒に書き込まれる)。
export function backfillArchivedTaskNames(){
  Object.values(segData.archived).forEach(a=>{
    if(a.taskNames)return;
    const names=recipeTaskNames(a.cropId);
    if(Object.keys(names).length)a.taskNames=names;
  });
}

/** アイコン表示ヘルパー: iconFileがあれば\<img\>、なければ絵文字にフォールバック
 * @param {{id?: string, iconFile?: string|null, emoji?: string}} veg @param {number} [size] @returns {string} */
export function vegIconHtml(veg, size) {
  size = size || 18;
  if (!veg) return '';
  var preset = PRESET_VEGS.find(function(p){return p.id===veg.id;});
  var iconFile = veg.iconFile || (preset ? preset.iconFile : null) || null;
  var src = iconFile ? (ICON_B64[iconFile] || masterData.customIcons[iconFile] || null) : null;
  if (src) {
    return '<img src="'+src+'" width="'+size+'" height="'+size+'" style="object-fit:contain;vertical-align:middle;flex-shrink:0;mix-blend-mode:multiply">';
  }
  return '<span style="font-size:'+(Math.round(size*0.9))+'px;line-height:1">'+(veg.emoji||'')+'</span>';
}

// 育成方法・作期・地域の選択肢。栽培レシピ詳細の編集セレクト・一覧の表示ラベルの両方で使う。
export const GROW_METHOD_OPTIONS=[{v:'seedling',l:'苗から'},{v:'seed_pot',l:'種（ポット）から'},{v:'seed_ground',l:'種（地植え）から'}];
export const SEASON_OPTIONS=[{v:'spring',l:'春まき'},{v:'summer',l:'夏まき'},{v:'autumn',l:'秋まき'},{v:'winter',l:'冬まき'},{v:'year_round',l:'通年'}];
export const REGION_OPTIONS=[{v:'cool',l:'冷涼地'},{v:'middle',l:'中間地'},{v:'warm',l:'暖地'}];
/** @param {{v:string,l:string}[]} options @param {string|undefined} value @returns {string} */
export function optionLabel(options,value){const o=options.find(o=>o.v===value);return o?o.l:'';}

// 地域別見通しスケジュール（regional_schedule）関連の定数・ヘルパー。
// TSK-65: 工程表(phases)とは別枠で、地域区分ごとの絶対的な時期の見通しを示す機能。
export const SCHEDULE_EVENT_OPTIONS=[{v:'soil_prep',l:'土づくり'},{v:'sowing',l:'種まき'},{v:'planting',l:'定植'},{v:'harvest',l:'収穫'}];
export const MONTH_PART_OPTIONS=[{v:'early',l:'上旬'},{v:'mid',l:'中旬'},{v:'late',l:'下旬'}];
export const SCHEDULE_CONSTRAINT_TYPE_OPTIONS=[{v:'min_soil_temp',l:'発芽最低地温(℃)'},{v:'max_air_temp',l:'高温阻害(℃以上)'},{v:'min_air_temp',l:'低温注意(℃以下)'},{v:'frost_end',l:'初霜で収穫終了'}];
/** @param {{month?:number,part?:string}|undefined} mp @returns {string} 「4月中旬」のように月+旬を表示用に整形する。month未設定なら空文字 */
export function monthPartLabel(mp){if(!mp||!mp.month)return '';return mp.month+'月'+(mp.part?optionLabel(MONTH_PART_OPTIONS,mp.part):'');}
/** @param {{before?:{month?:number,part?:string},from?:{month?:number,part?:string},to?:{month?:number,part?:string}}|undefined} ev @returns {string} 期限型「◯月上旬までに」・期間型「◯月中旬〜◯月上旬」を整形する。未設定イベントは空文字 */
export function formatScheduleEvent(ev){
  if(!ev)return '';
  if(ev.before)return monthPartLabel(ev.before)?monthPartLabel(ev.before)+'までに':'';
  const fromLabel=monthPartLabel(ev.from),toLabel=monthPartLabel(ev.to);
  if(!fromLabel&&!toLabel)return '';
  return fromLabel+(toLabel?'〜'+toLabel:'');
}
/** @param {string} growMethod @returns {{sowing:boolean,planting:boolean}} 育成方法（直まき/苗定植/育苗定植）に応じた種まき・定植イベントの出し分け。soil_prep/harvestは常に対象（harvestは必須、soil_prepはレシピ単位の任意） */
export function scheduleEventVisibility(growMethod){
  if(growMethod==='seed_ground')return{sowing:true,planting:false}; // 直まき：種まき＝定植なので定植は出さない
  if(growMethod==='seed_pot')return{sowing:true,planting:true}; // 育苗して定植：両方出す
  return{sowing:false,planting:true}; // seedling（苗から）：種まきは出さない
}

// 地域別見通しスケジュールのカレンダー表示（TSK-65拡張）で使う配色・アイコン・位置計算。
// 色は工程表フェーズタイムライン(PHASE_COLORS)の準備期/定植・活着期/着果・収穫期と揃えている（視覚的な地続き感のため。cssColor
// を返さずカレンダー用の固定値として独立させているのは、PHASE_COLORSがレシピごとの配列インデックスで循環割当される値のため）。
export const SCHEDULE_EVENT_COLORS={soil_prep:'#B98A4A',sowing:'#7CAE45',planting:'#9CC168',harvest:'#E8973D'};
/** @param {'soil_prep'|'sowing'|'planting'|'harvest'} kind @param {string} [growMethod] sowingのみgrowMethodでアイコンを出し分ける（seed_pot=ポット、それ以外=直まき）。Tablerフォントに無いためsowingはインラインSVGを自作
 * @returns {string} currentColorで塗られるアイコンのHTML（色は呼び出し側の親要素のcolorに従う） */
export function scheduleEventIconHtml(kind,growMethod){
  if(kind==='soil_prep')return '<i class="ti ti-shovel" aria-hidden="true"></i>';
  if(kind==='planting')return '<i class="ti ti-seeding" aria-hidden="true"></i>';
  if(kind==='harvest')return '<i class="ti ti-basket" aria-hidden="true"></i>';
  if(growMethod==='seed_pot'){
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6 L19 6"/><path d="M6.5 6 L8 18 L16 18 L17.5 6"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8 L12 4 L16 8"/><circle cx="12" cy="4" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/><path d="M6 20 L18 20"/></svg>';
}
// カレンダーは1月始まり固定ではなく、今日の月を中心に前後6ヶ月ぶん回転させた窓（12ヶ月分、ラベルは月をまたいで循環する）で表示する。
// 「月単位」の連続値（0〜12、1.0=1ヶ月分の幅）で位置を持ち、呼び出し側でpx幅を掛けて実際の座標にする。
/** @returns {number} 窓の開始月（今日の月の6ヶ月前、1〜12） */
export function scheduleWindowStartMonth(){
  const todayMonth=new Date().getMonth()+1;
  return ((todayMonth-6-1+12*10)%12)+1;
}
/** @param {{month?:number,part?:string}|undefined} mp @param {number} startMonth scheduleWindowStartMonth()の値 @returns {number|null} 窓内の0〜12の連続位置。month未設定ならnull */
export function monthPartWindowUnits(mp,startMonth){
  if(!mp||!mp.month)return null;
  const off=mp.part==='early'?0.05:mp.part==='late'?0.7:0.35;
  return ((mp.month-startMonth+12)%12)+off;
}
/** @returns {number} 実際の今日の日付の、窓内での0〜12の連続位置（窓は今日の月を中心に組むため常に6+月内の経過割合になる） */
export function todayWindowUnits(){
  const d=new Date();
  const day=d.getDate();
  const daysInMonth=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
  return 6+(day-1)/daysInMonth;
}

export const FAMILIES={'ナス科':{border:'#D85A30',bg:'#FAECE7'},'ウリ科':{border:'#639922',bg:'#EAF3DE'},'マメ科':{border:'#378ADD',bg:'#E6F1FB'},'アブラナ科':{border:'#EF9F27',bg:'#FAEEDA'},'ヒガンバナ科':{border:'#7F77DD',bg:'#EEEDFE'},'セリ科':{border:'#BA7517',bg:'#F5EAD8'},'キク科':{border:'#D4537E',bg:'#FBEAF0'},'シソ科':{border:'#1A9988',bg:'#E3F4F2'},'アオイ科':{border:'#C0873F',bg:'#F8EFDF'},'その他':{border:'#9C9A93',bg:'#F1EFE8'}};
export const MAJOR_STATUS=[{id:'ready',name:'準備中',color:'#854F0B',bg:'#FAEEDA'},{id:'growing',name:'生育中',color:'#27500A',bg:'#d4f0b8'},{id:'harvesting',name:'収穫中',color:'#633806',bg:'#fdf5b0'},{id:'done',name:'完了',color:'#444441',bg:'#F1EFE8'}];
// 工程表のフェーズ帯タイムライン用の配色。フェーズ名やフェーズ数はレシピごとに異なるため、
// veg.phasesの配列インデックスに対して循環的に割り当てる（インデックスが同じでも野菜が違えば別フェーズを指す）
export const PHASE_COLORS=['#B98A4A','#9CC168','#3F9E88','#E8973D','#A9A79E','#7C9CC9','#C97C9C','#8AA6A3'];
/** @param {string} name @returns {string} フェーズ名末尾の「フェーズ」を除去する（AI生成レシピは名称に「フェーズ」を含むことがあり、タイムラインや凡例で重複表示されて冗長になるため） */
export function stripPhaseSuffix(name){return name&&name.endsWith('フェーズ')?name.slice(0,-4):name;}
export const UNITS=['個','g','kg','袋','束','本'];
export const SIZE_LABELS=['小','中','大','過大','不良'];

/** 基礎知識マスタを共有する種別(別名→本体)。トマトは大玉・中玉・ミニで、サイズと1花房の着果数以外は同じなので1つのマスタで持つ(2026-12-15)。表示名・IDは変えない */
const VEG_KEY_ALIASES={mini_tomato:'tomato'};
/** 名前で種別を探すときの表記ゆれ(漢字・ひらがな表記→プリセット名)。自由入力でよく使われるものだけ */
const VEG_NAME_SYNONYMS={'小松菜':'コマツナ','白菜':'ハクサイ','大葉':'オオバ','人参':'ニンジン','大根':'ダイコン','茄子':'ナス','胡瓜':'キュウリ','玉ねぎ':'タマネギ','玉葱':'タマネギ','長ねぎ':'ナガネギ','長ネギ':'ナガネギ','ねぎ':'ナガネギ','里芋':'サトイモ','生姜':'ショウガ','南瓜':'カボチャ','西瓜':'スイカ','落花生':'ラッカセイ','唐辛子':'とうがらし','蕪':'カブ','牛蒡':'ゴボウ','春菊':'シュンギク','水菜':'ミズナ','ほうれん草':'ホウレンソウ','ホウレン草':'ホウレンソウ','じゃがいも':'ジャガイモ','さつまいも':'サツマイモ','とうもろこし':'トウモロコシ','きゅうり':'キュウリ','なす':'ナス','にんじん':'ニンジン','だいこん':'ダイコン'};
/** @param {string} name @returns {string} 末尾の括弧書きを除き、表記ゆれをプリセット名に寄せた名前(例: トマト(大玉)→トマト、小松菜→コマツナ) */
function baseVegName(name){const n=String(name||'').replace(/[(（].*[)）]\s*$/,'').trim();return VEG_NAME_SYNONYMS[n]||n;}
/** 栽培レシピの「種別(野菜キー)」を返す。基礎知識マスタ(veg_basic_info_defaults)を引く鍵。種別の指定→プリセットID→名前の一致(自由入力で登録した野菜用。保存データは書き換えない)の順で決め、別名はマスタ本体のキーに寄せる
 * @param {any} veg @returns {string|null} */
export function getVegKey(veg){
  if(!veg)return null;
  let key=veg.vegKey||null;
  if(!key&&veg.id&&PRESET_VEGS.some(p=>p.id===veg.id))key=veg.id;
  if(!key&&veg.name){
    const n=baseVegName(veg.name);
    const hit=PRESET_VEGS.find(p=>baseVegName(p.name)===n);
    if(hit)key=hit.id;
  }
  return key?(VEG_KEY_ALIASES[key]||key):null;
}


/** @type {Array<{emoji:string,iconFile:string|null,isCustom?:boolean}>} */
export const ALL_ICONS=PRESET_VEGS.map(p=>({emoji:p.emoji,iconFile:p.iconFile||null})).concat([{emoji:'🌱',iconFile:null},{emoji:'🍀',iconFile:null},{emoji:'🌾',iconFile:null},{emoji:'🥜',iconFile:null},{emoji:'🍄',iconFile:null},{emoji:'🌰',iconFile:null}]);

export const TOMATO_SAMPLE={
  id:'tomato',name:'トマト',emoji:'🍅',family:'ナス科',variety:'',growMethod:'seedling',
  regionalSchedule:{
    cool:{soil_prep:{before:{month:4,part:'early'}},planting:{from:{month:5,part:'mid'},to:{month:6,part:'early'}},harvest:{from:{month:7,part:'late'},to:{month:9,part:'late'}}},
    middle:{soil_prep:{before:{month:3,part:'mid'}},planting:{from:{month:4,part:'mid'},to:{month:5,part:'early'}},harvest:{from:{month:6,part:'late'},to:{month:9,part:'mid'}}},
    warm:{soil_prep:{before:{month:3,part:'early'}},planting:{from:{month:4,part:'early'},to:{month:4,part:'mid'}},harvest:{from:{month:6,part:'mid'},to:{month:9,part:'early'}}},
    constraints:[
      {applies_to:'planting',type:'min_soil_temp',value:15,note:'地温15℃以上を確認してから定植する'},
      {applies_to:'harvest',type:'max_air_temp',value:35,note:'35℃を超えると着果不良になりやすい'},
    ],
  },
  phases:[
    {id:'p0',majorStatus:'ready',name:'準備期',period:'〜14日',tasks:[
      {id:'t1',name:'土づくり・堆肥投入',desc:'植付け2週間前',day:0,memo:'完熟堆肥を20L/㎡程度投入し深く耕す',url:''},
      {id:'t2',name:'支柱の準備',desc:'長さ1.5m以上推奨',day:7,memo:'210cm以上の支柱が理想',url:''},
      {id:'t3',name:'苗の購入・選定',desc:'本葉4〜5枚が目安',day:12,memo:'根張りが良く茎が太いものを選ぶ',url:''},
    ]},
    {id:'p1',majorStatus:'growing',name:'定植・活着期',period:'15〜30日',tasks:[
      {id:'t4',name:'定植（植付け）',desc:'株間50cm確保',day:14,memo:'深植えにせず根鉢を崩さないよう注意',url:'',milestone:'planting'},
      {id:'t5',name:'仮支柱立て',desc:'風で倒れないよう',day:15,memo:'主茎を8の字結びで固定',url:''},
      {id:'t6',name:'活着確認・水やり',desc:'土が乾いたら充分に',day:21,memo:'新葉が展開していれば活着成功',url:'',milestone:'germination'},
    ]},
    {id:'p2',majorStatus:'growing',name:'生育・誘引期',period:'31〜70日',tasks:[
      {id:'t7',name:'わき芽かき',desc:'週1回、第1花房下まで',day:28,memo:'第1花房より下のわき芽は全て除去',url:''},
      {id:'t8',name:'誘引（茎を支柱へ）',desc:'伸びたら都度固定',day:35,memo:'8の字結びで余裕を持たせて固定',url:''},
      {id:'t9',name:'追肥（1回目）',desc:'定植2週間後から開始',day:42,memo:'化成肥料を株元から15cm離して施す',url:''},
      {id:'t10',name:'受粉補助',desc:'花を軽く揺らす',day:50,memo:'午前中に花房を軽く叩いて振動を与える',url:''},
    ]},
    {id:'p3',majorStatus:'harvesting',name:'着果・収穫期',period:'71〜100日',tasks:[
      {id:'t11',name:'着色確認',desc:'赤くなったら収穫サイン',day:70,memo:'全体の8割が赤くなったら収穫適期',url:''},
      {id:'t12',name:'収穫',desc:'ヘタ上でカット',day:75,memo:'ヘタの少し上をハサミでカット',url:'',milestone:'harvest_start'},
      {id:'t13',name:'収穫記録',desc:'個数・重量をメモ',day:75,memo:'',url:''},
    ]},
    {id:'p4',majorStatus:'done',name:'撤収',period:'101日〜',tasks:[
      {id:'t14',name:'株の撤去',desc:'根ごと引き抜く',day:100,memo:'病気の株は畑に残さず処分',url:''},
      {id:'t15',name:'支柱・マルチ片付け',desc:'洗浄して保管',day:101,memo:'',url:''},
      {id:'t16',name:'土づくり（次作準備）',desc:'堆肥・石灰を投入',day:105,memo:'次作まで2週間以上空ける',url:''},
    ]},
  ]
};
