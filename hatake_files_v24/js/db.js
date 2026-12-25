// @ts-check
// ===== DB保存・読込 =====
// v25シナリオ2: テーブルごとに保存・読込のクエリを切り替える
// app_data（個人版）: id カラムで識別  PATCH（本人のログイントークン。TSK-115）
// user_records（マーケットプレイス版）: user_id（=users.id）で識別  UPSERT
// マーケットプレイス版は channel_id で分離しない（1ユーザー1行）。
// 未ログイン（会員でない）間は marketAuth.userId が null のため保存・読込とも何もしない
import { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_TABLE, DB_ID, gridState, segData, masterData, farmMeta, roundCoord } from './state.js';
import { IS_OWNER_MODE, getOwnerSession } from './owner-session.js';
import { backfillArchivedTaskNames } from './helpers.js';

/** マーケットプレイス版のログイン状態。importした変数は再代入できないため
 * プロパティ経由で更新する（auth.js等から marketAuth.userId=... の形で更新）。
 * @type {{userId: string|null, accessToken: string|null}} */
export const marketAuth={userId:null,accessToken:null};

// ----- 個人版のクラウド保存状態 -----
// データ全体を丸ごと上書きする方式のため、次の2つを守る:
//  1. 読み込みに成功するまで(ready以外)は1件も送らない
//  2. 「読み込んだ時点の updated_at のまま」の時だけ更新する。0件更新なら保存失敗として止める
/** @typedef {'loading'|'ready'|'signed-out'|'denied'|'load-error'|'save-error'|'stale'} CloudStatus */
/** @type {{status: CloudStatus, updatedAt: string|null}} */
export const cloud={status:'loading',updatedAt:null};
/** @type {((s: CloudStatus) => void)|null} */
let _statusListener=null;
/** @param {(s: CloudStatus) => void} fn */
export function onCloudStatus(fn){_statusListener=fn;fn(cloud.status);}
/** @param {CloudStatus} status */
export function setCloudStatus(status){cloud.status=status;if(_statusListener)_statusListener(status);}

/** @type {string|null} 未送信の最新データ(JSON文字列) */
let _pending=null;
let _flushing=false;
let _flush=Promise.resolve(true);

/** @param {string} token @param {string} query */
function _appData(token,query){return{url:SUPABASE_URL+'/rest/v1/app_data?id=eq.'+DB_ID+query,headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+token}};}

/** @param {string} json @returns {Promise<'ok'|'retry'|'rejected'>} */
async function _patch(json){
  const s=await getOwnerSession();
  if(!s.token)return s.error?'retry':'rejected';
  try{
    const cond=cloud.updatedAt===null?'is.null':'eq.'+encodeURIComponent(cloud.updatedAt);
    const {url,headers}=_appData(s.token,'&updated_at='+cond+'&select=updated_at');
    const res=await fetch(url,{method:'PATCH',headers:{...headers,'Content-Type':'application/json','Prefer':'return=representation'},body:'{"data":'+json+',"updated_at":'+JSON.stringify(new Date().toISOString())+'}'});
    if(!res.ok){
      console.error('DB save failed',res.status,await res.text().catch(()=>''));
      return (res.status>=500||res.status===429||res.status===401)?'retry':'rejected';
    }
    const rows=await res.json();
    // RLSで拒否された場合や、別の端末が先に更新した場合はエラーにならず0件になる
    if(!rows.length){console.error('DB save rejected: 0 rows updated');return 'rejected';}
    cloud.updatedAt=rows[0].updated_at;
    return 'ok';
  }catch(e){console.error('DB save error',e);return 'retry';}
}

/** 保存は1件ずつ順番に送る（並行すると自分の保存同士でupdated_atが食い違う） @returns {Promise<boolean>} */
function _startFlush(){
  if(_flushing)return _flush;
  _flushing=true;
  _flush=(async()=>{
    try{
      while(_pending!==null){
        const json=_pending;_pending=null;
        const result=await _patch(json);
        if(result==='ok')continue;
        if(result==='retry'){if(_pending===null)_pending=json;setCloudStatus('save-error');return false;}
        _pending=null;setCloudStatus('stale');return false;
      }
      if(cloud.status==='save-error')setCloudStatus('ready');
      return cloud.status==='ready';
    }finally{_flushing=false;}
  })();
  return _flush;
}

