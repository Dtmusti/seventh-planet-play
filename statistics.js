// Operation report. UI reads the combat ledger only while the dialog is open.
(() => {
  const byId=id=>document.getElementById("report-"+id);
  const panel=document.getElementById("battle-report"), list=byId("list"), detail=byId("detail");
  const ids=Object.keys(TOWER_TYPES), icons=window.StructureIcons;
  const num=n=>Number(n||0).toLocaleString("tr-TR",{maximumFractionDigits:1});
  const safe=value=>String(value??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const entries={perk:PERKS,banner:BANNERS,research:RESEARCHES};
  const kinds={perk:"Sandık",banner:"Sancak",research:"Laboratuvar",tower:"Yükseltme",auto:"Otomatik yükseltme",lab:"Laboratuvar",support:"Öncü karakol"};
  const line=(label,value)=>'<div class="r-line"><span>'+label+'</span><b>'+value+'</b></div>';
  const desc=s=>'<div class="r-desc">'+s+'</div>';
  const logo=id=>icons.icon(id,PLANET.id);
  const blank=()=>({hp:0,shield:0,kills:0,broken:0,waves:{}});
  const total=r=>r.hp+r.shield;
  let selected, mode="damage", instance=-1, timer, detailKey="";
  function collect(){
    const rows=Object.fromEntries(ids.map(id=>[id,blank()]));
    const all=blank();
    for(const [key,record] of Object.entries(state.battleStats.sources)){
      const row=rows[key.split("#")[0]];
      if(!row)continue;
      for(const field of ["hp","shield","kills","broken"]){
        row[field]+=record[field];all[field]+=record[field];
      }
      if(row===rows[selected])for(const [wave,value] of Object.entries(record.waves))row.waves[wave]=(row.waves[wave]||0)+value;
    }
    return {rows,all};
  }
  function profile(tower){
    const stats=towerStats(tower), guard=tower.type==="outpost";
    const attack=guard?guardProfile(tower,stats):rangedProfile(tower,stats);
    const period=guard?attack.attackInterval:attack.cooldown;
    return {hit:attack.damage,period,range:stats.range,dps:attack.damage/period};
  }
  function initial(id){
    const type=TOWER_TYPES[id], guard=id==="outpost";
    const damage=Math.round(type.damage*GLOBAL_TOWER_DAMAGE_MULTIPLIER);
    const hit=guard?Math.round(damage*1.15):damage*.85*(id==="aegis"?(type.airDamageMultiplier||5):1);
    const period=guard?.78:type.rate;
    return {hit,period,range:guard?Math.min(Math.round(type.range),Math.round(guardRangeCap())):Math.round(type.range),dps:hit/period};
  }
  function benefitList(t){
    const id=t.type, items=[], support=frontlineBonuses(), guard=id==="outpost";
    if(t.level>1)items.push("Kule seviyesi "+t.level);
    const terrain=terrainBonusForTower(t);
    if(terrain)items.push(terrainBonusText(terrain));
    if(state.buildings.lab && !guard)items.push("Laboratuvar · +%10 hasar");
    if(support.damage || support.range)items.push("Öncü karakol · +%"+num(support.damage*100)+" hasar, +%"+num(support.range*100)+" menzil");
    if(t.buff>0)items.push("Ateşleme · "+num(t.buff)+" sn kaldı");
    const aura=gammaAuraRateBonus(t);
    if(aura && !TOWER_TYPES[id].fixedInterval)items.push("Helios aurası · %"+num(100*aura)+" hız bonusu");
    for(const [kind,defs] of Object.entries(entries)){
      const source=kind==="perk"?state.perks:kind==="banner"?state.banners:state.researches;
      for(const item of defs){
        const found=source[item.id];
        if(!found || !icons.upgradeTowers(item,kind).includes(id))continue;
        if(guard && ["allDamage","allShield"].includes(item.id))continue;
        if(TOWER_TYPES[id].fixedInterval && (item.id==="allRate" || item.mod?.towerRate))continue;
        items.push(kinds[kind]+" · "+item.name+(found.level>1?" ×"+found.level:"")+" — "+(item.desc||item.apply||""));
      }
    }
    return items.length?items.map(x=>desc(safe(x))).join(""):desc("Henüz ek avantaj yok.");
  }
  function special(t){
    const id=t.type, type=TOWER_TYPES[id];
    const mod=field=>perkModifier(field,id);
    if(id==="outpost")return line("Asker / kişi başı can",(t.level===1?3:4)+" / "+guardHealth(t));
    if(id==="aegis")return line("Hava çarpanı","×"+(type.airDamageMultiplier||5));
    if(id==="ice")return line("Yavaşlatma","%"+num((1-type.slowFactor)*100)+" · "+num(type.slow*(state.researches.cryoLattice?1.45:1)*(1+mod("slow")))+" sn")+line("Donma şansı","%"+num(type.freezeChance*100));
    if(type.chain)return line(id==="gamma"?"Ek ışın hedefi":"Zincir hedefi",num(type.chain+mod("chain")));
    if(type.expose)return line("Savunma zayıflığı",num(type.expose*(1+mod("expose")))+" sn");
    if(type.splash)return line("Alan yarıçapı",num(type.splash*(id==="artillery"?1+.2*(state.perks[id]?.level||0):1)*(1+mod("splash"))))+line("Yanma",num((type.burn||1.4)*(1+mod("burn")))+" sn");
    if(id==="cannon")return line("Kalkan çarpanı","×"+num((1+(t.level-1)*.35)*(1+frontlineBonuses().shield+mod("shield")+bannerModifier("shield"))*(1+.25*(state.perks.allShield?.level||0))));
    return line("Kritik şansı","%"+num(100*(frontlineBonuses().crit+perkModifier("crit")+bannerModifier("crit"))));
  }
  function trend(row){
    const end=Math.max(1,state.wave+(state.active||state.gameOver?1:0)),start=Math.max(1,end-11);
    const values=Array.from({length:end-start+1},(_,i)=>row.waves[start+i]||0);
    const max=Math.max(1,...values),points=values.map((v,i)=>[5+270*i/Math.max(1,values.length-1),52-45*v/max]);
    return '<small>Dalga başına hasar · '+start+'–'+end+'</small><svg viewBox="0 0 280 58" role="img" aria-label="Dalga hasarı '+values.map(num).join(', ')+'"><path d="M4 52H276 M4 29H276 M4 6H276" stroke="#294559"/><polyline fill="none" stroke="#53e2cd" stroke-width="2" points="'+points.map(p=>p.join(",")).join(" ")+'"/>'+points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="#90ffea"><title>Dalga '+(start+i)+' · '+num(values[i])+'</title></circle>').join("")+'</svg>';
  }
  function showDetail(row,units){
    const key=mode+selected+units.map(t=>t.cell+"-"+t.level).join();
    if(key!==detailKey){
      detailKey=key;
      detail.innerHTML='<div class="r-item">'+logo(selected)+'<h3>'+safe(TOWER_TYPES[selected].name)+'</h3></div>'+
        (units.length?'<select aria-label="Kule konumu"><option value="-1">Tüm kuleler · '+units.length+' adet</option>'+units.map((t,i)=>'<option value="'+i+'">S'+t.level+' · Hücre '+safe(t.cell||i+1)+'</option>').join("")+'</select>':'')+'<div id="report-focus"></div>';
      const select=detail.querySelector("select");
      if(select){select.value=String(instance);select.onchange=()=>{instance=Number(select.value);paint();};}
    }
    const t=units[instance], active=t?[t]:units;
    const record=t?(state.battleStats.sources[selected+"#"+t.statId]||blank()):row;
    let html="";
    if(mode==="damage"){
      html=line("Can hasarı",num(record.hp))+line("Kalkan hasarı",num(record.shield))+line("Öldürülen",record.kills)+line("Kırılan kalkan",record.broken)+trend(record);
      if(!t)html+=desc("Toplam, geri dönüştürülmüş kuleleri de içerir.");
      if(!t && units.length)html+='<div class="r-scroll">'+units.map((u,i)=>line("S"+u.level+" · "+safe(u.cell||i+1),num(total(state.battleStats.sources[selected+"#"+u.statId]||blank())))).join("")+'</div>';
    }else{
      const base=initial(selected);
      const sample=active.length?active.reduce((best,u)=>profile(u).dps>profile(best).dps?u:best):{type:selected,level:1,terrainBonus:0,x:Infinity,y:Infinity};
      const now=profile(sample);
      html=desc(!active.length?"Kurulmamış · 1. seviye önizlemesi":active.length>1?"En yüksek teorik DPS · "+safe(sample.cell):"Seçili kule · S"+sample.level);
      html+=desc("Temel S1 → Güncel"+(selected==="outpost"?" · asker başına":""));
      for(const [k,label] of Object.entries({hit:"Vuruş",period:"Aralık (sn)",range:"Menzil",dps:"Hasar / sn"})){
        const fmt=v=>k==="period"?v.toFixed(2).replace(".",","):num(v);
        const gain=100*((k==="period"?base[k]/now[k]:now[k]/base[k])-1);
        const delta=Math.abs(gain)<.05?"":' <span class="r-extra">('+(gain>0?"+":"")+num(gain)+'%)</span>';
        html+=line(label,fmt(base[k])+" → "+fmt(now[k])+delta);
      }
      html+=special(sample)+'<h3>Aktif avantajlar</h3><div class="r-scroll">'+benefitList(sample)+'</div>';
    }
    const focus=byId("focus"), old=focus.querySelector(".r-scroll")?.scrollTop||0;
    if(focus.dataset.html!==html){
      focus.innerHTML=html;focus.dataset.html=html;
      const sc=focus.querySelector(".r-scroll");if(sc)sc.scrollTop=old;
    }
  }
  function history(){
    byId("history").innerHTML=state.battleStats.history.slice().reverse().map(h=>{
      const item=entries[h.kind]?.find(it=>it.id===h.id);
      const type=Object.hasOwn(TOWER_TYPES,h.id)?h.id:null;
      const art=type?logo(type):item?icons.upgradeTowers(item,h.kind).slice(0,1).map(logo).join(""):"";
      return '<div class="r-line"><small>Dalga '+Number(h.wave)+'</small><div class="r-item">'+art+safe(kinds[h.kind])+(item?" · "+safe(item.name):"")+'</div><b>Sv. '+Number(h.level)+'</b></div>';
    }).join("")||desc("Bu operasyonda henüz kayıtlı geliştirme yok.");
  }
  function rebuild(){
    detailKey="";instance=-1;
    const boost=mode==="boost", log=mode==="log";
    byId("layout").hidden=log;byId("history").hidden=!log;
    panel.querySelectorAll("[data-report]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.report===mode)));
    if(log)history();
    const headers=boost?["Kule","Adet","Vuruş","Menzil","DPS"]:["Kule","Can + Kalkan","Hasar","İmha"];
    const cls="r-grid"+(boost?" boost":"");
    list.innerHTML='<div class="'+cls+'">'+headers.map(h=>'<small>'+h+'</small>').join("")+'</div>'+
      ids.map(id=>'<button class="'+cls+'" data-type="'+id+'" title="'+safe(TOWER_TYPES[id].name)+'" aria-label="'+safe(TOWER_TYPES[id].name)+'">'+logo(id)+(boost?'<span></span><span></span><span></span><span></span>':'<span class="r-bar"><i></i><i></i></span><span></span><span></span>')+'</button>').join("")+
      desc(boost?"Aynı türdeki kurulu kulelerin ortalaması. Muhafız değerleri asker başınadır.":'<span style="color:#46dbc4">● Can</span>　<span style="color:#889dff">● Kalkan</span>　Toplam hasara göre azalan sıra.');
    paint();
  }
  function rankDamage(rows){
    const current=Array.from(list.querySelectorAll("[data-type]"));
    const ranked=current.slice().sort((a,b)=>total(rows[b.dataset.type])-total(rows[a.dataset.type]));
    if(ranked.every((button,i)=>button===current[i]))return;
    const animate=panel.open && !appSettings.reducedMotion && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const before=animate ? new Map(current.map(b=>[b,b.getBoundingClientRect().top])) : null;
    const focus=document.activeElement;
    let anchor=current[0];
    for(const button of ranked){
      if(button===anchor)anchor=anchor.nextElementSibling;
      else list.insertBefore(button,anchor);
    }
    if(current.includes(focus) && document.activeElement!==focus)focus.focus({preventScroll:true});
    if(animate){
      const shifts=ranked.map(b=>before.get(b)-b.getBoundingClientRect().top);
      ranked.forEach((b,i)=>{
        if(shifts[i])b.animate?.([{transform:"translateY("+shifts[i]+"px)"},{transform:"translateY(0)"}],{duration:175,easing:"ease-out"});
      });
    }
  }
  function paint(){
    const {rows,all}=collect(), boost=mode==="boost";
    const highest=Math.max(1,...ids.map(id=>total(rows[id])));
    byId("status").textContent=PLANET.name+"  /  "+(state.gameOver?"BİTTİ":state.manualPaused?"DURAKLATILDI":state.active?"● CANLI":"HAZIRLIK");
    byId("pause").hidden=!state.active;
    byId("pause").textContent=state.manualPaused?"Devam et · Space":"Duraklat · Space";
    byId("summary").innerHTML=[["Kule hasarı",total(all)],["Can hasarı",all.hp],["Kalkan hasarı",all.shield],["Öldürülen",all.kills]].map(([k,v])=>'<div><small>'+k+'</small><strong>'+num(v)+'</strong></div>').join("");
    const other=[["hero","Kahraman"],["toxin","Öncü karakol"],["unknown","Diğer"]].map(([id,name])=>name+" "+num(total(state.battleStats.sources[id]||blank()))).join(" · ");
    byId("note").textContent=(state.battleStats.partial?"Eski kayıt · Sayaçlar güncellemeden itibaren çalışır. ":"")+
      (boost?"DPS tek hedefte kritik, yanma ve alan etkisi hariç teorik hasardır. Aralık yanındaki yüzde atış hızındaki artıştır.":"Kule toplamı dışında · "+other);
    if(mode==="log")return;
    if(!boost)rankDamage(rows);
    for(const button of list.querySelectorAll("[data-type]")){
      const id=button.dataset.type,r=rows[id],cells=button.children;
      button.setAttribute("aria-pressed",String(id===selected));
      if(boost){
        const units=state.towers.filter(t=>t.type===id).map(profile);
        cells[1].textContent=units.length;
        ["hit","range","dps"].forEach((k,i)=>cells[i+2].textContent=units.length?num(units.reduce((sum,v)=>sum+v[k],0)/units.length):"—");
      }else{
        cells[1].children[0].style.width=100*r.hp/highest+"%";
        cells[1].children[1].style.width=100*r.shield/highest+"%";
        cells[2].textContent=num(total(r));cells[3].textContent=r.kills;
      }
    }
    showDetail(rows[selected],state.towers.filter(t=>t.type===selected));
  }
  function toggle(){
    if(panel.open){panel.close();return;}
    if(!isPlayableSession)return;
    endMapDrag();stopSweep();pressedPanKeys.clear();
    const {rows}=collect();
    selected=state.focusedTower?.type || state.hoverTower?.type || ids.reduce((best,id)=>total(rows[id])>total(rows[best])?id:best,state.towers[0]?.type||ids[0]);
    mode="damage";rebuild();panel.showModal();
    clearInterval(timer);timer=setInterval(()=>{if(panel.open)paint();},200);
  }
  panel.addEventListener("close",()=>{if(!panel.open)clearInterval(timer);});
  panel.addEventListener("click",event=>{
    const b=event.target.closest("button");if(!b)return;
    if(b.dataset.type){selected=b.dataset.type;instance=-1;detailKey="";paint();}
    if(b.dataset.report){mode=b.dataset.report;rebuild();}
  });
  byId("pause").onclick=()=>{togglePause();paint();};
  byId("open").onclick=byId("end").onclick=byId("close").onclick=toggle;
  window.addEventListener("keydown",event=>{
    if(event.ctrlKey||event.altKey||event.metaKey)return;
    const tab=event.key==="Tab"&&!event.shiftKey;
    if(panel.open){
      event.stopPropagation();
      if(tab||event.key==="Escape"){event.preventDefault();if(!event.repeat)toggle();}
      else if(event.code==="Space" && event.target.tagName!=="SELECT"){event.preventDefault();if(!event.repeat)byId("pause").click();}
      return;
    }
    if(!tab||!isPlayableSession||event.target.closest("input,textarea,select,[contenteditable=true]")||
      document.querySelector("dialog[open],.choice-modal:not(.hidden):not(#game-over-modal)"))return;
    event.preventDefault();event.stopPropagation();if(!event.repeat)toggle();
  },true);
})();
