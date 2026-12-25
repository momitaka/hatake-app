// @ts-check
// ===== 区画データ構造・作物ヘルパー =====
import { gridState, segData, masterData } from './state.js';
import { K, daysBetween, todayISO, addDaysISO, junLabel } from './date-utils.js';
import { FAMILIES, MAJOR_STATUS, PHASE_COLORS, stripPhaseSuffix, recipeTaskNames } from './helpers.js';
import { dispToISO } from './dialogs.js';
import { saveLS } from './storage.js';

export function buildSegs(){segData.segs={};for(let r=0;r<gridState.rows;r++)for(let c=0;c<gridState.cols;c++){const k=K(r,c),cell=gridState.cells[k];if(!cell)continue;const sid=cell.segId;if(!segData.segs[sid])segData.segs[sid]={id:sid,row:r,cols:[],crop:cell.crop||null,plantDate:cell.plantDate||null};else if(!segData.segs[sid].plantDate&&cell.plantDate)segData.segs[sid].plantDate=cell.plantDate;segData.segs[sid].cols.push(c);}}
/** @param {string} id @returns {any} */
export function getVeg(id){return masterData.vegMaster[id]||null}
export function vegFamily(id){const v=getVeg(id);return v?v.family:null}
export function famStyle(fam){if(fam==null)return null;return FAMILIES[fam]||FAMILIES['その他'];}
// 連作障害の警告対象科。「その他」はここに含めない＝連作しても警告しない
// （病害虫が出にくい科という前提。品種追加時に科を増やす場合はここも見直す）。
// 経過期間による足切りはなく、何年前の記録でも同じ科なら常に警告する。
export const ROTATION_FAMILIES=new Set(['ナス科','ウリ科','マメ科','アブラナ科','ヒガンバナ科','セリ科','キク科','シソ科','アオイ科']);
export function checkRotation(row,cols){
  return Object.values(segData.archived)
    .filter(a=>ROTATION_FAMILIES.has(a.family)&&a.row===row&&cols.some(c=>a.cols.includes(c)))
    .sort((a,b)=>b.completedDate.localeCompare(a.completedDate));
}
/** @param {number} row @param {number} col @param {number} [limit] 単一マスで過去に栽培した作物を完了日の新しい順に返す（科を問わず。連作障害対策の履歴表示用） @returns {any[]} */
export function getColHistory(row,col,limit=3){
  return Object.values(segData.archived)
    .filter(a=>a.row===row&&a.cols.includes(col))
    .sort((a,b)=>b.completedDate.localeCompare(a.completedDate))
    .slice(0,limit);
}
/**
 * 複数マス選択時、マスごとに履歴が異なりうるため、履歴の並び（segId列）が同じ連続列だけをまとめてグループ化する。
 * 履歴が無いマスはグループを作らず読み飛ばす（グループの境界にもなる＝隣接していても履歴が途切れれば別グループ）。
 * @param {number} row @param {number[]} cols @param {number} [limit]
 * @returns {Array<{colStart:number,colEnd:number,history:any[]}>}
 */
