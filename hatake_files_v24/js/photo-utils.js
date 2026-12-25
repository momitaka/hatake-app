// @ts-check
// ===== TSK-58: 収穫ログ写真の圧縮・Supabase Storageアップロード/削除 =====
// 個人版は本人の、マーケット版はログインユーザーのアクセストークンで
// Supabase Storage REST APIを直接叩く（db.jsのfetch方式に合わせ、supabase-jsクライアントは使わない）。
import { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_TABLE, DB_ID, segData } from './state.js';
import { marketAuth, waitForSave } from './db.js';
import { IS_OWNER_MODE, getOwnerSession } from './owner-session.js';

const BUCKET='harvest-photos';
const MAX_DIM=1280;
const JPEG_QUALITY=0.7;

/** @returns {Promise<string>} このリクエストで使うBearerトークン */
async function _authToken(){return IS_OWNER_MODE?((await getOwnerSession()).token||''):(marketAuth.accessToken||SUPABASE_ANON_KEY)}
/** @returns {string|null} バケット内の自分のスコープ（パス先頭2階層）。マーケット版で未ログインならnull */
function _scopePrefix(){
  if(SUPABASE_TABLE==='app_data')return `app_data/${DB_ID}`;
  if(!marketAuth.userId)return null;
  return `user_records/${marketAuth.userId}`;
}

/** 工程表・収穫記録のどこかが今も参照している写真のパス。連携を解除した区画は同じファイルを共有するため、
 * 参照が残る写真は消さない（消すと残った側の写真が欠ける・TSK-142の子タスク）
 * @returns {Set<string>} */
export function referencedPhotoPaths(){
  const used=/** @type {Set<string>} */(new Set());
  Object.values(segData.tasks).forEach(tasks=>Object.values(tasks||{}).forEach(/** @param {any} t */t=>(t.photos||[]).forEach(/** @param {string} p */p=>{if(p)used.add(p);})));
  Object.values(segData.harvestLogs).forEach(logs=>(logs||[]).forEach(/** @param {any} h */h=>{if(h.photoPath)used.add(h.photoPath);}));
  return used;
}

/** @param {File} file @returns {Promise<Blob>} 長辺1280px程度・JPEG品質70%程度に圧縮する */
export function compressImage(file){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    const url=URL.createObjectURL(file);
    img.onload=()=>{
      URL.revokeObjectURL(url);
      let width=img.naturalWidth,height=img.naturalHeight;
      if(width>MAX_DIM||height>MAX_DIM){
        if(width>=height){height=Math.round(height*MAX_DIM/width);width=MAX_DIM;}
        else{width=Math.round(width*MAX_DIM/height);height=MAX_DIM;}
      }
      const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext('2d');
      if(!ctx){reject(new Error('canvas context取得失敗'));return;}
      ctx.drawImage(img,0,0,width,height);
      canvas.toBlob(blob=>{blob?resolve(blob):reject(new Error('画像の圧縮に失敗しました'))},'image/jpeg',JPEG_QUALITY);
    };
    img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('画像の読み込みに失敗しました'));};
    img.src=url;
  });
}

/** @param {string} segKey 代表segId @param {string} harvestId @param {File} file 圧縮してアップロードし、保存先パスを返す（失敗時はnull） @returns {Promise<string|null>} */
export async function uploadHarvestPhoto(segKey,harvestId,file){
  const scope=_scopePrefix();if(!scope)return null;
  try{
    const blob=await compressImage(file);
    const path=`${scope}/${segKey}/${harvestId}_${Date.now()}.jpg`;
    const res=await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`,{
      method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+await _authToken(),'Content-Type':'image/jpeg','x-upsert':'true'},
      body:blob
    });
    if(!res.ok){console.error('harvest photo upload failed',res.status,await res.text().catch(()=>''));return null;}
    return path;
  }catch(e){console.error('harvest photo upload error',e);return null;}
}

/** @param {string} segKey 代表segId @param {string} taskId 工程表タスクのid @param {1|2} slot 1枚目/2枚目を区別する枠番号 @param {File} file 圧縮してアップロードし、保存先パスを返す（失敗時はnull） @returns {Promise<string|null>} */
export async function uploadTaskPhoto(segKey,taskId,slot,file){
  const scope=_scopePrefix();if(!scope)return null;
  try{
    const blob=await compressImage(file);
    const path=`${scope}/${segKey}/${taskId}_${slot}_${Date.now()}.jpg`;
    const res=await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`,{
      method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+await _authToken(),'Content-Type':'image/jpeg','x-upsert':'true'},
      body:blob
    });
    if(!res.ok){console.error('task photo upload failed',res.status,await res.text().catch(()=>''));return null;}
    return path;
  }catch(e){console.error('task photo upload error',e);return null;}
}

/** @param {string} path @returns {Promise<string|null>} 表示用の期限付き署名URL（1時間有効） */
export async function getHarvestPhotoUrl(path){
  if(!path)return null;
  try{
    const res=await fetch(`${SUPABASE_URL}/storage/v1/object/sign/${BUCKET}/${path}`,{
      method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+await _authToken(),'Content-Type':'application/json'},
      body:JSON.stringify({expiresIn:3600})
    });
    if(!res.ok)return null;
    const json=await res.json();
    return json.signedURL?`${SUPABASE_URL}/storage/v1${json.signedURL}`:null;
  }catch(e){console.error('harvest photo sign url error',e);return null;}
}

/** @param {string} path 写真を1枚削除する（存在しなくてもエラーにしない） */
export async function deleteHarvestPhoto(path){
  if(!path)return;
  // データ側の参照が残ったまま写真だけ消えないよう、保存できていない時は消さない
  if(IS_OWNER_MODE&&!(await waitForSave()))return;
  if(referencedPhotoPaths().has(path))return;
  try{
    await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`,{
      method:'DELETE',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+await _authToken()}
    });
  }catch(e){console.error('harvest photo delete error',e);}
}

/** @param {string} segKey 代表segId配下の写真を一括削除する。区画の登録削除（連携なし）時のクリーンアップ用 */
export async function deleteHarvestPhotosForSeg(segKey){
  const scope=_scopePrefix();if(!scope)return;
  if(IS_OWNER_MODE&&!(await waitForSave()))return;
  try{
    const listRes=await fetch(`${SUPABASE_URL}/storage/v1/object/list/${BUCKET}`,{
      method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+await _authToken(),'Content-Type':'application/json'},
      body:JSON.stringify({prefix:`${scope}/${segKey}/`})
    });
    if(!listRes.ok)return;
    const files=await listRes.json();
    const used=referencedPhotoPaths();
    const paths=(files||[]).map(/** @param {{name:string}} f */f=>`${scope}/${segKey}/${f.name}`).filter(/** @param {string} p */p=>!used.has(p));
    if(!paths.length)return;
    await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}`,{
      method:'DELETE',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+await _authToken(),'Content-Type':'application/json'},
      body:JSON.stringify({prefixes:paths})
    });
  }catch(e){console.error('harvest photo bulk delete error',e);}
}
