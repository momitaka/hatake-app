// @ts-check
// ===== 栽培レシピ（マスタ）画面 =====
import { masterData, navState, permState, gridState, addVegState, segData, SUPABASE_ANON_KEY } from './state.js';
import { getVegKey, vegIconHtml, FAMILIES, GROW_METHOD_OPTIONS, SEASON_OPTIONS, REGION_OPTIONS, optionLabel, SCHEDULE_EVENT_OPTIONS, MONTH_PART_OPTIONS, SCHEDULE_CONSTRAINT_TYPE_OPTIONS, scheduleEventVisibility } from './helpers.js';
import { showAlert, showConfirm, showTextPromptDialog } from './dialogs.js';
import { createScheduleAxis, createScheduleTrack, populateScheduleTrack, addScheduleGrid, addScheduleToday, scrollScheduleToToday } from './regional-schedule.js';
import { saveLS } from './storage.js';
import { marketAuth } from './db.js';
import { permCanEditFarm } from './add-veg.js';
import { permRequireSupervisor } from './permissions.js';
import { populateCropSelect } from './grid.js';
import { closeMaster } from './grid-settings.js';

// 一覧の並び順。familyRank/seasonRankは、あいうえお順に加えて科・作期でグループ化する際の
// グループの並び順（未設定は末尾）を決める。
const SORT_OPTIONS=[{v:'name',l:'50音'},{v:'season',l:'作期'},{v:'family',l:'科'}];
const FAMILY_ORDER=Object.keys(FAMILIES);
const SEASON_ORDER=SEASON_OPTIONS.map(o=>o.v);
/** @param {string|undefined} fam @returns {number} */
function familyRank(fam){const i=fam?FAMILY_ORDER.indexOf(fam):-1;return i===-1?FAMILY_ORDER.length:i;}
/** @param {string|undefined} season @returns {number} */
function seasonRank(season){const i=season?SEASON_ORDER.indexOf(season):-1;return i===-1?SEASON_ORDER.length:i;}
/** @param {any[]} list @param {string} mode @returns {any[]} */
function sortVegList(list,mode){
  const byName=(a,b)=>a.name.localeCompare(b.name,'ja');
  if(mode==='family')return list.sort((a,b)=>familyRank(a.family)-familyRank(b.family)||byName(a,b));
  if(mode==='season')return list.sort((a,b)=>seasonRank(a.season)-seasonRank(b.season)||byName(a,b));
  return list.sort(byName);
}
function updateSortBtnLabel(){
  const el=document.getElementById('master-sort-current');
  if(el)el.textContent=optionLabel(SORT_OPTIONS,navState.masterSort)||'50音';
}
function closeSortDialog(){document.getElementById('dlg-master-sort').style.display='none';}
function openSortDialog(){
  const wrap=document.getElementById('master-sort-options');wrap.innerHTML='';
  SORT_OPTIONS.forEach(opt=>{
    const active=navState.masterSort===opt.v;
    const row=document.createElement('div');
    row.style.cssText=`display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:8px;cursor:pointer;font-size:var(--fs-base);border:1px solid ${active?'#5aad4e':'var(--color-border-secondary)'};background:${active?'#f0f8ea':'var(--color-background-primary)'};color:var(--color-text-primary)`;
    row.innerHTML=`<span>${opt.l}</span>${active?'<i class="ti ti-check" style="color:#2e7a28;font-size:var(--fs-base)"></i>':''}`;
    row.addEventListener('click',()=>{navState.masterSort=opt.v;updateSortBtnLabel();renderMasterList();closeSortDialog();});
    wrap.appendChild(row);
  });
  document.getElementById('dlg-master-sort').style.display='flex';
}
document.getElementById('btn-master-sort').addEventListener('click',openSortDialog);
document.getElementById('dlg-master-sort').addEventListener('mousedown',e=>{if(e.target===e.currentTarget)closeSortDialog();});

/** @param {{month?:number,part?:string}} mp @returns {HTMLElement} 月+旬の2連セレクト。mpを直接書き換える */
/** @param {{month?:number,part?:string}} mp @param {boolean} canEdit @param {()=>void} [onChange] 値変更時に呼ぶコールバック（地域別見通しスケジュールのカレンダープレビュー再描画に使う） */
function monthPartSelect(mp,canEdit,onChange){
  const wrap=document.createElement('span');wrap.style.cssText='display:inline-flex;gap:2px';
  const monthSel=document.createElement('select');monthSel.style.cssText='font-size:var(--fs-xs);padding:3px 4px;border-radius:4px;border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary)';
  const monthNone=document.createElement('option');monthNone.value='';monthNone.textContent='—';monthSel.appendChild(monthNone);
  for(let m=1;m<=12;m++){const o=document.createElement('option');o.value=String(m);o.textContent=m+'月';if(mp.month===m)o.selected=true;monthSel.appendChild(o);}
  const partSel=document.createElement('select');partSel.style.cssText=monthSel.style.cssText;
  const partNone=document.createElement('option');partNone.value='';partNone.textContent='—';partSel.appendChild(partNone);
  MONTH_PART_OPTIONS.forEach(opt=>{const o=document.createElement('option');o.value=opt.v;o.textContent=opt.l;if(mp.part===opt.v)o.selected=true;partSel.appendChild(o);});
  if(!canEdit){monthSel.disabled=true;partSel.disabled=true;}
  else{
    monthSel.addEventListener('change',()=>{mp.month=monthSel.value?parseInt(monthSel.value):undefined;if(onChange)onChange();});
    partSel.addEventListener('change',()=>{mp.part=partSel.value||undefined;if(onChange)onChange();});
  }
  wrap.append(monthSel,partSel);
  return wrap;
}

/** @param {any} veg TSK-65: 地域別見通しスケジュール(regionalSchedule)の監修者向け編集UI。
 * 3地域×イベント(土づくり/種まき/定植/収穫)の月+旬セレクトと、制約(constraints)配列の追加/削除UIを構築する。
 * 育成方法(growMethod)に応じて種まき/定植イベントを出し分ける（scheduleEventVisibility参照） */