export function getPlotHistoryGroups(row,cols,limit=3){
  const groups=/** @type {Array<{key:string,colStart:number,colEnd:number,history:any[]}>} */([]);
  cols.forEach(c=>{
    const history=getColHistory(row,c,limit);
    if(!history.length)return;
    const key=history.map(h=>h.segId).join(',');
    const last=groups[groups.length-1];
    if(last&&last.key===key&&last.colEnd===c-1)last.colEnd=c;
    else groups.push({key,colStart:c,colEnd:c,history});
  });
  return groups.map(({colStart,colEnd,history})=>({colStart,colEnd,history}));
}
export function segIsRegistered(sid){return !!(segData.segs[sid]&&segData.segs[sid].crop)}
// ===== 区画連携（非隣接区画を「同じ野菜」として管理） =====
// segData.linkGroupsはエイリアスsid→代表sidのマップ。tasks/harvestLogs/actionLogs/
// summaryMemoの実データは常に代表sidのキーに集約する。代表sid自身はlinkGroupsのキーにならない。
/** @param {string} sid @returns {string} 実データが格納されているキー（代表sid。未連携ならsid自身）*/
export function recordKey(sid){return (segData.linkGroups&&segData.linkGroups[sid])||sid}
// 連携は2種類。1つのグループは1種類だけ。
//  same    = 同一連携(linkGroups): 工程・写真・メモ・収穫を1つの記録にまとめる
//  harvest = 収穫のみ連携(harvestGroups): 記録は区画ごとに持ったまま、収穫だけまとめて表示する
function membersOf(map,sid){
  const rep=(map&&map[sid])||sid;
  return Array.from(new Set([rep,...Object.keys(map||{}).filter(k=>map[k]===rep)]));
}
/** @param {string} sid @returns {'same'|'harvest'|null} */
export function linkKind(sid){
  if(membersOf(segData.linkGroups,sid).length>1)return 'same';
  if(membersOf(segData.harvestGroups,sid).length>1)return 'harvest';
  return null;
}
/** @param {string} sid @returns {string[]} 連携しているsid全て（未連携ならsid自身のみ） */
export function getLinkedSids(sid){return membersOf(linkKind(sid)==='harvest'?segData.harvestGroups:segData.linkGroups,sid)}
/** @param {string} sid @returns {string} 収穫を1回だけ数えるためのキー（作の代表sid） */
export function cropKey(sid){return (segData.harvestGroups&&segData.harvestGroups[sid])||recordKey(sid)}
function cloneVal(v){return v!=null?JSON.parse(JSON.stringify(v)):v}
/** @param {string|{date:string,memo?:string}} raw 実施日1件を{date,memo}形式に正規化する（旧データはdateのみの文字列で保存されているため、そちらにも対応） @returns {{date:string,memo:string}} */
function normDoneDate(raw){return typeof raw==='string'?{date:raw,memo:''}:{date:(raw&&raw.date)||'',memo:(raw&&raw.memo)||''}}
const MEMO_SEP='\n---\n';
/** 連携で2つの記録をまとめる時のメモの統合。どちらの内容も残し、同じ内容は重ねない @param {string} [a] @param {string} [b] @returns {string} */
function mergeMemo(a,b){
  const x=a||'',y=b||'';
  if(!x||!y)return x||y;
  const have=x.split(MEMO_SEP);
  return [x,...y.split(MEMO_SEP).filter(part=>!have.includes(part))].join(MEMO_SEP);
}
/** 収穫記録をまとめる。解除で複製された同じ記録(id・日付・量が同じ)は1件にする。写真が別々の時は両方残す @param {any[]} a @param {any[]} b */
function mergeHarvestLogs(a,b){
  const out=a.map(h=>({...h}));
  const sameRecord=(/** @type {any} */p,/** @type {any} */q)=>p.date===q.date&&p.amount===q.amount&&p.unit===q.unit&&JSON.stringify(p.sizes||[])===JSON.stringify(q.sizes||[]);
  b.forEach(h=>{
    const dup=out.find(x=>x.id===h.id);
    if(!dup){out.push(h);return;}
    if(sameRecord(dup,h)&&(!dup.photoPath||!h.photoPath||dup.photoPath===h.photoPath)){
      const memo=mergeMemo(dup.memo,h.memo);if(memo)dup.memo=memo;
      if(h.photoPath)dup.photoPath=h.photoPath;
      return;
    }
    out.push({...h,id:`${h.id}_${out.length}`}); // 削除・編集がもう一方に及ばないようidを分ける
  });
  return out.sort((p,q)=>p.date.localeCompare(q.date));
}
function mergeTaskMaps(a,b){
  const out=Object.assign({},a);
  Object.keys(b||{}).forEach(tid=>{
    if(!out[tid]){out[tid]=b[tid];return;}
    const x=out[tid],y=b[tid];
    if(!taskHasContent(y))return;
    if(!taskHasContent(x)){out[tid]=y;return;}
    const byDate=/** @type {Object<string,{date:string,memo:string}>} */({});
    [...(x.doneDates||[]).map(normDoneDate),...(y.doneDates||[]).map(normDoneDate)].forEach(d=>{if(!byDate[d.date])byDate[d.date]={...d};else byDate[d.date].memo=mergeMemo(byDate[d.date].memo,d.memo);});
    const doneDates=Object.values(byDate).sort((p,q)=>p.date.localeCompare(q.date));
    const photos=Array.from(new Set([...(x.photos||[]),...(y.photos||[])].filter(Boolean))).slice(0,2);
    out[tid]={done:!!(x.done||y.done),skip:!!(x.skip&&y.skip),doneDates,photos};
  });
  return out;
}
/** 連携する前に了承してもらう制約（TSK-145） */
export const LINK_CONSENT={
  same:'同一連携\n\n・どちらの区画で記録しても、同じ記録になります。予定日も共通です\n・連携は解除できません。片方の区画だけを終了することはできます\n・まとめた記録は、区画ごとに分け直せません\n・取り消せるのは、記録があるのが片方だけで、連携した後に何も記録していない間です\n・過去の記録は、すべての区画を終了してから1件になります',
  harvest:'収穫のみ連携\n\n・収穫はまとめて数えます。工程・写真・メモは区画ごとです\n・連携は解除できません。片方の区画だけを終了することはできます\n・連携した後の収穫は、区画ごとに分けられません\n・取り消せるのは、連携した後に収穫を記録していない間です\n・過去の記録は、すべての区画を終了してから1件になります',
};
const taskHasContent=(/** @type {any} */t)=>!!(t&&(t.done||t.skip||(t.doneDates&&t.doneDates.length)||(t.photos&&t.photos.some(Boolean))));
/** 区画の記録の中身だけを文字列にする（連携の取り消し可否の判定用。空の入れ物は無視する） @param {string} key */
function recordDigest(key){
  const tasks=segData.tasks[key]||{};
  const t=Object.keys(tasks).filter(id=>taskHasContent(tasks[id])).sort().map(id=>[id,tasks[id]]);
  const h=segData.harvestLogs[key]||[],a=segData.actionLogs[key]||[],m=(segData.summaryMemo[key]||'').trim();
  return t.length||h.length||a.length||m?JSON.stringify([t,h,a,m]):'';
}
/** 連携できない理由を返す。できる場合はnull @param {'same'|'harvest'} kind @param {string[]} sids @returns {string|null} */
export function linkBlockReason(kind,sids){
  const crops=new Set(sids.map(s=>segData.segs[s]&&segData.segs[s].crop).filter(Boolean));
  if(crops.size>1)return '同じ栽培レシピの栽培区画だけを連携できます。';
  if(sids.some(s=>{const k=linkKind(s);return k&&k!==kind;}))return '別の種類の連携をしている栽培区画は選べません。';
  if(kind==='same'){
    const photos=/** @type {Object<string,Set<string>>} */({});
    Array.from(new Set(sids.map(recordKey))).forEach(k=>Object.entries(segData.tasks[k]||{}).forEach(([tid,t])=>{
      (t.photos||[]).filter(Boolean).forEach(/** @param {string} p */p=>{(photos[tid]||(photos[tid]=new Set())).add(p);});
    }));
    if(Object.values(photos).some(set=>set.size>2))return 'この工程の写真が合計3枚以上あります。2枚に減らすか、収穫のみ連携にしてください。';
  }
  return null;
}
function harvestIdsOf(/** @type {string[]} */keys){return keys.flatMap(k=>(segData.harvestLogs[k]||[]).map(h=>h.id));}
/** repSidを代表として、otherSids（既に連携済みのグループごと）を統合する */
export function linkSegs(repSid,otherSids){
  if(!segData.linkGroups)segData.linkGroups={};
  // 代表でない区画の画面や登録ダイアログから呼ばれても、記録はグループの代表にまとめる
  // (そうしないと足した区画の記録が共有されず、後の解除で上書きされて消える)
  const rep=recordKey(repSid);
  const keys=Array.from(new Set([rep,...otherSids.map(recordKey)]));
  if(keys.length<2)return;
  // 記録がある区画が多くて1つなら、何も記録していない間は取り消せる
  const owners=keys.filter(recordDigest);
  const oldMembers=keys.map(k=>membersOf(segData.linkGroups,k));
  otherSids.forEach(rawSid=>{
    const otherKey=recordKey(rawSid);
    if(otherKey===rep)return;
    segData.tasks[rep]=mergeTaskMaps(segData.tasks[rep],segData.tasks[otherKey]);
    segData.harvestLogs[rep]=mergeHarvestLogs(segData.harvestLogs[rep]||[],segData.harvestLogs[otherKey]||[]);
    const actions=[...(segData.actionLogs[rep]||[]),...(segData.actionLogs[otherKey]||[])];
    segData.actionLogs[rep]=Array.from(new Map(actions.map(l=>[JSON.stringify(l),l])).values());
    segData.summaryMemo[rep]=mergeMemo(segData.summaryMemo[rep],segData.summaryMemo[otherKey]);
    delete segData.tasks[otherKey];delete segData.harvestLogs[otherKey];delete segData.actionLogs[otherKey];delete segData.summaryMemo[otherKey];
    Object.keys(segData.linkGroups).forEach(k=>{if(segData.linkGroups[k]===otherKey)segData.linkGroups[k]=rep;});
    segData.linkGroups[otherKey]=rep;
  });
  if(!segData.linkMeta)segData.linkMeta={};
  keys.forEach(k=>{delete segData.linkMeta[k];});
  if(owners.length<=1)segData.linkMeta[rep]={kind:'same',groups:oldMembers,owner:owners[0]||null,digest:recordDigest(rep)};
  saveLS();
}
/** 収穫のみ連携。記録は動かさない @param {string} repSid @param {string[]} otherSids */
export function linkHarvest(repSid,otherSids){
  if(!segData.harvestGroups)segData.harvestGroups={};
  const map=segData.harvestGroups;
  const rep=map[repSid]||repSid;
  const keys=Array.from(new Set([rep,...otherSids.map(s=>map[s]||s)]));
  if(keys.length<2)return;
  const oldMembers=keys.map(k=>membersOf(map,k));
  keys.slice(1).forEach(k=>{
    Object.keys(map).forEach(a=>{if(map[a]===k)map[a]=rep;});
    map[k]=rep;
  });
  if(!segData.linkMeta)segData.linkMeta={};
  keys.forEach(k=>{delete segData.linkMeta[k];});
  segData.linkMeta[rep]={kind:'harvest',groups:oldMembers,harvestIds:harvestIdsOf(membersOf(map,rep))};
  saveLS();
}
/** @param {string} sid @returns {boolean} 直近の連携を取り消せるか */
export function canUndoLink(sid){
  const kind=linkKind(sid);if(!kind)return false;
  const members=getLinkedSids(sid),rep=members[0];
  const meta=segData.linkMeta&&segData.linkMeta[rep];
  if(!meta||meta.kind!==kind)return false;
  if(members.some(s=>!segData.segs[s]))return false; // 終了した区画がある
  if(kind==='harvest')return harvestIdsOf(members).every(id=>meta.harvestIds.includes(id));
  return recordDigest(rep)===meta.digest;
}
/** 直近の連携を取り消して、連携前のまとまりに戻す @param {string} sid */
export function undoLink(sid){
  if(!canUndoLink(sid))return;
  const kind=linkKind(sid),rep=getLinkedSids(sid)[0];
  const meta=segData.linkMeta[rep];
  const map=kind==='harvest'?segData.harvestGroups:segData.linkGroups;
  getLinkedSids(sid).forEach(s=>{delete map[s];});
  meta.groups.forEach(/** @param {string[]} g */g=>{g.slice(1).forEach(s=>{map[s]=g[0];});});
  if(kind==='same'&&meta.owner&&meta.owner!==rep){
    const to=meta.owner;
    [segData.tasks,segData.harvestLogs,segData.actionLogs,segData.summaryMemo].forEach(store=>{
      const v=store[rep];
      if(v&&Object.keys(v).length)store[to]=v; // 空の入れ物は作らない
      delete store[rep];
    });
  }
  delete segData.linkMeta[rep];
  saveLS();
}
/** 区画の登録を完全に削除する前に呼ぶ。sid自身のデータは複製せず、残りのグループの代表を立て直すだけ行う */
export function detachSegFromGroup(sid){
  if(!segData.linkGroups)segData.linkGroups={};
  const kind=linkKind(sid);if(!kind)return;
  const map=kind==='harvest'?segData.harvestGroups:segData.linkGroups;
  const members=getLinkedSids(sid);
  if(segData.linkMeta)delete segData.linkMeta[members[0]];
  const rest=members.filter(s=>s!==sid),newRep=map[sid]||rest[0];
  // 収穫は共有の記録なので、削除する区画の分は残る区画へ移す
  if(kind==='harvest')segData.harvestLogs[newRep]=mergeHarvestLogs(segData.harvestLogs[newRep]||[],segData.harvestLogs[sid]||[]);
  else if(!map[sid]){
    segData.tasks[newRep]=segData.tasks[sid];
    segData.harvestLogs[newRep]=segData.harvestLogs[sid];
    segData.actionLogs[newRep]=segData.actionLogs[sid];
    segData.summaryMemo[newRep]=segData.summaryMemo[sid];
  }
  members.forEach(s=>{delete map[s];});
  rest.forEach(s=>{if(s!==newRep)map[s]=newRep;});
}
export function getTaskState(sid,tid){const k=recordKey(sid);const raw=Object.assign({done:false,skip:false,doneDates:[],photos:[]},(segData.tasks[k]||{})[tid]||{});return Object.assign(raw,{doneDates:(raw.doneDates||[]).map(normDoneDate),photos:raw.photos||[]})}
export function setTaskState(sid,tid,patch){const k=recordKey(sid);if(!segData.tasks[k])segData.tasks[k]={};segData.tasks[k][tid]=Object.assign(getTaskState(sid,tid),patch);saveLS()}
/** 収穫のみ連携の全区画の収穫を、重ねずに並べる。refsは実体の場所（編集・削除用） @param {string} sid @returns {Array<{view:any,refs:Array<{key:string,entry:any}>}>} */
function harvestEntries(sid){
  if(linkKind(sid)!=='harvest'){const key=recordKey(sid);return (segData.harvestLogs[key]||[]).map(entry=>({view:entry,refs:[{key,entry}]}));}
  const out=/** @type {Array<{view:any,refs:Array<{key:string,entry:any}>}>} */([]);
  getLinkedSids(sid).forEach(key=>(segData.harvestLogs[key]||[]).forEach(entry=>{
    const same=out.filter(o=>o.refs[0].entry.id===entry.id);
    const dup=same.find(o=>mergeHarvestLogs([o.view],[entry]).length===1);
    if(dup){dup.view=mergeHarvestLogs([dup.view],[entry])[0];dup.refs.push({key,entry});return;}
    // idが同じでも中身が違う記録は両方出し、片方の操作がもう片方に及ばないようにする
    out.push({view:same.length?{...entry,id:`${entry.id}@${key}`}:entry,refs:[{key,entry}]});
  }));
  return out.sort((p,q)=>p.view.date.localeCompare(q.view.date));
}
export function getHarvestLogs(sid){return harvestEntries(sid).map(o=>o.view)}
export function addHarvestLog(sid,entry){const k=recordKey(sid);if(!segData.harvestLogs[k])segData.harvestLogs[k]=[];segData.harvestLogs[k].push(entry);segData.harvestLogs[k].sort((a,b)=>a.date.localeCompare(b.date));saveLS()}
/** @param {string} sid @param {string} id @returns {any} 削除した収穫記録（Storage上の写真クリーンアップに使うためphotoPathを呼び出し元に返す）。無ければundefined */
export function removeHarvestLog(sid,id){
  const found=harvestEntries(sid).find(o=>o.view.id===id);if(!found)return undefined;
  found.refs.forEach(({key,entry})=>{segData.harvestLogs[key]=segData.harvestLogs[key].filter(x=>x!==entry);});
  saveLS();return found.view;
}
function updateHarvestLog(sid,id,change){const found=harvestEntries(sid).find(o=>o.view.id===id);if(!found)return;found.refs.forEach(r=>change(r.entry));saveLS()}
/** @param {string} sid @param {string} id @param {string|null} photoPath 収穫記録に紐づく写真のStorageパスを更新する（nullで削除） */
export function setHarvestLogPhoto(sid,id,photoPath){updateHarvestLog(sid,id,entry=>{if(photoPath)entry.photoPath=photoPath;else delete entry.photoPath;})}
/** @param {string} sid @param {string} id @param {string} memo 収穫記録にメモを設定する（空文字なら削除） */
export function setHarvestLogMemo(sid,id,memo){updateHarvestLog(sid,id,entry=>{if(memo)entry.memo=memo;else delete entry.memo;})}
export function getActionLogs(sid){return segData.actionLogs[recordKey(sid)]||[]}
/** 過去データ1件分（作）。連携していた区画はまとめて1件にする。まだ栽培中の区画がある作はnull
 * @param {string} segId @returns {any} membersは区画ごとの完了記録（完了日の古い順） */
