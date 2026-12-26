// @ts-check
// ===== 基礎知識タブ =====
import { vegIconHtml, getVegKey } from './helpers.js';
import { renderRegionalSchedule } from './regional-schedule.js';
import { farmMeta } from './state.js';
import { getVegMaster } from './veg-master.js';

/** 基礎知識はマスタ(published)の項目だけを表示する(TSK-82)。
 * 手元に持つ古いAI生成の basicInfo は使わない(2026-12-15 決定)。マスタに行が無い・取得に失敗した(圏外など)場合は、空の案内を出す
 * @param {any} veg @returns {{bi:any, veg:any, fromMaster:boolean}} bi=表示に使う基礎知識(無ければnull)、fromMaster=マスタの行を使ったか、veg=栽培カレンダー用(マスタの regional_schedule があれば差し替え) */
function resolveBasicInfo(veg){
  const master=getVegMaster(getVegKey(veg));
  const mb=master&&master.basicInfo;
  if(!mb)return {bi:null,veg,fromMaster:false};
  const bi={...mb};
  // 栽培カレンダーは、マスタのものがあればそれ、無くてマスタに時期(seasons)があれば手元の古いカレンダーを使わず時期の文章を出す(マスタ優先)
  if(master.regionalSchedule)return {bi,veg:{...veg,regionalSchedule:master.regionalSchedule},fromMaster:true};
  if(mb.seasons)return {bi,veg:{...veg,regionalSchedule:null},fromMaster:true};
  return {bi,veg,fromMaster:true};
}
export function youtubeVideoId(url){
  if(!url)return null;
  const m=url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return m?m[1]:null;
}
/** 「YouTubeで見る」のリンク先。開始位置などを保つため登録されたURLをそのまま使う。
 * YouTubeのhttp(s)のURLとして読めない値は、動画IDから組み直す
 * @param {string} url @param {string} id @returns {string} */