function buildRegionalScheduleBlock(veg){
  // phases/tasks(工程表)編集と同じ考え方：内容は誰でも閲覧でき、編集可否はpermRequireSupervisor()で判定する
  // （permCanEditFarm()はマーケット版セッション訪問者にも真になり、監修者向けコンテンツの編集権限としては広すぎるため使わない）
  const canEdit=permRequireSupervisor();
  // 閲覧のみの場合はveg.regionalSchedule自体を書き換えない（他のbasicInfo等と同じ、canEdit時のみ実体を用意する方針）
  if(canEdit&&!veg.regionalSchedule)veg.regionalSchedule={};
  const rs=veg.regionalSchedule||{};
  const vis=scheduleEventVisibility(veg.growMethod||'seedling');
  const visibleEvents=SCHEDULE_EVENT_OPTIONS.filter(ev=>ev.v==='sowing'?vis.sowing:ev.v==='planting'?vis.planting:true);
  const block=document.createElement('div');block.style.cssText='margin-bottom:12px;padding:10px 12px;border:0.5px solid var(--color-border-tertiary);border-radius:var(--border-radius-md);background:var(--color-background-secondary)';
  const label=document.createElement('div');label.style.cssText='font-size:var(--fs-xs);font-weight:500;color:var(--color-text-secondary);margin-bottom:4px';label.textContent='地域別見通しスケジュール';
  const desc=document.createElement('div');desc.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:8px';desc.textContent='土づくり〜収穫の絶対的な時期の目安です。利用者には農園設定の栽培地域に合う1地域分のみが表示されます。';
  block.append(label,desc);

  // 3地域を1つのカレンダーに重ねて比較するプレビュー。下の月+旬セレクトを編集すると再描画される
  const previewScroll=document.createElement('div');previewScroll.className='sched-cal-scroll';previewScroll.style.marginBottom='12px';
  const previewBody=document.createElement('div');previewBody.className='sched-cal-body';
  previewScroll.appendChild(previewBody);
  const growMethod=veg.growMethod||'seedling';
  const refreshPreview=()=>{
    previewBody.innerHTML='';
    // 地域名ラベル分の幅を軸にも確保し、軸とトラックの横位置を揃える（withLabelSpacer=true）
    previewBody.appendChild(createScheduleAxis(true));
    let firstTrack=null;
    REGION_OPTIONS.forEach(regionOpt=>{
      const row=document.createElement('div');row.className='sched-cal-row';
      const rowLabel=document.createElement('div');rowLabel.className='sched-cal-label';rowLabel.textContent=regionOpt.l;
      const track=createScheduleTrack();
      row.append(rowLabel,track);
      previewBody.appendChild(row);
      populateScheduleTrack(track,rs[regionOpt.v],growMethod);
      if(!firstTrack)firstTrack=track;
    });
    addScheduleGrid(previewBody,firstTrack);
    addScheduleToday(previewBody,firstTrack);
    scrollScheduleToToday(previewScroll,firstTrack);
  };
  block.appendChild(previewScroll);

  REGION_OPTIONS.forEach(regionOpt=>{
    if(canEdit&&!rs[regionOpt.v])rs[regionOpt.v]={};
    const regionData=rs[regionOpt.v]||{};
    const regionBox=document.createElement('div');regionBox.style.cssText='margin-bottom:8px;padding:8px 10px;border:0.5px solid var(--color-border-tertiary);border-radius:var(--border-radius-md);background:var(--color-background-primary)';
    const regionTitle=document.createElement('div');regionTitle.style.cssText='font-size:var(--fs-xs);font-weight:600;color:var(--color-text-secondary);margin-bottom:6px';regionTitle.textContent=regionOpt.l;
    regionBox.appendChild(regionTitle);
    visibleEvents.forEach(evOpt=>{
      const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap';
      const evLabel=document.createElement('span');evLabel.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary);width:52px;flex-shrink:0';evLabel.textContent=evOpt.l;
      row.appendChild(evLabel);
      if(evOpt.v==='soil_prep'){
        const chk=document.createElement('input');chk.type='checkbox';chk.checked=!!regionData.soil_prep;chk.disabled=!canEdit;row.appendChild(chk);
        const fieldWrap=document.createElement('span');fieldWrap.style.cssText='display:inline-flex;align-items:center;gap:3px';
        const renderField=()=>{
          fieldWrap.innerHTML='';
          const sp=regionData.soil_prep;
          if(!sp)return;
          if(canEdit&&!sp.before)sp.before={};
          fieldWrap.appendChild(monthPartSelect(sp.before||{},canEdit,refreshPreview));
          const untilLbl=document.createElement('span');untilLbl.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary)';untilLbl.textContent='までに';fieldWrap.appendChild(untilLbl);
        };
        renderField();
        if(canEdit)chk.addEventListener('change',()=>{if(chk.checked)regionData.soil_prep={before:{}};else delete regionData.soil_prep;renderField();refreshPreview();});
        row.appendChild(fieldWrap);
      }else{
        if(canEdit&&!regionData[evOpt.v])regionData[evOpt.v]={};
        const ev=regionData[evOpt.v]||{};
        if(canEdit){if(!ev.from)ev.from={};if(!ev.to)ev.to={};}
        row.appendChild(monthPartSelect(ev.from||{},canEdit,refreshPreview));
        const tilde=document.createElement('span');tilde.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary)';tilde.textContent='〜';row.appendChild(tilde);
        row.appendChild(monthPartSelect(ev.to||{},canEdit,refreshPreview));
      }
      regionBox.appendChild(row);
    });
    block.appendChild(regionBox);
  });
  // 初回はblockがまだscrollへappendされておらずtrack幅を測れないため、DOM接続後の次フレームまで待つ
  requestAnimationFrame(refreshPreview);
  const constraintsWrap=document.createElement('div');constraintsWrap.style.cssText='margin-top:10px;padding-top:8px;border-top:0.5px dashed var(--color-border-tertiary)';
  const constraintsLbl=document.createElement('div');constraintsLbl.style.cssText='font-size:var(--fs-xs);font-weight:500;color:var(--color-text-secondary);margin-bottom:6px';constraintsLbl.textContent='生育条件・制約';
  constraintsWrap.appendChild(constraintsLbl);
  const renderConstraints=()=>{
    constraintsWrap.querySelectorAll('.regional-constraint-card,.regional-constraint-add,.regional-constraint-empty').forEach(e=>e.remove());
    if(canEdit&&!rs.constraints)rs.constraints=[];
    const constraintList=rs.constraints||[];
    constraintList.forEach((c,idx)=>{
      const card=document.createElement('div');card.className='regional-constraint-card';card.style.cssText='display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;padding:6px 8px;border:0.5px solid var(--color-border-secondary);border-radius:var(--border-radius-md);background:var(--color-background-primary)';
      const selStyle='font-size:var(--fs-xs);padding:3px 4px;border-radius:4px;border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary)';
      const appliesSel=document.createElement('select');appliesSel.style.cssText=selStyle;
      visibleEvents.forEach(opt=>{const o=document.createElement('option');o.value=opt.v;o.textContent=opt.l;if(c.applies_to===opt.v)o.selected=true;appliesSel.appendChild(o);});
      const typeSel=document.createElement('select');typeSel.style.cssText=selStyle;
      SCHEDULE_CONSTRAINT_TYPE_OPTIONS.forEach(opt=>{const o=document.createElement('option');o.value=opt.v;o.textContent=opt.l;if(c.type===opt.v)o.selected=true;typeSel.appendChild(o);});
      const valueIn=document.createElement('input');valueIn.type='number';valueIn.placeholder='値';valueIn.style.cssText='width:52px;font-size:var(--fs-xs);padding:3px 5px;border-radius:4px;border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary)';valueIn.value=c.value!=null?String(c.value):'';
      const noteIn=document.createElement('input');noteIn.type='text';noteIn.placeholder='補足（表示用）';noteIn.style.cssText='flex:1;min-width:120px;font-size:var(--fs-xs);padding:3px 6px;border-radius:4px;border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary)';noteIn.value=c.note||'';
      const delBtn=document.createElement('button');delBtn.innerHTML='<i class="ti ti-x" style="font-size:var(--fs-xs)"></i>';delBtn.style.cssText='background:none;border:none;cursor:pointer;color:var(--color-text-tertiary);padding:2px';
      card.append(appliesSel,typeSel,valueIn,noteIn,delBtn);
      if(!canEdit){appliesSel.disabled=true;typeSel.disabled=true;valueIn.disabled=true;noteIn.disabled=true;delBtn.style.display='none';}
      else{
        appliesSel.addEventListener('change',()=>{c.applies_to=appliesSel.value;});
        typeSel.addEventListener('change',()=>{c.type=typeSel.value;});
        valueIn.addEventListener('input',()=>{c.value=valueIn.value===''?null:Number(valueIn.value);});
        noteIn.addEventListener('input',()=>{c.note=noteIn.value;});
        delBtn.addEventListener('click',()=>{rs.constraints.splice(idx,1);renderConstraints();});
      }
      constraintsWrap.appendChild(card);
    });
    if(canEdit){
      const addBtn=document.createElement('button');addBtn.className='master-add-task-btn regional-constraint-add';addBtn.innerHTML='<i class="ti ti-plus" style="font-size:var(--fs-xs)"></i>制約を追加';
      addBtn.addEventListener('click',()=>{if(!rs.constraints)rs.constraints=[];rs.constraints.push({applies_to:'harvest',type:'min_soil_temp',value:null,note:''});renderConstraints();});
      constraintsWrap.appendChild(addBtn);
    }else if(!constraintList.length){
      const emp=document.createElement('div');emp.className='regional-constraint-empty';emp.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary)';emp.textContent='設定されていません。';
      constraintsWrap.appendChild(emp);
    }
  };
  renderConstraints();
  block.appendChild(constraintsWrap);
  return block;
}