export function getArchiveEntry(segId){
  const sids=getLinkedSids(segId);
  if(sids.some(s=>Object.values(gridState.cells).some(c=>c&&c.segId===s)))return null;
  const members=sids.map(s=>segData.archived[s]).filter(Boolean).sort((a,b)=>a.completedDate.localeCompare(b.completedDate));
  if(!members.length)return null;
  if(members.length===1&&sids.length===1)return {...members[0],members};
  const first=(/** @type {string} */key)=>members.map(a=>a[key]).filter(Boolean).sort()[0]||null;
  const last=members[members.length-1];
  return {...last,members,
    plantDate:first('plantDate'),sowingDate:first('sowingDate'),germinationDate:first('germinationDate'),plantingDate:first('plantingDate'),harvestStartDate:first('harvestStartDate'),
    lastLogDate:members.map(a=>a.lastLogDate).filter(Boolean).sort().pop()||null,
    harvestTotal:harvestTotalStr(last.segId)||null};
}
/** @returns {any[]} 過去データの一覧（作ごとに1件） */
export function getArchiveEntries(){
  const seen=new Set();
  return Object.values(segData.archived).map(a=>{const key=cropKey(a.segId);if(seen.has(key))return null;seen.add(key);return getArchiveEntry(a.segId);}).filter(Boolean);
}
export function getSummaryMemo(sid){return segData.summaryMemo[recordKey(sid)]||''}
export function setSummaryMemo(sid,text){segData.summaryMemo[recordKey(sid)]=text;saveLS()}
export function getMilestoneDate(sid,cropId,ms){const v=getVeg(cropId);if(!v)return null;const tasks=v.phases.flatMap(p=>p.tasks).filter(t=>t.milestone===ms);for(const t of tasks){const state=getTaskState(sid,t.id);if(state.doneDates&&state.doneDates.length){const iso=dispToISO(state.doneDates[0].date);if(iso)return iso;}}return null}
export function getHarvestSummary(sid){const logs=getHarvestLogs(sid);const tot={};logs.forEach(h=>{if(!tot[h.unit])tot[h.unit]=0;tot[h.unit]+=Number(h.amount);});return tot}
export function harvestTotalStr(sid){const t=getHarvestSummary(sid);const e=Object.entries(t);if(!e.length)return null;return e.map(([u,a])=>`${a}${u}`).join(' / ')}
export function getMergedLogsByDate(sid){
  const byDate={};
  function add(date,item){if(!date)return;if(!byDate[date])byDate[date]=[];byDate[date].push(item);}
  // segData.tasks の doneDates からタスクログを生成。写真はタスク単位（doneDates単位ではない）なので、
  // 同じ写真が複数の実施日に重複表示されないよう最新の実施日にのみ添付する
  // 完了済み(アーカイブ)の区画は、完了時に控えた工程名(taskNames)を優先し、控えに無い工程だけ現在のレシピから引く。
  // 畑のマップから外れて segData.segs に無いため、野菜はアーカイブの cropId で引く
  const _arch=segData.archived&&segData.archived[sid];
  const _cropId=_arch?_arch.cropId:(segData.segs[sid]&&segData.segs[sid].crop);
  const names=Object.assign({},_arch&&_arch.taskNames);
  Object.entries(recipeTaskNames(_cropId)).forEach(([tid,name])=>{if(!(tid in names))names[tid]=name;});
  Object.entries(names).forEach(([tid,name])=>{const state=getTaskState(sid,tid);const dates=state.doneDates||[];dates.forEach((d,di)=>{const iso=dispToISO(d.date);const photos=di===dates.length-1?(state.photos||[]).filter(Boolean):[];add(iso,{_type:'task',date:iso,task:name,memo:d.memo||'',photos});});});
  // segData.harvestLogs
  getHarvestLogs(sid).forEach(h=>add(h.date,{...h,_type:'harvest',photos:h.photoPath?[h.photoPath]:[]}));
  Object.keys(byDate).forEach(date=>{byDate[date].sort((a,b)=>a._type===b._type?0:a._type==='task'?-1:1);});
  return byDate;
}
export function getNextTask(sid,cropId){const v=getVeg(cropId);if(!v||!v.phases.length)return null;const all=v.phases.flatMap(p=>p.tasks);let lastCheckedIdx=-1;all.forEach((t,i)=>{if(getTaskState(sid,t.id).done)lastCheckedIdx=i;});const nextIdx=lastCheckedIdx+1;return nextIdx<all.length?all[nextIdx]:null;}
export function calcProgress(sid,cropId){const v=getVeg(cropId);if(!v)return{pct:0,phaseIdx:0};const all=v.phases.flatMap(p=>p.tasks);let lastCheckedIdx=-1;all.forEach((t,i)=>{if(getTaskState(sid,t.id).done)lastCheckedIdx=i;});const pct=all.length?Math.round((lastCheckedIdx+1)/all.length*100):0;let phaseIdx=0;if(lastCheckedIdx>=0){let count=0;for(let i=0;i<v.phases.length;i++){count+=v.phases[i].tasks.length;if(lastCheckedIdx<count){phaseIdx=i;break;}phaseIdx=i;}}return{pct,phaseIdx}}
export function calcMajorStatus(sid,cropId){const v=getVeg(cropId);if(!v||!v.phases.length)return MAJOR_STATUS[0];const{phaseIdx}=calcProgress(sid,cropId);return MAJOR_STATUS.find(m=>m.id===v.phases[phaseIdx].majorStatus)||MAJOR_STATUS[0]}
/** @param {string} sid @param {string} cropId @returns {{pivotDay:number,baseDate:string|null}} 基準タスク（milestone==='sowing'|'planting'）のday値と、実日付換算に使う基準日（記録された実施日、無ければ定植日） */
export function getPivotInfo(sid,cropId){
  const v=getVeg(cropId);if(!v)return{pivotDay:0,baseDate:null};
  const all=v.phases.flatMap(p=>p.tasks);
  const pivotTask=all.find(t=>t.milestone==='sowing')||all.find(t=>t.milestone==='planting');
  const pivotDay=pivotTask?pivotTask.day:0;
  // 同じmilestoneのタスクが複数あっても、基準にしたタスク自身の実施日だけを使う（別タスクの日付を基準日にすると全予定がずれる・TSK-16）
  const pivotDone=pivotTask?getTaskState(sid,pivotTask.id).doneDates:[];
  const pivotDate=pivotDone.length?dispToISO(pivotDone[0].date):null;
  const seg=segData.segs[sid];
  const baseDate=pivotDate||(seg&&seg.plantDate)||null;
  return{pivotDay,baseDate};
}
/** @param {string} cropId @returns {string} 週別収穫比較の「同じ野菜」判定に使うグループキー。
 * レシピに`compareGroup`が明示設定されていればそれを使い、無ければ自身のcropIdをそのまま暗黙のグループとする（既存動作を維持） */
