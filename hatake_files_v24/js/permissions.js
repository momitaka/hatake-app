// @ts-check
// ===== 権限管理 =====
// 全ユーザー可: タスク記録・収穫追加・全体メモ・画面閲覧
// 管理者のみ  : 区画登録/編集、栽培レシピ追加/編集/削除、
//               AI生成、設定変更、収穫削除、管理完了
import { permState, farmMeta } from './state.js';
import { _dataStrategy, saveLS, updateFarmNameDisplay } from './storage.js';
import { closeSettings } from './settings-dialog.js';
import { openMaster } from './grid-settings.js';

/** @returns {boolean} */
export function permRequireAdmin(){return permState.isAdmin;}
/** @returns {boolean} */
export function permRequireSupervisor(){return permState.isSupervisor;}
// v25シナリオ2: マーケットプレイス版はSupabase Authのroleでのみ権限判定する（後段のAuth処理が確定させる）。
// 個人版はログインできるのが本人だけなので、常に管理者（未ログインの間はowner-gate.jsが画面を覆う。TSK-115）。
if(_dataStrategy!=='session'){
  permState.isAdmin=true;
  permState.isSupervisor=true;
}else{
  document.body.classList.add('view-mode');
}
document.getElementById('btn-save-farm-name').addEventListener('click',()=>{farmMeta.name=/** @type {HTMLInputElement} */ (document.getElementById('s-farm-name')).value.trim();saveLS();updateFarmNameDisplay();const btn=document.getElementById('btn-save-farm-name');btn.textContent='保存しました';setTimeout(()=>{btn.textContent='保存';},1200);});
/** @type {NodeListOf<HTMLInputElement>} */ (document.querySelectorAll('input[name="farm-font"]')).forEach(r=>{r.addEventListener('change',()=>{farmMeta.font=r.value;saveLS();updateFarmNameDisplay();});});
document.getElementById('s-farm-region').addEventListener('change',()=>{farmMeta.region=/** @type {HTMLSelectElement} */ (document.getElementById('s-farm-region')).value;saveLS();});
document.getElementById('btn-open-master').addEventListener('click',()=>{closeSettings();openMaster();});
