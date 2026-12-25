// @ts-check
// ===== グローバル状態・定数 =====
// hatake_v26.htmlの巨大スクリプトから抽出したカーネル部分。
// ほぼ全セクションがここに依存するため、モジュール分割の中で最初に抽出する。

export const SUPABASE_URL='https://rkubnugczjlsxskomknm.supabase.co';
export const SUPABASE_ANON_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJrdWJudWdjempsc3hza29ta25tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5NjEzODgsImV4cCI6MjA5NzUzNzM4OH0.JaLpL82VNtoBMXXjJXIdv0k8ZJH2yOIeKGg4s8vU310';
// v25: 設定ファイルから読み込む値（APP_CONFIG が確定するまでデフォルト値で動作）
export const IS_DEV=new URLSearchParams(location.search).get('dev')==='1';
const _cfgLsKey=(window.APP_CONFIG&&window.APP_CONFIG.lsKey)||'hatake_v21';
export const LS_KEY=IS_DEV?_cfgLsKey+'_dev':_cfgLsKey;
const _cfgDbId=(window.APP_CONFIG&&window.APP_CONFIG.dbId)||'main';
export const DB_ID=IS_DEV?_cfgDbId+'_dev':_cfgDbId;
export const SUPABASE_TABLE=(window.APP_CONFIG&&window.APP_CONFIG.supabaseTable)||'app_data';
if(IS_DEV)document.addEventListener('DOMContentLoaded',()=>{
  const b=document.getElementById('dev-banner');
  b.style.display='block';
  const h=b.offsetHeight;
  /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll('.toolbar')).forEach(t=>{if(getComputedStyle(t).position==='sticky')t.style.top=h+'px';});
});
// 権限状態をまとめたオブジェクト。grep "permState" で権限に関する
// 読み書き箇所を一望できるようにする（バラバラなグローバル変数の代替）。
/** @type {{isAdmin: boolean, isSupervisor: boolean}} */
export const permState={
  isAdmin:false,
  isSupervisor:false, // youtuber_supervisor以上（supervisor + admin 両方）
};
// 栽培レシピ・カスタムアイコンのマスタデータ。vegMasterは保存データ内の
// キー名として互換性のため維持。customIconsは別ストレージキーで丸ごと
// 保存されるため外部キー名の制約はない。
/** @type {{vegMaster: Object<string, any>, customIcons: Object<string, string>}} */
export const masterData={vegMaster:{},customIcons:{}};
// 区画データ（segIdキーで管理）。保存キー名（segTasks/actionLogs/harvestLogs/
// segSummaryMemo/archivedSegs/segLinkGroups）はデータ互換のため変更しない。segsはcellsから
// buildSegs()で毎回再構築される派生データで永続化されない。
// linkGroups: 非隣接区画を「同じ野菜」として連携させた際のエイリアス→代表segIdのマップ。
// 値（代表segId）が他のマップ（tasks/harvestLogs/actionLogs/summaryMemo）の実データキーになる。
// harvestGroups: 「収穫のみ連携」のエイリアス→代表segId。記録は区画ごとに持ったまま、収穫だけまとめて表示する。
// linkMeta: 代表segId→直近の連携操作の控え(取り消し用)
/** @type {{segs: Object<string, any>, tasks: Object<string, any>, actionLogs: Object<string, any>, harvestLogs: Object<string, any>, summaryMemo: Object<string, any>, archived: Object<string, any>, harvestGroups: Object<string, string>, linkMeta: Object<string, any>, linkGroups: Object<string, string>}} */
export const segData={segs:{},tasks:{},actionLogs:{},harvestLogs:{},summaryMemo:{},archived:{},linkGroups:{},harvestGroups:{},linkMeta:{}};
// グリッドの物理構造。保存キー名（cells/COLS/ROWS/aisleRows/aisleCols）は
// データ互換のため変更しない。COLS/ROWSはcols/rowsに短縮する。
/** @type {{cells: Object<string, any>, cols: number, rows: number, aisleRows: number[], aisleCols: number[]}} */
export const gridState={cells:{},cols:8,rows:6,aisleRows:[],aisleCols:[]};
// グリッドのドラッグ範囲選択に関する一時状態。保存も他画面参照もされない。
/** @type {{dragging: boolean, row: number, startCol: number, endCol: number, pendingRow: number, pendingStart: number, pendingEnd: number, touchStartX: number, touchStartY: number}} */
export const dragState={
  dragging:false,row:-1,startCol:-1,endCol:-1,
  pendingRow:-1,pendingStart:-1,pendingEnd:-1,
  touchStartX:0,touchStartY:0,
};
// 農園設定。保存キー名（farmName/farmNameFont/farmIcon/farmLat/farmLng/farmRegion）は
// データ互換のため変更しない。プロパティ名はname/font/icon/lat/lng/regionに短縮する。
// lat/lngは天気表示用の畑の位置（未設定はnull）。住所が特定されないようroundCoordで丸めた値だけを持つ。
// regionは野菜を追加する際の地域の初期値（栽培レシピごとに上書き可）。
/** @type {{name: string, font: string, icon: string, lat: number|null, lng: number|null, region: string}} */
export const farmMeta={name:'',font:'Kaisei Opti',icon:'',lat:null,lng:null,region:''};

/** 緯度経度を小数2桁（約1km）に丸める。数値でなければnull @param {unknown} v @returns {number|null} */
export function roundCoord(v){return typeof v==='number'&&Number.isFinite(v)?Math.round(v*100)/100:null;}
// 画面遷移状態：今どの区画/タブ/レシピを表示しているか
// masterSortは栽培レシピ一覧の並び順(name/family/season)。端末内の一時的なUI状態のため保存対象にはしない。
/** @type {{seg: string|null, tab: string, masterVeg: string|null, masterTab: string, masterView: string, masterSort: string}} */
export const navState={seg:null,tab:'roadmap',masterVeg:null,masterTab:'roadmap',masterView:'list',masterSort:'name'};
// 「野菜を追加」ダイアログの一時入力状態。保存時にmasterData.vegMasterへ書き込まれる前の下書き。
/** @type {{emoji: string, iconFile: string|null, fromReg: boolean}} */
export const addVegState={emoji:'🌱',iconFile:null,fromReg:false};

// インラインonclick属性（例: onclick="navState.tab='log';..."）から直接参照されるため、
// モジュール化で自動グローバル化されなくなった分をここで明示的に橋渡しする。
window.navState=navState;