export function renderMasterList(){
  const el=document.getElementById('master-list-items');el.innerHTML='';
  const countEl=document.getElementById('master-list-count');if(countEl)countEl.textContent=Object.keys(masterData.vegMaster).length+'件';
  sortVegList(Object.values(masterData.vegMaster),navState.masterSort).forEach(veg=>{
    const item=document.createElement('div');item.className='master-list-item';item.style.flexDirection='column';item.style.alignItems='stretch';const hasRM=veg.phases&&veg.phases.length>0;
    const famSty=veg.family?(FAMILIES[veg.family]||FAMILIES['その他']):null;
    const famChip=famSty?`<span style="display:inline-block;font-size:9px;padding:1px 5px;border-radius:3px;background:${famSty.bg};color:${famSty.border};margin-right:4px">${veg.family}</span>`:'';
    const metaText=[optionLabel(GROW_METHOD_OPTIONS,veg.growMethod),optionLabel(SEASON_OPTIONS,veg.season),optionLabel(REGION_OPTIONS,veg.region)].filter(Boolean).join(' / ');
    const metaLine=(famChip||metaText)?'<br><span style="font-size:var(--fs-xs);color:#9c9a93">'+famChip+metaText+'</span>':'';
    const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:8px';
    row.innerHTML=`<span style="display:inline-flex;align-items:center">${vegIconHtml(veg,20)}</span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm)">${veg.name}${veg.variety?'<br><span style="font-size:var(--fs-xs);color:#9c9a93">'+veg.variety+'</span>':''}${metaLine}</span><span class="master-list-item-badge ${hasRM?'':'empty'}">${hasRM?'有':'未'}</span>`;
    item.appendChild(row);
    const archiveCount=Object.values(segData.archived).filter(a=>a.cropId===veg.id).length;
    if(archiveCount>0){
      const archRow=document.createElement('div');
      archRow.style.cssText='margin-top:6px;padding-top:6px;border-top:0.5px solid var(--color-border-tertiary);display:flex;align-items:center;gap:5px;font-size:var(--fs-xs);color:var(--color-text-success);cursor:pointer';
      archRow.innerHTML=`<i class="ti ti-archive" style="font-size:13px"></i>過去の栽培記録 ${archiveCount}件<i class="ti ti-chevron-right" style="font-size:var(--fs-xs);margin-left:auto"></i>`;
      // master-recipes.js→archive.jsは(manage.js→add-veg.js経由で)循環importになるため、既存のwindow.openArchiveブリッジ経由で呼ぶ（循環回避のための恒久設計）
      archRow.addEventListener('click',e=>{e.stopPropagation();window.openArchive(veg.id);});
      item.appendChild(archRow);
    }
    item.addEventListener('click',()=>{navState.masterVeg=veg.id;renderMasterList();renderMasterDetail();showMasterView('detail');});el.appendChild(item);
  });
}

// 一覧画面⇄詳細画面の切替（スマホ専用のため左右分割ではなく階層で表示する）
export function showMasterView(view){
  navState.masterView=view;
  const layout=document.getElementById('master-layout');
  if(layout)layout.classList.toggle('view-detail',view==='detail');
  const addBtn=document.getElementById('btn-add-veg');if(addBtn)addBtn.style.display=(view==='list')?'':'none';
  if(view==='list'){const s=document.getElementById('master-toolbar-btns');if(s)s.style.display='none';}
  updateMasterBackBtn();
}

export function updateMasterBackBtn(){
  const btn=document.getElementById('btn-master-back');
  if(!btn)return;
  if(navState.masterView==='detail'){
    btn.innerHTML='<i class="ti ti-arrow-left" style="font-size:var(--fs-xs)"></i>一覧に戻る';
    btn.onclick=()=>{renderMasterList();showMasterView('list');};
  }else{
    btn.innerHTML='<i class="ti ti-arrow-left" style="font-size:var(--fs-xs)"></i>畑へ戻る';
    btn.onclick=()=>closeMaster();
  }
}