export function retrySave(){return _startFlush();}
/** 送信待ちが全部保存できたらtrue。写真の削除など、取り消せない操作の前に確認する */
export async function waitForSave(){const ok=await _flush;return ok&&_pending===null&&cloud.status==='ready';}
/** 読み込んだ後に別の端末で更新されていればtrue。確認できない時はfalse */
export async function isCloudChanged(){
  if(cloud.status!=='ready'||!(await waitForSave()))return false;
  const known=cloud.updatedAt;
  const s=await getOwnerSession();
  if(!s.token)return false;
  try{
    const {url,headers}=_appData(s.token,'&select=updated_at');
    const res=await fetch(url,{headers});
    if(!res.ok)return false;
    const rows=await res.json();
    if(_flushing||cloud.updatedAt!==known)return false; // 確認中に自分が保存した
    return !rows.length||rows[0].updated_at!==known;
  }catch(e){return false;}
}

/** @param {any} data */
export async function saveToDB(data){
  if(IS_OWNER_MODE){
    if(cloud.status!=='ready'&&cloud.status!=='save-error')return;
    _pending=JSON.stringify(data); // 呼び出し時点の内容を同期的に確定させる
    await _startFlush();
    return;
  }
  try{
    // マーケットプレイス版：会員のみ user_records に UPSERT（user_id をキーに）
    // on_conflict=user_idを指定しないと、PostgRESTがどのUNIQUE制約で重複解決すべきか
    // 認識できず、2回目以降の保存がuser_idのUNIQUE制約違反(409)で失敗し続ける
    if(!marketAuth.userId||!marketAuth.accessToken)return;
    const res=await fetch(SUPABASE_URL+'/rest/v1/'+SUPABASE_TABLE+'?on_conflict=user_id',{
      method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+marketAuth.accessToken,'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'},
      body:JSON.stringify({user_id:marketAuth.userId,data,updated_at:new Date().toISOString()})
    });
    // fetchはHTTPエラー（401/403/400等）でも例外を投げないため、
    // res.okを見ないと保存失敗が握りつぶされて気づけない
    if(!res.ok){
      const body=await res.text().catch(()=>'');
      console.error('DB save failed',res.status,body);
    }
  }catch(e){console.error('DB save error',e);}
}
/** @returns {Promise<boolean>} */
export async function loadFromDB(){
  try{
    let rows;
    if(IS_OWNER_MODE){
      setCloudStatus('loading');
      const s=await getOwnerSession();
      if(!s.token){setCloudStatus(s.error?'load-error':'signed-out');return false;}
      const {url,headers}=_appData(s.token,'&select=data,updated_at');
      const res=await fetch(url,{headers});
      if(!res.ok)throw new Error('load failed: '+res.status);
      rows=await res.json();
      // 権限の無いアカウントはエラーではなく0件になる
      if(!rows.length){setCloudStatus('denied');return false;}
      cloud.updatedAt=rows[0].updated_at;
    }else{
      // マーケットプレイス版：会員のみ user_id で取得
      if(!marketAuth.userId||!marketAuth.accessToken)return false;
      const res=await fetch(SUPABASE_URL+'/rest/v1/'+SUPABASE_TABLE+'?user_id=eq.'+marketAuth.userId+'&select=data',{
        headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+marketAuth.accessToken}
      });
      rows=await res.json();
    }
    const d=rows[0]?.data;
    if(d){
      // 区画が0件でも、農園名・アイコン・天気位置は保存されていれば必ず復元する
      // （cellsの有無で復元判定すると、区画未登録の会員がアプリを再起動した際に
      // 　保存済みの天気位置設定だけが消えてしまうため、cellsの判定とは切り離す）
      farmMeta.name=d.farmName||'';farmMeta.font=d.farmNameFont||'Kaisei Opti';farmMeta.icon=d.farmIcon||'';farmMeta.lat=roundCoord(d.farmLat);farmMeta.lng=roundCoord(d.farmLng);farmMeta.region=d.farmRegion||'';
    }
    // 個人版は区画が0件でもクラウドの内容を正とする（端末に残った古いデータを送り返さない）
    const hasData=!!(d&&d.cells&&(IS_OWNER_MODE||Object.keys(d.cells).length>0));
    if(hasData){
      gridState.cells=d.cells;gridState.cols=d.COLS||8;gridState.rows=d.ROWS||6;
      segData.tasks=d.segTasks||{};segData.actionLogs=d.actionLogs||{};segData.harvestLogs=d.harvestLogs||{};
      segData.summaryMemo=d.segSummaryMemo||{};masterData.vegMaster=d.vegMaster||{};
      segData.archived=d.archivedSegs||{};segData.linkGroups=d.segLinkGroups||{};segData.harvestGroups=d.segHarvestGroups||{};segData.linkMeta=d.segLinkMeta||{};gridState.aisleRows=d.aisleRows||[];gridState.aisleCols=d.aisleCols||[];
      backfillArchivedTaskNames();
    }
    if(IS_OWNER_MODE)setCloudStatus('ready');
    return hasData;
  }catch(e){
    console.error('DB load error',e);
    if(IS_OWNER_MODE)setCloudStatus('load-error');
  }
  return false;
}
