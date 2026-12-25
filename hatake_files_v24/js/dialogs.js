// @ts-check
// ===== 日付変換・汎用ダイアログ =====
import { todayISO } from './date-utils.js';

/** @param {string} disp "MM/DD"形式 @returns {string|null} 今年のYYYY-MM-DD、または不正な形式ならnull */
export function dispToISO(disp){
  if(!disp)return null;
  const year=new Date().getFullYear();
  const parts=disp.split('/');
  if(parts.length!==2)return null;
  return `${year}-${parts[0].padStart(2,'0')}-${parts[1].padStart(2,'0')}`;
}
/** @param {'germination'|'firstHarvest'} type */
export function showMilestoneDialog(type){
  const dlg=document.getElementById('dlg-milestone');
  const img=/** @type {HTMLImageElement} */ (document.getElementById('dlg-milestone-img'));
  const title=document.getElementById('dlg-milestone-title');
  const msg=document.getElementById('dlg-milestone-msg');
  if(type==='germination'){
    img.src='images/milestone_germination.png';
    title.textContent='🌱 発芽しました！';
    msg.textContent='小さな命が土から顔を出しましたね。ここからが本番です。大切に育てていきましょう！';
  }else if(type==='firstHarvest'){
    img.src='images/milestone_firstharvest.png';
    title.textContent='🎉 初収穫おめでとうございます！';
    msg.innerHTML='ここまで育ててきた努力が実を結びました。よく頑張りましたね。お疲れ様でした！<br><br><span style="font-size:var(--fs-xs);color:var(--color-text-tertiary)">以後、この野菜の管理画面は収穫タブを初期表示します。</span>';
  }
  dlg.style.display='flex';
}
/** @param {string} msg @param {() => void} onOk @param {{align?:string,okLabel?:string,cancelLabel?:string,fontSize?:string}} [opts] 長文・箇条書きなど、既定の中央揃え・fs-baseでは読みにくいメッセージ用の表示調整 */
export function showConfirm(msg, onOk, opts={}){
  const msgEl=document.getElementById('dlg-custom-confirm-msg');
  msgEl.textContent=msg;
  msgEl.style.textAlign=opts.align||'center';
  msgEl.style.fontSize=opts.fontSize||'var(--fs-base)';
  const dlg=document.getElementById('dlg-custom-confirm');
  const okBtn=document.getElementById('dlg-custom-confirm-ok');
  const cancelBtn=document.getElementById('dlg-custom-confirm-cancel');
  const close=()=>{dlg.style.display='none';okBtn.onclick=null;cancelBtn.onclick=null;};
  okBtn.textContent=opts.okLabel||'OK';
  cancelBtn.textContent=opts.cancelLabel||'キャンセル';
  okBtn.onclick=()=>{close();onOk();};
  cancelBtn.onclick=()=>close();
  dlg.style.display='flex';
}
/** @param {string} msg @param {(() => void)} [onOk] @param {{align?:string}} [opts] 長文の説明文など、既定の中央揃えでは読みにくいメッセージ用の表示調整 */
export function showAlert(msg, onOk, opts={}){
  const msgEl=document.getElementById('dlg-custom-alert-msg');
  msgEl.textContent=msg;
  msgEl.style.textAlign=opts.align||'center';
  const dlg=document.getElementById('dlg-custom-alert');
  const okBtn=document.getElementById('dlg-custom-alert-ok');
  const close=()=>{dlg.style.display='none';okBtn.onclick=null;if(onOk)onOk();};
  okBtn.onclick=()=>close();
  dlg.style.display='flex';
}
/** @param {string} title @param {string} taskName @param {(dateVal: string, memoVal: string) => void} onConfirm @param {(() => void)} [onCancel] @param {{showMemo?:boolean,memo?:string}} [opts] opts.showMemo=trueでメモ欄を表示（工程実施日の記録・編集用）。作業開始日など日付のみの用途では省略してメモ欄を隠す */
export function showTaskDateDialog(title, taskName, onConfirm, onCancel, opts){
  const dlg=document.getElementById('dlg-task-date');
  document.getElementById('dlg-task-date-title').textContent=title;
  document.getElementById('dlg-task-date-name').textContent=taskName;
  /** @type {HTMLInputElement} */ (document.getElementById('dlg-task-date-input')).value=todayISO();
  const showMemo=!!(opts&&opts.showMemo);
  /** @type {HTMLElement} */ (document.getElementById('dlg-task-date-memo-wrap')).style.display=showMemo?'block':'none';
  /** @type {HTMLTextAreaElement} */ (document.getElementById('dlg-task-date-memo')).value=(opts&&opts.memo)||'';
  window._taskDateConfirm=onConfirm;
  window._taskDateCancel=onCancel||null;
  dlg.style.display='flex';
}
/** @param {string} subtitle @param {string} initialMemo @param {(memoVal: string) => void} onConfirm @param {(() => void)} [onCancel] 収穫記録1件のメモ入力ダイアログを開く。収穫日は記録済みのためここでは編集しない */
export function showHarvestMemoDialog(subtitle, initialMemo, onConfirm, onCancel){
  const dlg=document.getElementById('dlg-harvest-memo');
  document.getElementById('dlg-harvest-memo-sub').textContent=subtitle;
  /** @type {HTMLTextAreaElement} */ (document.getElementById('dlg-harvest-memo-input')).value=initialMemo||'';
  window._harvestMemoConfirm=onConfirm;
  window._harvestMemoCancel=onCancel||null;
  dlg.style.display='flex';
}
/** @param {string} title @param {string} placeholder @param {(val: string) => void} onConfirm @param {(() => void)} [onCancel] 汎用の1行テキスト入力ダイアログ（比較グループの新規作成など）を開く */
export function showTextPromptDialog(title, placeholder, onConfirm, onCancel){
  const dlg=document.getElementById('dlg-text-prompt');
  document.getElementById('dlg-text-prompt-title').textContent=title;
  const input=/** @type {HTMLInputElement} */ (document.getElementById('dlg-text-prompt-input'));
  input.value='';input.placeholder=placeholder||'';
  window._textPromptConfirm=onConfirm;
  window._textPromptCancel=onCancel||null;
  dlg.style.display='flex';
  setTimeout(()=>input.focus(),0);
}