export function renderMasterDetail(){
  const col=document.getElementById('master-detail-col');
  col.innerHTML='<div class="master-detail-scroll" id="master-detail-scroll"></div>';
  const scroll=document.getElementById('master-detail-scroll');
  const veg=masterData.vegMaster[navState.masterVeg];
  if(!veg){scroll.innerHTML='<div class="master-detail-empty"><i class="ti ti-plant-2" style="font-size:24px;color:#9c9a93"></i>一覧から野菜を選択</div>';const s=document.getElementById('master-toolbar-btns');if(s)s.style.display='none';return;}
  const hdr=document.createElement('div');hdr.className='master-detail-header';hdr.innerHTML=`<span class="master-detail-icon">${vegIconHtml(veg,30)}</span><div><div class="master-detail-name">${veg.name}</div><div class="master-detail-sub">${veg.variety||'標準'} ／ ${veg.family||'科未設定'}</div></div>`;
  const growBlock=document.createElement('div');growBlock.classList.add('admin-only');growBlock.style.cssText='margin-bottom:12px;padding:10px 12px;border:0.5px solid var(--color-border-tertiary);border-radius:var(--border-radius-md);background:var(--color-background-secondary)';const growLabel=document.createElement('div');growLabel.style.cssText='font-size:var(--fs-xs);font-weight:500;color:var(--color-text-secondary);margin-bottom:8px';growLabel.textContent='栽培設定';const growRow=document.createElement('div');growRow.style.cssText='display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end';const growMethodWrap=document.createElement('div');growMethodWrap.style.cssText='display:flex;flex-direction:column;gap:3px;flex:1;min-width:120px';const growMethodLbl=document.createElement('div');growMethodLbl.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary)';growMethodLbl.textContent='育成方法';const growMethodSel=document.createElement('select');growMethodSel.style.cssText='font-size:var(--fs-sm);padding:5px 7px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary)';GROW_METHOD_OPTIONS.forEach(opt=>{const o=document.createElement('option');o.value=opt.v;o.textContent=opt.l;if((veg.growMethod||'seedling')===opt.v)o.selected=true;growMethodSel.appendChild(o);});if(!permCanEditFarm())growMethodSel.disabled=true;else growMethodSel.addEventListener('change',()=>{masterData.vegMaster[veg.id].growMethod=growMethodSel.value;renderMasterDetail();});growMethodWrap.append(growMethodLbl,growMethodSel);
  const seasonWrap=document.createElement('div');seasonWrap.style.cssText='display:flex;flex-direction:column;gap:3px;flex:1;min-width:120px';const seasonLbl=document.createElement('div');seasonLbl.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary)';seasonLbl.textContent='作期';const seasonSel=document.createElement('select');seasonSel.style.cssText='font-size:var(--fs-sm);padding:5px 7px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary)';const seasonNone=document.createElement('option');seasonNone.value='';seasonNone.textContent='— 指定なし —';seasonSel.appendChild(seasonNone);SEASON_OPTIONS.forEach(opt=>{const o=document.createElement('option');o.value=opt.v;o.textContent=opt.l;if((veg.season||'')===opt.v)o.selected=true;seasonSel.appendChild(o);});if(!permCanEditFarm())seasonSel.disabled=true;else seasonSel.addEventListener('change',()=>{masterData.vegMaster[veg.id].season=seasonSel.value;});seasonWrap.append(seasonLbl,seasonSel);
  const regionWrap=document.createElement('div');regionWrap.style.cssText='display:flex;flex-direction:column;gap:3px;flex:1;min-width:120px';const regionLbl=document.createElement('div');regionLbl.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary)';regionLbl.textContent='地域';const regionSel=document.createElement('select');regionSel.style.cssText='font-size:var(--fs-sm);padding:5px 7px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary)';const regionNone=document.createElement('option');regionNone.value='';regionNone.textContent='— 指定なし —';regionSel.appendChild(regionNone);REGION_OPTIONS.forEach(opt=>{const o=document.createElement('option');o.value=opt.v;o.textContent=opt.l;if((veg.region||'')===opt.v)o.selected=true;regionSel.appendChild(o);});if(!permCanEditFarm())regionSel.disabled=true;else regionSel.addEventListener('change',()=>{masterData.vegMaster[veg.id].region=regionSel.value;});regionWrap.append(regionLbl,regionSel);
  const refUrlWrap=document.createElement('div');refUrlWrap.style.cssText='display:flex;flex-direction:column;gap:3px;flex:2;min-width:160px';const refUrlLbl=document.createElement('div');refUrlLbl.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary)';refUrlLbl.innerHTML='<i class="ti ti-link" style="font-size:var(--fs-xs)"></i> 参考URL（AI生成に使用）';const refUrlIn=document.createElement('input');refUrlIn.type='url';refUrlIn.style.cssText='font-size:var(--fs-sm);padding:5px 7px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary);width:100%';refUrlIn.placeholder='https://...';refUrlIn.value=veg.referenceUrl||'';if(!permCanEditFarm())refUrlIn.readOnly=true;else refUrlIn.addEventListener('input',()=>{masterData.vegMaster[veg.id].referenceUrl=refUrlIn.value;});refUrlWrap.append(refUrlLbl,refUrlIn);growRow.append(growMethodWrap,seasonWrap,regionWrap,refUrlWrap);growBlock.append(growLabel,growRow);scroll.appendChild(growBlock);scroll.appendChild(buildRegionalScheduleBlock(veg));const familyBlock=document.createElement('div');familyBlock.style.cssText='margin-bottom:12px;padding:10px 12px;border:0.5px solid var(--color-border-tertiary);border-radius:var(--border-radius-md);background:var(--color-background-secondary)';const familyBlockLbl=document.createElement('div');familyBlockLbl.style.cssText='font-size:var(--fs-xs);font-weight:500;color:var(--color-text-secondary);margin-bottom:8px';familyBlockLbl.textContent='科';const familySel=document.createElement('select');familySel.style.cssText='font-size:var(--fs-sm);padding:5px 7px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary);width:100%;max-width:200px';const familyNone=document.createElement('option');familyNone.value='';familyNone.textContent='— 未設定 —';familySel.appendChild(familyNone);Object.keys(FAMILIES).forEach(f=>{const o=document.createElement('option');o.value=f;o.textContent=f;if((veg.family||'')===f)o.selected=true;familySel.appendChild(o);});if(!permCanEditFarm())familySel.disabled=true;else familySel.addEventListener('change',()=>{masterData.vegMaster[veg.id].family=familySel.value;const sub=hdr.querySelector('.master-detail-sub');if(sub)sub.textContent=`${veg.variety||'標準'} ／ ${familySel.value||'科未設定'}`;});familyBlock.append(familyBlockLbl,familySel);scroll.appendChild(familyBlock);
  const cmpGroupBlock=document.createElement('div');cmpGroupBlock.style.cssText='margin-bottom:12px;padding:10px 12px;border:0.5px solid var(--color-border-tertiary);border-radius:var(--border-radius-md);background:var(--color-background-secondary)';
  const cmpGroupLbl=document.createElement('div');cmpGroupLbl.style.cssText='font-size:var(--fs-xs);font-weight:500;color:var(--color-text-secondary);margin-bottom:4px';cmpGroupLbl.textContent='比較グループ';
  const cmpGroupDesc=document.createElement('div');cmpGroupDesc.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:8px';cmpGroupDesc.textContent='週別収穫比較グラフで「同じ野菜」として扱う単位です。品種が違っても同じグループにすると一緒に比較できます。';
  const CMP_GROUP_NEW='__new__';
  const cmpGroupSel=document.createElement('select');cmpGroupSel.style.cssText='font-size:var(--fs-sm);padding:5px 7px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary);width:100%;max-width:240px';
  const cmpGroupNone=document.createElement('option');cmpGroupNone.value='';cmpGroupNone.textContent='グループ化しない（このレシピ単独）';cmpGroupSel.appendChild(cmpGroupNone);
  [...new Set(Object.values(masterData.vegMaster).map(v=>v.compareGroup).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ja')).forEach(g=>{const o=document.createElement('option');o.value=g;o.textContent=g;cmpGroupSel.appendChild(o);});
  const cmpGroupAddNew=document.createElement('option');cmpGroupAddNew.value=CMP_GROUP_NEW;cmpGroupAddNew.textContent='＋ 新しいグループを作成';cmpGroupSel.appendChild(cmpGroupAddNew);
  cmpGroupSel.value=veg.compareGroup||'';
  if(!permCanEditFarm())cmpGroupSel.disabled=true;
  else cmpGroupSel.addEventListener('change',()=>{
    if(cmpGroupSel.value===CMP_GROUP_NEW){
      showTextPromptDialog('新しい比較グループ名','例: トマト',name=>{
        const trimmed=(name||'').trim();
        if(!trimmed){cmpGroupSel.value=veg.compareGroup||'';return;}
        masterData.vegMaster[veg.id].compareGroup=trimmed;saveLS();renderMasterDetail();
      },()=>{cmpGroupSel.value=veg.compareGroup||'';});
      return;
    }
    if(cmpGroupSel.value)masterData.vegMaster[veg.id].compareGroup=cmpGroupSel.value;
    else delete masterData.vegMaster[veg.id].compareGroup;
    saveLS();
  });
  cmpGroupBlock.append(cmpGroupLbl,cmpGroupDesc,cmpGroupSel);scroll.appendChild(cmpGroupBlock);
  const aiBanner=document.createElement('div');aiBanner.className='ai-banner';aiBanner.style.margin='0 0 12px';const hasRM=veg.phases&&veg.phases.length>0;
  if(permState.isAdmin){aiBanner.innerHTML=`<div class="ai-banner-text">${hasRM?'工程表・基礎情報が生成済みです。再生成で上書きできます。':'工程表と基礎情報がありません。AIで自動生成できます。'}</div><button class="btn-ai" id="btn-ai-gen"><i class="ti ti-sparkles"></i>${hasRM?'再生成':'AIで生成'}</button>`;aiBanner.querySelector('#btn-ai-gen').addEventListener('click',()=>aiGenerate(veg.id));scroll.append(hdr,aiBanner);}else{scroll.appendChild(hdr);}
  // タブバー（基礎知識 / 工程表）
  // end_userで basicInfo がない場合（手入力レシピ）は基礎知識タブを非表示
  // 基礎知識タブは、監修者は常に表示（空の状態から書き込むため）。
  // end_userは basicInfo が存在する場合のみ表示する。end_userの手入力レシピには
  // basicInfoが無いため非表示になる（購入・転写したレシピはAI生成済みなので表示される）。
  const showBasicTab=permCanEditFarm()||permState.isSupervisor||(veg.basicInfo&&Object.keys(veg.basicInfo).length>0);
  if(!showBasicTab&&navState.masterTab==='basic')navState.masterTab='roadmap';
  const tabBar=document.createElement('div');tabBar.className='tab-bar';tabBar.style.margin='0 0 12px';
  const tabDefs=showBasicTab?[{id:'basic',label:'基礎知識',icon:'ti-info-circle'},{id:'roadmap',label:'工程表',icon:'ti-road'}]:[{id:'roadmap',label:'工程表',icon:'ti-road'}];
  tabDefs.forEach(t=>{
    const btn=document.createElement('div');btn.className='tab-btn'+(navState.masterTab===t.id?' active':'');
    btn.innerHTML=`<i class="ti ${t.icon}" style="font-size:var(--fs-sm)"></i>${t.label}`;
    btn.addEventListener('click',()=>{navState.masterTab=t.id;renderMasterDetail();});
    tabBar.appendChild(btn);
  });
  scroll.appendChild(tabBar);
  if(navState.masterTab==='basic'){
    // 基礎情報タブ
    const canEdit=permCanEditFarm();
    if(!veg.basicInfo){
      if(canEdit){masterData.vegMaster[veg.id].basicInfo={};}
      else{const emp=document.createElement('div');emp.style.cssText='text-align:center;padding:40px 20px;color:var(--color-text-tertiary);font-size:var(--fs-sm)';emp.innerHTML='<i class="ti ti-sparkles" style="font-size:28px;display:block;margin-bottom:8px"></i>AIで生成すると基礎知識が表示されます';scroll.appendChild(emp);renderMasterSaveBar(col,veg);return;}
    }
    const bi=veg.basicInfo;
    function biField(label,key,subkey,multiline){
      const wrap=document.createElement('div');wrap.style.cssText='margin-bottom:10px';
      const lbl=document.createElement('div');lbl.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:3px';lbl.textContent=label;
      const val=subkey?(bi[key]&&bi[key][subkey])||'':(bi[key]||'');
      let inp;
      if(multiline){inp=document.createElement('textarea');inp.style.cssText='width:100%;font-size:var(--fs-sm);padding:6px 8px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary);resize:vertical;min-height:60px;box-sizing:border-box';inp.rows=2;}
      else{inp=document.createElement('input');inp.type='text';inp.style.cssText='width:100%;font-size:var(--fs-sm);padding:6px 8px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary);box-sizing:border-box';}
      inp.value=val;inp.readOnly=!canEdit;
      if(canEdit)inp.addEventListener('input',()=>{if(!masterData.vegMaster[veg.id].basicInfo)masterData.vegMaster[veg.id].basicInfo={};if(subkey){if(!masterData.vegMaster[veg.id].basicInfo[key])masterData.vegMaster[veg.id].basicInfo[key]={};masterData.vegMaster[veg.id].basicInfo[key][subkey]=inp.value;}else{masterData.vegMaster[veg.id].basicInfo[key]=inp.value;}});
      wrap.append(lbl,inp);return wrap;
    }
    function biSection(title,icon){const s=document.createElement('div');s.style.cssText='margin-bottom:14px';const h=document.createElement('div');h.style.cssText='font-size:var(--fs-sm);font-weight:700;color:var(--color-text-secondary);margin-bottom:8px;display:flex;align-items:center;gap:5px;border-bottom:1px solid var(--color-border-tertiary);padding-bottom:4px';h.innerHTML=`<i class="ti ${icon}" style="font-size:var(--fs-base)"></i>${title}`;s.appendChild(h);return s;}
    const s1=biSection('基本情報','ti-info-circle');
    s1.append(biField('サイズ','size',null,false),biField('収穫目安','yieldPerPlant',null,false),biField('適正pH','soilPH',null,false),biField('根の深さ','rootDepth',null,false));
    scroll.appendChild(s1);
    const s2=biSection('育成時期の目安','ti-calendar');
    [['土づくり','soilPrep'],['蒔きどき','sowing'],['定植時期','planting'],['第一花','firstFlower'],['収穫時期','harvest']].forEach(([label,key])=>s2.appendChild(biField(label,'seasons',key,false)));
    scroll.appendChild(s2);
    const s3=biSection('発芽・生育特性','ti-seedling');
    s3.append(biField('発芽適温','germinationTemp',null,false),biField('積算気温','germinationAccumulatedTemp',null,false),biField('光への反応','lightPreference',null,false),biField('酸素の好み','oxygenNeeds',null,false),biField('休眠','dormancy',null,false),biField('光周性','photoperiod',null,false));
    scroll.appendChild(s3);
    const s4=biSection('環境への耐性','ti-thermometer');
    s4.append(biField('耐寒性','coldTolerance',null,false),biField('耐暑性','heatTolerance',null,false),biField('耐乾性','droughtTolerance',null,false),biField('耐湿性','wetTolerance',null,false),biField('耐病虫性','pestResistance',null,false));
    scroll.appendChild(s4);
    const s5=biSection('栽培ポイント','ti-tool');
    s5.append(biField('連作障害','continuousCropping',null,true),biField('受粉','pollination',null,false));
    scroll.appendChild(s5);
    // 病気・害虫
    const s6=biSection('病気・害虫と対策','ti-bug');
    function renderDiseaseSection(){
      s6.querySelectorAll('.disease-card,.disease-add-row').forEach(el=>el.remove());
      function diseaseBlock(typeKey,typeLabel){
        if(!masterData.vegMaster[veg.id].basicInfo[typeKey])masterData.vegMaster[veg.id].basicInfo[typeKey]=[];
        const items=masterData.vegMaster[veg.id].basicInfo[typeKey];
        const badgeStyle=typeLabel==='病気'?'background:#FAECE7;color:#993C1D':'background:#FFF3E0;color:#92600B';
        items.forEach((item,idx)=>{
          const card=document.createElement('div');card.className='disease-card';card.style.cssText='border:0.5px solid var(--color-border-secondary);border-radius:8px;padding:8px 10px;margin-bottom:8px;background:var(--color-background-primary);position:relative';
          const topRow=document.createElement('div');topRow.style.cssText='display:flex;align-items:center;justify-content:space-between;margin-bottom:6px';
          const badge=document.createElement('div');badge.style.cssText='font-size:var(--fs-xs);padding:1px 6px;border-radius:99px;'+badgeStyle;badge.textContent=typeLabel;
          topRow.appendChild(badge);
          if(canEdit){
            const upBtn=document.createElement('button');upBtn.innerHTML='<i class="ti ti-chevron-up" style="font-size:var(--fs-xs)"></i>';upBtn.style.cssText='background:none;border:none;cursor:pointer;color:var(--color-text-tertiary);padding:2px';upBtn.addEventListener('click',()=>{if(idx===0)return;const arr=masterData.vegMaster[veg.id].basicInfo[typeKey];[arr[idx-1],arr[idx]]=[arr[idx],arr[idx-1]];renderDiseaseSection();});
            const downBtn=document.createElement('button');downBtn.innerHTML='<i class="ti ti-chevron-down" style="font-size:var(--fs-xs)"></i>';downBtn.style.cssText='background:none;border:none;cursor:pointer;color:var(--color-text-tertiary);padding:2px';downBtn.addEventListener('click',()=>{const arr=masterData.vegMaster[veg.id].basicInfo[typeKey];if(idx>=arr.length-1)return;[arr[idx],arr[idx+1]]=[arr[idx+1],arr[idx]];renderDiseaseSection();});
            const delBtn=document.createElement('button');delBtn.innerHTML='<i class="ti ti-x" style="font-size:var(--fs-xs)"></i>';delBtn.style.cssText='background:none;border:none;cursor:pointer;color:var(--color-text-tertiary);padding:2px';delBtn.addEventListener('click',()=>{masterData.vegMaster[veg.id].basicInfo[typeKey].splice(idx,1);renderDiseaseSection();});
            topRow.append(upBtn,downBtn,delBtn);
          }
          card.appendChild(topRow);
          function cardField(label,key2){
            const w=document.createElement('div');w.style.cssText='margin-bottom:6px';
            const l=document.createElement('div');l.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:2px';l.textContent=label;
            const inp=document.createElement('input');inp.type='text';inp.style.cssText='width:100%;font-size:var(--fs-sm);padding:4px 7px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary);box-sizing:border-box';
            inp.value=item[key2]||'';inp.readOnly=!canEdit;
            if(canEdit)inp.addEventListener('input',()=>{masterData.vegMaster[veg.id].basicInfo[typeKey][idx][key2]=inp.value;});
            w.append(l,inp);return w;
          }
          card.append(cardField('名前','name'),cardField('症状','symptoms'),cardField('対策','treatment'));
          s6.appendChild(card);
        });
      }
      diseaseBlock('diseases','病気');
      diseaseBlock('pests','害虫');
      if(!(bi.diseases&&bi.diseases.length)&&!(bi.pests&&bi.pests.length)){const emp=document.createElement('div');emp.className='disease-card';emp.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary);padding:4px 0 8px';emp.textContent='データがありません。';s6.appendChild(emp);}
      if(canEdit){
        const addRow=document.createElement('div');addRow.className='disease-add-row';addRow.style.cssText='display:flex;gap:8px;margin-top:4px';
        ['病気','害虫'].forEach(label=>{
          const typeKey=label==='病気'?'diseases':'pests';
          const btn=document.createElement('button');btn.className='master-add-task-btn';btn.innerHTML=`<i class="ti ti-plus" style="font-size:var(--fs-xs)"></i>${label}を追加`;
          btn.addEventListener('click',()=>{if(!masterData.vegMaster[veg.id].basicInfo[typeKey])masterData.vegMaster[veg.id].basicInfo[typeKey]=[];masterData.vegMaster[veg.id].basicInfo[typeKey].push({name:'',symptoms:'',treatment:''});renderDiseaseSection();});
          addRow.appendChild(btn);
        });
        s6.appendChild(addRow);
      }
    }
    renderDiseaseSection();
    scroll.appendChild(s6);
  } else {
    // 工程表タブ
    if(!hasRM){const emp=document.createElement('div');emp.style.cssText='font-size:var(--fs-xs);color:#9c9a93;padding:12px 0;text-align:center';emp.textContent='工程表を生成すると編集できます';scroll.appendChild(emp);renderMasterSaveBar(col,veg);return;}
    const hint=document.createElement('div');hint.style.cssText='font-size:var(--fs-xs);color:var(--color-text-secondary);background:var(--color-background-secondary);border-radius:var(--border-radius-md);padding:8px 12px;margin-bottom:10px;line-height:1.6';
    const _gm2=veg.growMethod||'seedling';const _isSeed2=_gm2==='seed_pot'||_gm2==='seed_ground';
    hint.textContent=_isSeed2?'日数は種まき（播種）を0日とした目安です。工程表で種まきの実施日/予定日を記録すると、それを基準に各タスクのスケジュールが自動計算されます。':'日数は苗を植えた日（定植）を0日とした目安です。工程表で定植の実施日/予定日を記録すると、それを基準に各タスクのスケジュールが自動計算されます。';
    scroll.appendChild(hint);
    veg.phases.forEach((phase,pi)=>{
      const pb=document.createElement('div');pb.className='master-phase-block';const ph=document.createElement('div');ph.className='master-phase-header';ph.innerHTML=`<div class="phase-radio active" style="flex-shrink:0"></div><span class="master-phase-label">${phase.name}${phase.period?'（'+phase.period+'）':''}</span>`;pb.appendChild(ph);
      phase.tasks.forEach((task,ti)=>{
        const tr=document.createElement('div');tr.className='master-task-row';const th=document.createElement('div');th.className='master-task-header';
        const nameIn=document.createElement('input');nameIn.type='text';nameIn.className='master-task-name-input';nameIn.value=task.name;nameIn.placeholder='タスク名';
        const dayIn=document.createElement('input');dayIn.type='number';dayIn.className='master-task-day-input';dayIn.value=task.day;const dayLbl=document.createElement('span');dayLbl.style.cssText='font-size:var(--fs-xs);color:#9c9a93';dayLbl.textContent='日';
        const upBtn=document.createElement('button');upBtn.className='master-task-del';upBtn.innerHTML='<i class="ti ti-chevron-up" style="font-size:var(--fs-sm)"></i>';upBtn.title='上へ';
        const downBtn=document.createElement('button');downBtn.className='master-task-del';downBtn.innerHTML='<i class="ti ti-chevron-down" style="font-size:var(--fs-sm)"></i>';downBtn.title='下へ';
        const delBtn=document.createElement('button');delBtn.className='master-task-del';delBtn.innerHTML='<i class="ti ti-x" style="font-size:var(--fs-sm)"></i>';th.append(nameIn,dayIn,dayLbl,upBtn,downBtn,delBtn);
        const tbody=document.createElement('div');tbody.className='master-task-body';const memoLbl=document.createElement('div');memoLbl.className='master-task-label';memoLbl.textContent='作業メモ';const memoIn=document.createElement('textarea');memoIn.className='master-task-memo';memoIn.placeholder='作業内容の補足';memoIn.value=task.memo||'';const urlLbl=document.createElement('div');urlLbl.className='master-task-label';urlLbl.innerHTML='<i class="ti ti-brand-youtube" style="font-size:var(--fs-xs);margin-right:2px"></i>参考動画URL';const urlIn=document.createElement('input');urlIn.type='url';urlIn.className='master-task-url';urlIn.placeholder='https://...';urlIn.value=task.url||'';
        tbody.append(memoLbl,memoIn,urlLbl,urlIn);tr.append(th,tbody);pb.appendChild(tr);
        if(!permRequireSupervisor()){nameIn.readOnly=true;dayIn.readOnly=true;memoIn.readOnly=true;urlIn.readOnly=true;upBtn.style.display='none';downBtn.style.display='none';delBtn.style.display='none';}else{
          const inUse=Object.values(gridState.cells).some(c=>c.crop===veg.id);
          nameIn.addEventListener('input',()=>{masterData.vegMaster[veg.id].phases[pi].tasks[ti].name=nameIn.value;});
          dayIn.addEventListener('input',()=>{masterData.vegMaster[veg.id].phases[pi].tasks[ti].day=parseInt(dayIn.value)||0;});
          memoIn.addEventListener('input',()=>{masterData.vegMaster[veg.id].phases[pi].tasks[ti].memo=memoIn.value;});
          urlIn.addEventListener('input',()=>{masterData.vegMaster[veg.id].phases[pi].tasks[ti].url=urlIn.value;});
          upBtn.addEventListener('click',()=>{if(ti===0)return;const tasks=masterData.vegMaster[veg.id].phases[pi].tasks;[tasks[ti-1],tasks[ti]]=[tasks[ti],tasks[ti-1]];saveLS();renderMasterDetail();});
          downBtn.addEventListener('click',()=>{const tasks=masterData.vegMaster[veg.id].phases[pi].tasks;if(ti>=tasks.length-1)return;[tasks[ti],tasks[ti+1]]=[tasks[ti+1],tasks[ti]];saveLS();renderMasterDetail();});
          delBtn.addEventListener('click',()=>{
            const doDelete=()=>{masterData.vegMaster[veg.id].phases[pi].tasks.splice(ti,1);saveLS();renderMasterDetail();};
            if(inUse){showConfirm(`このタスクを削除すると、この野菜を使用中の栽培区画の記録が参照できなくなる場合があります。\n削除してよろしいですか？`,doDelete);return;}
            doDelete();
          });
        }
      });
      const addTaskBtn=document.createElement('button');addTaskBtn.className='master-add-task-btn';addTaskBtn.innerHTML='<i class="ti ti-plus" style="font-size:var(--fs-xs)"></i>タスクを追加';addTaskBtn.classList.add('supervisor-only');if(permState.isSupervisor){addTaskBtn.addEventListener('click',()=>{masterData.vegMaster[veg.id].phases[pi].tasks.push({id:`t_${Date.now()}`,name:'',desc:'',day:0,memo:'',url:''});renderMasterDetail();});}
      const addPestBtn=document.createElement('button');addPestBtn.className='master-add-task-btn';addPestBtn.style.cssText='color:#92400e;border-color:#f59e0b';addPestBtn.innerHTML='<i class="ti ti-bug" style="font-size:var(--fs-xs)"></i>病害虫チェックを追加';addPestBtn.classList.add('supervisor-only');if(permState.isSupervisor){addPestBtn.addEventListener('click',()=>{masterData.vegMaster[veg.id].phases[pi].tasks.push({id:`t_${Date.now()}`,name:'',desc:'',day:0,memo:'',url:'',type:'pest'});renderMasterDetail();});}
      const btnRow=document.createElement('div');btnRow.style.cssText='display:flex;gap:6px;flex-wrap:wrap';btnRow.append(addTaskBtn,addPestBtn);pb.appendChild(btnRow);scroll.appendChild(pb);
    });
  }
  renderMasterSaveBar(col,veg);
}

export function renderMasterSaveBar(col,veg){
  const slot=document.getElementById('master-toolbar-btns');
  if(!slot)return;
  slot.innerHTML='';
  if(!permCanEditFarm()){slot.style.display='none';return;}
  const delBtn=document.createElement('button');delBtn.className='btn-delete-master';delBtn.innerHTML='<i class="ti ti-trash" style="font-size:var(--fs-sm)"></i>削除';delBtn.addEventListener('click',()=>{const usedCells=Object.values(gridState.cells).filter(c=>c&&c.crop===veg.id);if(usedCells.length>0){showAlert(`「${veg.name}」は現在${usedCells.length}つの栽培区画で使用中のため削除できません。\n栽培区画の管理画面から野菜を外すか、栽培区画を削除してから再度お試しください。`);return;}showConfirm(`「${veg.name}」をレシピから削除しますか？`,()=>{delete masterData.vegMaster[veg.id];navState.masterVeg=null;saveLS();renderMasterList();renderMasterDetail();showMasterView('list');});});
  const saveBtn=document.createElement('button');saveBtn.className='btn-save-master';saveBtn.innerHTML='<i class="ti ti-device-floppy"></i>保存';saveBtn.addEventListener('click',()=>{saveLS();if(addVegState.fromReg){addVegState.fromReg=false;saveBtn.textContent='完了';setTimeout(()=>{closeMaster();populateCropSelect();/** @type {HTMLSelectElement} */ (document.getElementById('dlg-crop')).value=navState.masterVeg||'';/** @type {HTMLButtonElement} */ (document.getElementById('dlg-save')).disabled=!navState.masterVeg;document.getElementById('dlg-register').style.display='flex';},1200);}else{saveBtn.textContent='完了';setTimeout(()=>closeMaster(),1200);}});
  slot.append(delBtn,saveBtn);slot.style.display='flex';
}

const SUPABASE_FUNCTION_URL='https://rkubnugczjlsxskomknm.supabase.co/functions/v1/generate-roadmap';

// 個人版(ログイン無し)の暫定策: 管理キーを端末ごとに1回入力してlocalStorageに保存する。
// マーケット版(ログイン中)はJWTで認証するため管理キーは使わない。マーケット版へ移行したら捨てる。
const ADMIN_GEN_KEY_LS='hatake_admin_gen_key';

export async function aiGenerate(vegId){
  const veg=masterData.vegMaster[vegId];if(!veg)return;
  if(!marketAuth.accessToken&&!localStorage.getItem(ADMIN_GEN_KEY_LS)){
    showTextPromptDialog('AI生成の管理キーを入力','管理キー',key=>{
      const k=(key||'').trim();
      if(!k)return;
      localStorage.setItem(ADMIN_GEN_KEY_LS,k);
      aiGenerate(vegId);
    });
    return;
  }
  const vegKey=getVegKey(veg);
  const inUse=Object.values(gridState.cells).some(c=>c.crop===vegId);
  const doGenerate=async()=>{
    const btn=/** @type {HTMLButtonElement|null} */ (document.getElementById('btn-ai-gen'));
    if(btn){btn.disabled=true;btn.innerHTML='<i class="ti ti-loader-2"></i>生成中...';}
    try{
      const res=await fetch(SUPABASE_FUNCTION_URL,{
        method:'POST',
        headers:marketAuth.accessToken
          ?{'Content-Type':'application/json','apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+marketAuth.accessToken}
          :{'Content-Type':'application/json','apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+SUPABASE_ANON_KEY,'x-admin-key':localStorage.getItem(ADMIN_GEN_KEY_LS)||''},
        body:JSON.stringify({
          vegName:veg.name,
          family:veg.family||'',
          growMethod:veg.growMethod||'seedling',
          season:veg.season||'',
          region:veg.region||'',
          referenceUrl:veg.referenceUrl||'',
          vegKey:vegKey||undefined
        })
      });
      if(!res.ok){
        const e=await res.json().catch(()=>({}));
        // 管理キーが誤り/変更された場合は保存済みキーを消し、次回あらためて入力を促す
        if(res.status===401&&!marketAuth.accessToken)localStorage.removeItem(ADMIN_GEN_KEY_LS);
        throw new Error(e.error||'生成に失敗しました');
      }
      const data=await res.json();
      if(!data.phases||!data.phases.length)throw new Error('工程表データが空です');
      data.phases.forEach((p,pi)=>{
        p.id=`p${pi+1}`;
        p.tasks.forEach((t,ti)=>{t.id=`t_${pi+1}_${ti+1}_${Math.random().toString(36).slice(2,5)}`;});
      });
      masterData.vegMaster[vegId].phases=data.phases;
      if(data.basicInfo)masterData.vegMaster[vegId].basicInfo=data.basicInfo;
      saveLS();renderMasterDetail();
      const basicInfoMsg=data.basicInfoSource==='existing'
        ?`基礎知識は「${veg.name}」の既存の初期値を使用しました（このレシピ内で自由に編集できます）。`
        :vegKey
          ?`基礎知識は「${veg.name}」として新規生成し、この品種の初期値として保存しました。`
          :`基礎知識は「${veg.name}」として新規生成しました（種別が無いため初期値としては保存していません）。`;
      showAlert(`「${veg.name}」の工程表をAIで生成しました！\n${basicInfoMsg}`);
    }catch(e){
      showAlert(`工程表の生成に失敗しました。（${e.message}）`);
    }finally{
      if(btn){btn.disabled=false;btn.innerHTML='<i class="ti ti-sparkles"></i>再生成';}
    }
  };
  if(inUse){showConfirm(`「${veg.name}」は栽培区画に登録されています。\n工程表を再生成するとタスクの記録（チェック済み）がリセットされます。\n再生成してよろしいですか？`,doGenerate);return;}
  doGenerate();
}