export function youtubeWatchUrl(url,id){
  const s=url.trim();
  try{
    const u=new URL(/^[a-z][a-z0-9+.-]*:/i.test(s)?s:'https://'+s);
    if(/^https?:$/.test(u.protocol)&&/(^|\.)(youtube\.com|youtu\.be)$/.test(u.hostname))return u.href;
  }catch{}
  return 'https://www.youtube.com/watch?v='+id;
}
export function renderBasicTab(el,veg){
  const heading=document.createElement('div');heading.className='progress-wrap';heading.innerHTML=`<div class="progress-label"><div class="progress-title">${veg?vegIconHtml(veg,18):''} ${veg?veg.name:'不明'} 基礎知識</div></div>`;el.appendChild(heading);
  const wrap=document.createElement('div');wrap.style.cssText='padding:12px 10px';
  const ytId=youtubeVideoId(veg&&veg.referenceUrl);
  if(ytId){
    const frame=document.createElement('div');frame.style.cssText='margin-bottom:8px;border-radius:10px;overflow:hidden;aspect-ratio:16/9;background:#000';
    frame.innerHTML=`<iframe src="https://www.youtube.com/embed/${ytId}" style="width:100%;height:100%;border:none" allowfullscreen loading="lazy"></iframe>`;
    wrap.appendChild(frame);
    const link=document.createElement('a');link.className='btn';link.href=youtubeWatchUrl(veg.referenceUrl,ytId);link.target='_blank';link.rel='noopener';
    link.style.cssText='width:100%;padding:8px;margin-bottom:16px;text-decoration:none';
    link.innerHTML='<i class="ti ti-brand-youtube"></i>YouTubeで見る';
    wrap.appendChild(link);
  }
  const resolved=resolveBasicInfo(veg);
  const bi=resolved.bi;
  const vegName=(veg&&veg.name)||'';
  veg=resolved.veg; // 以降の栽培カレンダー表示はマスタの regional_schedule を優先
  if(!bi){
    const empty=document.createElement('div');
    empty.style.cssText='text-align:center;padding:40px 20px;color:var(--color-text-tertiary);font-size:var(--fs-base)';
    empty.innerHTML='<i class="ti ti-plant" style="font-size:32px;display:block;margin-bottom:8px"></i>この野菜の基礎知識は<br>整備中です';
    wrap.appendChild(empty);el.appendChild(wrap);return;
  }

  const note=document.createElement('div');note.style.cssText='font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:12px';note.textContent='目安です。地域・年・品種によって変わります。';wrap.appendChild(note);

  function section(title,icon){
    const s=document.createElement('div');s.style.cssText='margin-bottom:16px';
    const h=document.createElement('div');h.style.cssText='font-size:var(--fs-sm);font-weight:700;color:var(--color-text-secondary);margin-bottom:8px;display:flex;align-items:center;gap:5px;border-bottom:1px solid var(--color-border-tertiary);padding-bottom:4px';
    h.innerHTML=`<i class="ti ${icon}" style="font-size:var(--fs-base)"></i>${title}`;s.appendChild(h);return s;
  }
  function row(label,value){
    const r=document.createElement('div');r.style.cssText='display:flex;gap:8px;margin-bottom:6px;font-size:var(--fs-sm);align-items:flex-start';
    const l=document.createElement('div');l.style.cssText='min-width:100px;color:var(--color-text-tertiary);flex-shrink:0;font-size:var(--fs-xs);padding-top:1px';l.textContent=label;
    const v=document.createElement('div');v.style.cssText='color:var(--color-text-primary);line-height:1.5;flex:1';v.textContent=value||'—';
    r.append(l,v);return r;
  }

  // 基本情報
  const s1=section('基本情報','ti-info-circle');
  // 科・学名・食用部位はマスタ(事実情報)を優先。科はマスタに無ければ野菜側の値
  const family=bi.family||(veg&&veg.family);
  if(family)s1.appendChild(row('科',family));
  if(bi.scientificName)s1.appendChild(row('学名',bi.scientificName));
  if(bi.edibleParts)s1.appendChild(row('食用部位',bi.edibleParts));
  if(bi.size)s1.appendChild(row('サイズ',bi.size));
  if(bi.yieldPerPlant)s1.appendChild(row('収穫目安',bi.yieldPerPlant));
  if(bi.soilPH)s1.appendChild(row('適正pH',bi.soilPH));
  if(bi.rootDepth)s1.appendChild(row('根の深さ',bi.rootDepth));
  if(s1.children.length>1)wrap.appendChild(s1);

  // 育成時期：地域別の栽培カレンダー（regionalSchedule）があればそれを、無ければ従来の自由文(seasons)を表示する。
  // カレンダーは幅の計測にDOM接続が要るため、ホストだけ用意してel.appendChild(wrap)の後で描画する
  let calHost=null;
  if(veg&&veg.regionalSchedule&&veg.regionalSchedule[farmMeta.region]){
    const s2=section('育成時期の目安','ti-calendar');
    calHost=document.createElement('div');s2.appendChild(calHost);
    if(bi.seasons&&bi.seasons.firstFlower){ // カレンダーに無い項目だけ補う。上の詳細リストとの間は見出し下と同じ8pxを空ける
      const ff=row('第一花',bi.seasons.firstFlower);ff.style.marginTop='8px';s2.appendChild(ff);
    }
    wrap.appendChild(s2);
  }else if(bi.seasons){
    const s2=section('育成時期の目安','ti-calendar');
    const seas=[['土づくり','soilPrep'],['蒔きどき','sowing'],['定植時期','planting'],['第一花','firstFlower'],['収穫時期','harvest']];
    seas.forEach(([label,key])=>{if(bi.seasons[key])s2.appendChild(row(label,bi.seasons[key]));});
    wrap.appendChild(s2);
  }

  // 発芽・生育特性
  const s3=section('発芽・生育特性','ti-seedling');
  if(bi.germinationTemp)s3.appendChild(row('発芽適温',bi.germinationTemp));
  if(bi.sproutingTemp)s3.appendChild(row('萌芽・生育適温',bi.sproutingTemp));
  if(bi.germinationAccumulatedTemp)s3.appendChild(row('積算気温',bi.germinationAccumulatedTemp));
  if(bi.lightPreference)s3.appendChild(row('光への反応',bi.lightPreference));
  if(bi.greening)s3.appendChild(row('緑化',bi.greening));
  if(bi.oxygenNeeds)s3.appendChild(row('酸素の好み',bi.oxygenNeeds));
  if(bi.seedTuberDormancy)s3.appendChild(row('種いもの休眠',bi.seedTuberDormancy));
  if(bi.dormancy)s3.appendChild(row('休眠',bi.dormancy));
  if(bi.photoperiod)s3.appendChild(row('光周性',bi.photoperiod));
  if(s3.children.length>1)wrap.appendChild(s3);

  // 耐性
  const s4=section('環境への耐性','ti-thermometer');
  if(bi.coldTolerance)s4.appendChild(row('耐寒性',bi.coldTolerance));
  if(bi.heatTolerance)s4.appendChild(row('耐暑性',bi.heatTolerance));
  if(bi.droughtTolerance)s4.appendChild(row('耐乾性',bi.droughtTolerance));
  if(bi.wetTolerance)s4.appendChild(row('耐湿性',bi.wetTolerance));
  if(bi.pestResistance)s4.appendChild(row('耐病虫性',bi.pestResistance));
  if(s4.children.length>1)wrap.appendChild(s4);

  // 栽培ポイント
  const s5=section('栽培ポイント','ti-tool');
  if(bi.seedTuberPreparation)s5.appendChild(row('種いもの準備',bi.seedTuberPreparation));
  if(bi.seedlingQuality)s5.appendChild(row('定植する苗',bi.seedlingQuality));
  if(bi.plantingTiming)s5.appendChild(row('定植時期',bi.plantingTiming));
  if(bi.plantingDepthAndSpacing)s5.appendChild(row('植え付け',bi.plantingDepthAndSpacing));
  if(bi.hillingAndSprouting)s5.appendChild(row('芽かき・土寄せ',bi.hillingAndSprouting));
  if(bi.continuousCropping)s5.appendChild(row('連作障害',bi.continuousCropping));
  if(bi.harvestSigns)s5.appendChild(row('収穫の目安',bi.harvestSigns));
  if(bi.pollination)s5.appendChild(row('受粉',bi.pollination));
  if(bi.fruitThinning)s5.appendChild(row('着果数',bi.fruitThinning));
  if(bi.methods&&bi.methods.length){
    const mv=document.createElement('div');mv.style.cssText='display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px';
    bi.methods.forEach(m=>{const chip=document.createElement('div');chip.style.cssText='font-size:var(--fs-xs);padding:2px 8px;border-radius:99px;background:var(--color-background-tertiary);color:var(--color-text-secondary)';chip.textContent=m;mv.appendChild(chip);});
    const rr=document.createElement('div');rr.style.cssText='display:flex;gap:8px;margin-bottom:6px;font-size:var(--fs-sm);align-items:flex-start';
    const ll=document.createElement('div');ll.style.cssText='min-width:100px;color:var(--color-text-tertiary);flex-shrink:0;font-size:var(--fs-xs);padding-top:2px';ll.textContent='育成方法';
    rr.append(ll,mv);s5.appendChild(rr);
  }
  if(bi.materials&&bi.materials.length){
    const mv=document.createElement('div');mv.style.cssText='display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px';
    bi.materials.forEach(m=>{const chip=document.createElement('div');chip.style.cssText='font-size:var(--fs-xs);padding:2px 8px;border-radius:99px;background:#E8F4FE;color:#185FA5';chip.textContent=m;mv.appendChild(chip);});
    const rr=document.createElement('div');rr.style.cssText='display:flex;gap:8px;margin-bottom:6px;font-size:var(--fs-sm);align-items:flex-start';
    const ll=document.createElement('div');ll.style.cssText='min-width:100px;color:var(--color-text-tertiary);flex-shrink:0;font-size:var(--fs-xs);padding-top:2px';ll.textContent='必要資材';
    rr.append(ll,mv);s5.appendChild(rr);
  }
  if(s5.children.length>1)wrap.appendChild(s5);

  // 病気・害虫。名前は「野菜名＋病気名」のWeb検索リンクにする(スマホで文字選択→検索が面倒なため、ワンタップで調べられるようにする)。
  // 病気・害虫が空ならセクションごと出さない(他の項目と同じ。「整備中」の見出しや案内は出さない)
  const hasPD=(bi.diseases&&bi.diseases.length)||(bi.pests&&bi.pests.length);
  if(hasPD){
    const s6=section(resolved.fromMaster?'病気・害虫':'病気・害虫と対策','ti-bug');
    function diseaseCard(item,typeLabel){
      const card=document.createElement('div');card.style.cssText='border:1px solid var(--color-border-secondary);border-radius:8px;padding:8px 10px;margin-bottom:8px;background:var(--color-background-primary)';
      const top=document.createElement('div');top.style.cssText='display:flex;align-items:center;gap:6px;margin-bottom:4px';
      const badge=document.createElement('div');badge.style.cssText='font-size:var(--fs-xs);padding:1px 6px;border-radius:99px;'+(typeLabel==='病気'?'background:#FAECE7;color:#993C1D':'background:#FFF3E0;color:#92600B');badge.textContent=typeLabel;
      const name=document.createElement('a');name.href='https://www.google.com/search?q='+encodeURIComponent((vegName+' '+item.name).trim());name.target='_blank';name.rel='noopener';
      name.style.cssText='font-size:var(--fs-base);font-weight:600;color:#185FA5;text-decoration:underline';name.textContent=item.name;
      const hint=document.createElement('i');hint.className='ti ti-search';hint.style.cssText='font-size:var(--fs-sm);color:#185FA5';
      top.append(badge,name,hint);
      card.appendChild(top);
      // 症状・対策のどちらかが空(出典で確認できなかった)なら、その行は出さない
      if(item.symptoms){const sym=document.createElement('div');sym.style.cssText='font-size:var(--fs-xs);color:var(--color-text-secondary);margin-bottom:3px';sym.textContent='症状：'+item.symptoms;card.appendChild(sym);}
      if(item.treatment){const treat=document.createElement('div');treat.style.cssText='font-size:var(--fs-xs);color:#2e7a28';treat.textContent='対策：'+item.treatment;card.appendChild(treat);}
      s6.appendChild(card);
    }
    (bi.diseases||[]).forEach(d=>diseaseCard(d,'病気'));
    (bi.pests||[]).forEach(p=>diseaseCard(p,'害虫'));
    wrap.appendChild(s6);
  }

  // 育成断面写真
  if(bi.growthStages&&bi.growthStages.length){
    const s7=section('育成断面（画像検索）','ti-photo');
    const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px';
    bi.growthStages.forEach(stage=>{
      const card=document.createElement('a');
      card.href='https://www.google.com/search?tbm=isch&q='+encodeURIComponent(stage.query);
      card.target='_blank';card.rel='noopener';
      card.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px 8px;border:1px solid var(--color-border-secondary);border-radius:8px;background:var(--color-background-secondary);text-decoration:none;gap:6px';
      const iconFiles={'発芽':'stage_germination.png','本葉出始め':'stage_firstleaf.png','開花':'stage_flower.png','収穫期（全体像）':'stage_harvest_plant.png','実（つき始め）':'stage_fruit_early.png','実（食べごろ）':'stage_fruit_ripe.png'};
      const icon=document.createElement('div');
      if(iconFiles[stage.label]){const img=document.createElement('img');img.src='images/'+iconFiles[stage.label];img.style.cssText='width:64px;height:64px;object-fit:contain';icon.appendChild(img);}else{icon.style.fontSize='22px';icon.textContent='📷';}
      const lbl=document.createElement('div');lbl.style.cssText='font-size:var(--fs-xs);color:var(--color-text-secondary);text-align:center';lbl.textContent=stage.label;
      const search=document.createElement('div');search.style.cssText='font-size:var(--fs-xs);color:#185FA5';search.textContent='画像を検索 →';
      card.append(icon,lbl,search);grid.appendChild(card);
    });
    s7.appendChild(grid);wrap.appendChild(s7);
  }

  el.appendChild(wrap);
  if(calHost)renderRegionalSchedule(calHost,veg);
}
