// @ts-check
// ===== TSK-115/116: 個人版のログイン画面と保存状態の表示 =====
// クラウドから読み込めた(ready)時以外は画面全体を覆い、編集させない。
import { IS_OWNER_MODE, ownerClient, getOwnerSession } from './owner-session.js';
import { cloud, onCloudStatus, setCloudStatus, retrySave, isCloudChanged } from './db.js';

/** @param {string} id */
const el=id=>/** @type {HTMLElement} */ (document.getElementById(id));
/** @param {string} id */
const input=id=>/** @type {HTMLInputElement} */ (document.getElementById(id));

const PENDING_KEY='hatake_owner_pending_otp';
const PENDING_TTL_MS=30*60*1000;

/** @type {Object<string, string>} */
const MESSAGES={
  'loading':'読み込み中です…',
  'signed-out':'ログインすると、畑のデータを表示します。',
  'denied':'このアカウントには、畑のデータを読む権限がありません。別のアカウントでログインしてください。',
  'load-error':'クラウドから読み込めませんでした。通信環境を確認して、再読み込みしてください。',
  'stale':'保存できませんでした。別の端末で更新されたか、ログインが切れています。再読み込みして最新の内容を表示します（直前の操作は、もう一度入力してください）。',
};

/** @param {'login'|'code'|null} name */
function showForm(name){
  el('owner-login-form').style.display=name==='login'?'block':'none';
  el('owner-code-form').style.display=name==='code'?'block':'none';
}

/** @param {string} status */
function render(status){
  const gate=el('dlg-owner');
  el('owner-save-error').style.display=status==='save-error'?'flex':'none';
  if(status==='ready'||status==='save-error'){gate.style.display='none';return;}
  gate.style.display='flex';
  // 読み込み中はスプラッシュ画面(z-index:200)より下にして、起動時の表示を邪魔しない
  gate.style.zIndex=status==='loading'?'199':'10001';
  el('owner-msg').textContent=MESSAGES[status]||'';
  el('owner-reload').style.display=(status==='load-error'||status==='stale'||status==='denied')?'block':'none';
  el('owner-gate-logout').style.display=status==='denied'?'block':'none';
  if(status==='signed-out')showForm(pendingEmail()?'code':'login');else showForm(null);
}

// メールアプリへ切り替えて戻るとページが再読み込みされることがあるため、コード入力待ちを保持する
function pendingEmail(){
  try{
    const v=JSON.parse(localStorage.getItem(PENDING_KEY)||'null');
    if(v&&v.email&&Date.now()-v.sentAt<PENDING_TTL_MS){input('owner-email').value=v.email;return v.email;}
  }catch(e){}
  return '';
}

/** @param {string} text */
function note(text){el('owner-note').textContent=text;}

async function logout(){
  if(!ownerClient)return;
  // scope:'local' はこの端末だけログアウトする（指定しないと全端末がログアウトされる）
  await ownerClient.auth.signOut({scope:'local'});
  location.reload();
}

if(IS_OWNER_MODE){
  el('owner-login-form').addEventListener('submit',async e=>{
    e.preventDefault();
    if(!ownerClient)return;
    note('確認中…');
    const {error}=await ownerClient.auth.signInWithPassword({email:input('owner-email').value.trim(),password:input('owner-password').value});
    if(error){note('ログインできませんでした: '+error.message);return;}
    localStorage.removeItem(PENDING_KEY);
    location.reload();
  });
  el('owner-send-code').addEventListener('click',async()=>{
    if(!ownerClient)return;
    const email=input('owner-email').value.trim();
    if(!email){note('メールアドレスを入力してください。');return;}
    note('送信中…');
    const {error}=await ownerClient.auth.signInWithOtp({email,options:{shouldCreateUser:false}});
    if(error){note('送信できませんでした: '+error.message);return;}
    localStorage.setItem(PENDING_KEY,JSON.stringify({email,sentAt:Date.now()}));
    note('メールに届いたコードを入力してください。');
    showForm('code');
  });
  el('owner-code-form').addEventListener('submit',async e=>{
    e.preventDefault();
    if(!ownerClient)return;
    note('確認中…');
    const {error}=await ownerClient.auth.verifyOtp({email:input('owner-email').value.trim(),token:input('owner-code').value.trim(),type:'email'});
    if(error){note('コードが正しくないか、期限切れです: '+error.message);return;}
    localStorage.removeItem(PENDING_KEY);
    location.reload();
  });
  el('owner-code-back').addEventListener('click',()=>{localStorage.removeItem(PENDING_KEY);note('');showForm('login');});
  el('owner-reload').addEventListener('click',()=>location.reload());
  el('owner-gate-logout').addEventListener('click',logout);
  el('owner-logout').addEventListener('click',logout);
  el('owner-retry').addEventListener('click',()=>{retrySave();});
  el('owner-password-form').addEventListener('submit',async e=>{
    e.preventDefault();
    if(!ownerClient)return;
    const out=el('owner-password-note');
    out.textContent='設定中…';
    const {error}=await ownerClient.auth.updateUser({password:input('owner-new-password').value});
    if(error){out.textContent='設定できませんでした: '+error.message;return;}
    out.textContent='パスワードを設定しました。';
    input('owner-new-password').value='';
  });

  onCloudStatus(render);
  getOwnerSession().then(s=>{
    el('owner-account-email').textContent=s.email;
    input('owner-password-username').value=s.email;
  });
  if(ownerClient){
    ownerClient.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT')setCloudStatus('signed-out');});
  }
  // 画面に戻った時、別の端末で更新されていれば古い内容のまま編集させないよう読み直す
  document.addEventListener('visibilitychange',async()=>{
    if(document.visibilityState!=='visible')return;
    if(cloud.status==='save-error')retrySave();
    else if(await isCloudChanged())location.reload();
  });
  window.addEventListener('online',()=>{if(cloud.status==='save-error')retrySave();});
}