function compareGroupOf(cropId){
  const v=getVeg(cropId);
  return (v&&v.compareGroup)||cropId;
}
/**
 * @param {string} sid @param {number} [limit]
 * @returns {any} 収穫グラフ用データ。今回の栽培区画で最も量の多い単位を基準に、同じ比較グループ（レシピの
 * compareGroup。未設定ならcropId自身）に属する過去の栽培（アクティブな他区画＋アーカイブ済み。連携グループは
 * 代表区画のみ）のうち同じ単位で記録があるものを、直近（最新の収穫日または開始日）順にlimit件集計する。
 * 定植日のズレは正規化せず、暦月内の週（1〜7日=1週、8〜14日=2週…）でそのまま揃えることで
 * 「去年の7月1週目と今の7月1週目」のように実際のカレンダー上の同じ時期を比較できるようにする
 */
export function getWeeklyYieldComparisonData(sid,limit=3){
  const seg=segData.segs[sid];if(!seg)return null;
  const cropId=seg.crop;
  const myGroup=compareGroupOf(cropId);
  const summary=getHarvestSummary(sid);
  const units=Object.entries(summary).sort((a,b)=>b[1]-a[1]);
  if(!units.length)return null;
  const unit=units[0][0];
  /** @param {string} dateStr @returns {{key:string,month:number,week:number,label:string}} */
  const toWeek=dateStr=>{const[,m,d]=dateStr.split('-').map(Number);const w=Math.ceil(d/7);return{key:`${m}-${w}`,month:m,week:w,label:`${m}月${w}週`};};
  /** @param {any[]} logs @returns {Object<string,number>} */
  const weeklyTotals=logs=>{
    /** @type {Object<string,number>} */
    const totals={};
    logs.filter(h=>h.unit===unit).forEach(h=>{const k=toWeek(h.date).key;totals[k]=(totals[k]||0)+Number(h.amount);});
    return totals;
  };
  const yearOf=/** @param {string} [d] */d=>d?Number(d.slice(0,4)):null;
  const currentTotals=weeklyTotals(getHarvestLogs(sid));
  const seen=new Set([cropKey(sid)]);
  const candidates=[];
  Object.values(segData.segs).forEach(s=>{
    const key=cropKey(s.id);
    if(compareGroupOf(s.crop)!==myGroup||seen.has(key))return;seen.add(key);
    const logs=getHarvestLogs(s.id);
    const lastDate=[...logs].sort((a,b)=>b.date.localeCompare(a.date))[0]?.date||s.plantDate;
    if(!lastDate)return;
    candidates.push({sortDate:lastDate,label:`${yearOf(lastDate)}年（栽培中）`,totals:weeklyTotals(logs)});
  });
  Object.values(segData.archived).forEach(a=>{
    const key=cropKey(a.segId);
    if(compareGroupOf(a.cropId)!==myGroup||seen.has(key))return;seen.add(key);
    const logs=getHarvestLogs(a.segId);
    const sortDate=a.completedDate||a.plantDate;
    if(!sortDate)return;
    candidates.push({sortDate,label:`${yearOf(a.plantDate||a.completedDate)}年`,totals:weeklyTotals(logs)});
  });
  const past=candidates
    .filter(c=>Object.keys(c.totals).length)
    .sort((a,b)=>b.sortDate.localeCompare(a.sortDate))
    .slice(0,limit);
  if(!Object.keys(currentTotals).length&&!past.length)return null;
  const series=[{label:`今回（${yearOf(todayISO())}年）`,current:true,totals:currentTotals},...past.map(c=>({label:c.label,current:false,totals:c.totals}))];
  const weekMap=new Map();
  series.forEach(s=>Object.keys(s.totals).forEach(k=>{if(!weekMap.has(k)){const[m,w]=k.split('-').map(Number);weekMap.set(k,{key:k,month:m,week:w,label:`${m}月${w}週`});}}));
  const weeks=[...weekMap.values()].sort((a,b)=>(a.month-b.month)||(a.week-b.week));
  // グラフが実データ数週分しかなく偏って見えないよう、最後の週から暦週を1つずつ先へ進めて最低MIN_WEEKS週分の空列を補う（値は各系列totalsに存在しないため自動的に0扱いになる）
  const MIN_WEEKS=8;
  if(weeks.length&&weeks.length<MIN_WEEKS){
    const last=weeks[weeks.length-1];
    let refDate=new Date(2001,last.month-1,(last.week-1)*7+1);
    while(weeks.length<MIN_WEEKS){
      refDate=new Date(refDate.getFullYear(),refDate.getMonth(),refDate.getDate()+7);
      const m=refDate.getMonth()+1,d=refDate.getDate(),w=Math.ceil(d/7);
      const key=`${m}-${w}`;
      if(!weekMap.has(key)){const entry={key,month:m,week:w,label:`${m}月${w}週`};weekMap.set(key,entry);weeks.push(entry);}
    }
  }
  return{unit,weeks,currentWeekKey:toWeek(todayISO()).key,series:series.map(s=>({label:s.label,current:s.current,values:weeks.map(w=>s.totals[w.key]||0)}))};
}
/** @param {string} [period] @returns {number|null} 「15〜30日」「〜14日」「101日〜」等の表記から末尾側の数値を抽出する。数値が無ければnull */
function parsePeriodEnd(period){
  if(!period)return null;
  const nums=(String(period).match(/\d+/g)||[]).map(Number);
  return nums.length?nums[nums.length-1]:null;
}
// periodが読み取れない、または前フェーズ以下で累積値として不整合なフェーズに割り当てる暫定の所要日数
const DEFAULT_PHASE_SPAN=14;
/**
 * 工程表のフェーズ帯タイムライン（色分け・現在地マーカー・旬メモリ）を算出する。
 * フェーズの区間はphase.period（例:「15〜30日」）の末尾の数値を累積終了日として算出する。
 * tasks[].dayはフェーズをまたいで比較できる値ではない（AI生成レシピではフェーズごとにリセットされることがある）ため
 * 区間の根拠には使わず、各タスクの位置づけはフェーズ内でのtask.dayの相対位置をフェーズ区間へ比例配分して求める。
 * 最終フェーズ（撤収など）が短すぎて帯が潰れないよう、全体の8%以上の幅は確保する。
 * オクラ・バジル等、実際の収穫がレシピの想定期間を超えて長引くこともあるため、経過日数が
 * 最終フェーズの想定終了日を超えている場合は、最終フェーズの帯を今日まで伸ばす（伸ばさないと
 * 「今日」マーカーが範囲外の右端に張り付き、あたかも栽培が終了したかのように見えてしまうため）。
 * @param {string} sid @param {string} cropId
 * @returns {{segments:Array<{phaseIdx:number,name:string,color:string,start:number,end:number,widthPct:number}>,markerPct:number|null,progressPct:number,ticks:Array<{pct:number,label:string}>,taskRelDay:Object<string,number>,baseDate:string|null}|null}
 */
