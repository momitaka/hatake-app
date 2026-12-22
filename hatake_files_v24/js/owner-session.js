// @ts-check
// ===== TSK-115/116: 個人版の本人ログイン（セッション管理） =====
// 個人版(app_data)は本人のアカウント1つだけがRLSで読み書きできる。
// db.js / photo-utils.js / master-recipes.js はここからアクセストークンを取る。
// トークンが無い時にanonキーで代用してはいけない（拒否されるか、気づけない失敗になる）。
import { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_TABLE } from './state.js';

export const IS_OWNER_MODE=SUPABASE_TABLE==='app_data';
// マーケット版はauth.jsが別途クライアントを作るため、ここでは作らない
export const ownerClient=(IS_OWNER_MODE&&typeof supabase!=='undefined')?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;

/** 期限切れなら自動で更新したトークンを返す。通信できず更新に失敗した場合は error=true
 * （未ログインと区別する）。
 * @returns {Promise<{token: string|null, email: string, error: boolean}>} */
export async function getOwnerSession(){
  if(!ownerClient)return{token:null,email:'',error:true};
  try{
    const {data,error}=await ownerClient.auth.getSession();
    const s=data.session;
    return{token:s?s.access_token:null,email:(s&&s.user&&s.user.email)||'',error:!s&&!!error};
  }catch(e){console.error('session error',e);return{token:null,email:'',error:true};}
}