export function getPhaseTimeline(sid,cropId){
  const v=getVeg(cropId);if(!v||!v.phases.length)return null;
  const{baseDate}=getPivotInfo(sid,cropId);
  let prevEnd=0;
  const raw=v.phases.map((p,i)=>{
    const n=parsePeriodEnd(p.period);
    let end;
    if(n==null)end=prevEnd+DEFAULT_PHASE_SPAN;
    else if(n>prevEnd)end=n; // 累積終了日として妥当
    else end=prevEnd+n; // 累積として不整合（このフェーズ単体の所要日数として書かれている等）とみなす
    if(end<=prevEnd)end=prevEnd+DEFAULT_PHASE_SPAN;
    const start=prevEnd;
    prevEnd=end;
    return{phaseIdx:i,name:stripPhaseSuffix(p.name),color:PHASE_COLORS[i%PHASE_COLORS.length],start,end};
  });
  const firstStart=raw[0].start;
  const last=raw[raw.length-1];
  let total=last.end-firstStart;
  const minLastSpan=total*0.08;
  if(last.end-last.start<minLastSpan){last.end=last.start+minLastSpan;total=last.end-firstStart;}

  // 各タスクの累積日：フェーズ内でのtask.dayの相対位置を、そのフェーズの区間（start〜end）へ比例配分して求める
  const taskCumulativeDay=/** @type {Object<string,number>} */({});
  v.phases.forEach((p,i)=>{
    const{start,end}=raw[i];
    const days=p.tasks.map(t=>t.day);
    const lo=Math.min(...days),hi=Math.max(...days);
    p.tasks.forEach(t=>{
      const ratio=hi>lo?(t.day-lo)/(hi-lo):0;
      taskCumulativeDay[t.id]=start+ratio*(end-start);
    });
  });
  const all=v.phases.flatMap(p=>p.tasks);
  const pivotTask=all.find(t=>t.milestone==='sowing')||all.find(t=>t.milestone==='planting');
  const pivotCumDay=pivotTask?taskCumulativeDay[pivotTask.id]:0;
  const taskRelDay=/** @type {Object<string,number>} */({});
  all.forEach(t=>{taskRelDay[t.id]=Math.round(taskCumulativeDay[t.id]-pivotCumDay);});

  let todayDay=null;
  if(baseDate){
    todayDay=pivotCumDay+daysBetween(baseDate,todayISO());
    if(todayDay>=last.end){last.end=todayDay+Math.max(7,(todayDay-firstStart)*0.08);total=last.end-firstStart;}
  }
  // チェック済みの最後のタスク（calcProgressと同じ基準）の帯上の位置＝進捗。未チェックなら0
  let lastDoneIdx=-1;
  all.forEach((t,i)=>{if(getTaskState(sid,t.id).done)lastDoneIdx=i;});
  const progressPct=lastDoneIdx>=0&&total>0?Math.max(0,Math.min(100,(taskCumulativeDay[all[lastDoneIdx].id]-firstStart)/total*100)):0;
  const segments=raw.map(r=>({...r,widthPct:total>0?(r.end-r.start)/total*100:100/raw.length}));

  let markerPct=null;
  const ticks=/** @type {Array<{pct:number,label:string}>} */([]);
  if(baseDate&&total>0&&todayDay!=null){
    markerPct=Math.max(0,Math.min(100,(todayDay-firstStart)/total*100));
    let lastPct=-100;
    for(let i=1;i<segments.length;i++){
      const pct=(segments[i].start-firstStart)/total*100;
      if(pct-lastPct<8)continue; // 目盛り同士が近すぎて重なる場合は間引く
      const label=junLabel(addDaysISO(baseDate,segments[i].start-pivotCumDay));
      if(label){ticks.push({pct,label});lastPct=pct;}
    }
  }
  return{segments,markerPct,progressPct,ticks,taskRelDay,baseDate};
}
