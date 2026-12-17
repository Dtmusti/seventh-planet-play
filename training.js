(() => {
  if (!isMainMenuEntry || window.SARM_DEMO) return;
  const flag = "seventh-planet-training-v1";
  const menu = document.querySelector("#menu-training");
  const panel = document.createElement("dialog");
  panel.id = "academy";
  panel.innerHTML = `<style>
  #academy{width:min(1120px,96vw);max-height:94vh;padding:clamp(12px,2vw,26px);background:radial-gradient(ellipse at 28% 45%,#133249,#071320 69%);border:1px solid #386684;border-radius:19px;color:#deefff;overflow:auto;font:15px/1.5 system-ui}
  #academy::backdrop{background:#020915ed}
  #academy header,#academy nav{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
  #academy article{display:grid;grid-template-columns:1.4fr 1fr;gap:22px;align-items:center}
  #academy svg{display:block;width:100%;max-height:61vh}
  #academy button,#academy select{font:600 14px system-ui;color:#d9edff;background:#102639;border:1px solid #39607a;border-radius:9px;padding:10px;max-width:100%;cursor:pointer}
  #academy button:hover,#academy [data-go]:enabled{background:#83f4d2;color:#082435}
  #academy button:disabled{opacity:.42;cursor:default}
  #academy h2{font:700 clamp(21px,2vw,30px) system-ui;margin:12px 0}
  #academy b,#academy output{color:#83f4d2}
  #academy output{display:block;min-height:66px;padding:10px 0}
  #academy aside{background:#102334;border-left:3px solid #ffd284;padding:12px;color:#ffe1a7;margin:14px 0}
  #academy small{color:#abc5da}
  #academy g{cursor:pointer}#academy g:hover polygon{stroke:white;stroke-width:2}
  #academy footer{display:block;color:#adc6db;text-align:center;font-size:13px}
  @media(max-width:760px){#academy article{grid-template-columns:1fr;gap:4px}#academy header{position:sticky;top:0;background:#091929;z-index:2}#academy svg{max-height:40vh}}
  </style>
  <header><b>SEVENTH PLANET　/　ÖĞRETİCİ MOD</b><button data-exit>Öğreticiyi Atla　×</button></header>
  <article><div><svg viewBox="-243 -218 486 436" aria-label="Eğitim haritası"></svg>
  <footer>◆ Kubbe　 ·　 Turuncu yol　 ·　 Mor taslak　 ·　 ◎ Geçit<br>Mint halka bir sonraki hamleyi gösterir.</footer></div>
  <div><select aria-label="Ders"></select><h2></h2><div data-info></div><aside></aside>
  <div data-tools></div><output aria-live="polite"></output>
  <nav><button data-prev>Geri</button><button data-reset>Sıfırla</button><button data-go>Sonraki →</button></nav></div></article>`;
  document.body.append(panel);
  const el = s => panel.querySelector(s), svg = el("svg");
  const lessons = [
    ["Kubbeyi koru","Düşman açık uçtan doğar, turuncu hattı izleyerek kubbeye yaklaşır. Sen yolu ters yönde, şehirden dışarı doğru uzatırsın.","Turuncu uçtaki oku seç ve kırmızı birimin yönünü izle.",["3,0"]],
    ["İlk yolunu çiz","Altıgenler kenar paylaşmalı. Açık ucun yanındaki boş hücreye doğrudan tıklayabilirsin. Şehir çevresindeki ilk halka yeni yola kapalıdır.","İki hücre ekle ve Yolu Onayla düğmesine bas.",["4,0","5,0"]],
    ["Viraj ve geri alma","Köşeyi dönen bir yol, aynı kuleyi daha uzun süre menzilde tutabilir. Kuleli ve engelli hücrelerden yol geçmez.","Bir hücre ekle. Son mor hücreye sağ tıkla veya Geri al’a bas. Ardından işaretleri izleyerek virajı kur.",["4,0","undo","3,1","2,2","1,3"]],
    ["Yan dal aç","Turuncu yolun ortasını seçerek dal açabilirsin. Eski uç da açık kalır. Her tam hat dalgada kullanılır, gerekirse ek düşman gelir.","İç hücreyi seç, kuzeye yeni kol aç ve iki saldırı hattını karşılaştır.",["3,0","3,-1","3,-2","4,-3"]],
    ["İki cepheyi yönet","Çok rotalı gezegenlerde hücre hakkını hatlar arasında paylaştırabilirsin. Birden fazla uç aynı boşluğa komşuysa önce istediğin ucu seç.","Sağ ve sol hatta birer hücre ekle. İkisini birlikte onayla.",["4,0","-4,0"]],
    ["Kavşak ve kestirme","Mor uçtan komşu turuncu yola tıklamak bağlantı kurar. Yan yana gelmek tek başına yetmez. Düşmanlar kavşakta farklı yollar kullanabilir.","İşaretli sapmayı çiz, eski yola bağla. Kısa ve uzun geçişleri izle.",["3,0","3,1","4,1","4,0"]],
    ["Boyutsal geçit","Altı dış kapıdan birine ulaştığında yol orada biter. Geçitten gelenlerin canı, kalkanı ve şehir tehdidi ikiye katlanır. Öldürdüğünde üç kat kredi kazanırsın.","Doğudaki çift halkaya ulaş. Kapıdan sonra aynı hattı uzatamazsın.",["4,0","5,0","6,0"]],
    ["Ortak kapı","Aynı geçide en fazla dört yol ağzı bağlanabilir. Tek kapı her zaman tek hat anlamına gelmez.","Mevcut hattan ayrıl ve ikinci kolu açık kapıya bağla.",["4,0","4,1","5,1","6,0"]],
    ["Harita kaynakları","Kredi kurulumda, demir yapılarda ve yükseltmelerde, Sarmit özel savunmalarda kullanılır. Yerel maden gezegene göre değişir.","₡, Fe, S ve ⚑ simgelerini sırayla incele. Oyunda U basılıyken sol tıkla etkinleştirebilirsin.",["-2,-2","-4,1","0,4","3,-4"]],
    ["Şehir ekonomisi","Şehir içindeki yapılar gelir, araştırma, takas, koruma ve onarım sağlar. Listeden her binanın işlevini görebilirsin.","Dalga başına demir üretmek için doğru binayı seç ve işaretli şehir hücresine yerleştir.",["0,1"]],
    ["Savunma hattı","Garnizon tek hedefi vurur, topçu kalabalıkları dağıtır. Mızrak muhafızları karada zaman kazandırır. Kule seçerek görevini ve maliyetini incele.","Hava hedeflerinde uzmanlaşmış üssü seç ve yol kenarına kur. Kule yolun üzerine kurulamaz.",["2,1"]],
    ["Serbest yol tatbikatı","Uçları uzat, iç hücreden dal aç, virajları bağla veya birden fazla geçide ulaş. Her onaydan sonra yeni bir tur çizebilirsin. En kısa hattın savunmayı nereden aştığını izle.","Kendi tasarımını dene. Küçültülmüş haritada tur başına 6 hücre kullanabilirsin. Sıfırla ile baştan başla.",[]]
  ];
  const picker = el("select");
  lessons.forEach(([title],i)=>picker.add(new Option((i+1)+" / "+lessons.length+" · "+title,i)));
  const id = c => key(c.q,c.r);
  const cells = new Map(), gates = new Set(), city = new Set();
  for(let q=-6;q<=6;q++) for(let r=-6;r<=6;r++){
    const c={q,r,x:34*(q+r/2),y:29.45*r}, d=hexRadius(c);
    if(d>6) continue;
    cells.set(id(c),c);
    if(d<=1) city.add(id(c));
    if(d===6 && q*r*(q+r)===0) gates.add(id(c));
  }
  let index, step, done, editor, draft, roads, parents, routes, placed, junctionCount;
  const say = msg => el("output").textContent=msg;
  const target = () => lessons[index][3][step];
  function start(i){
    index=i; picker.value=i; step=0; done=false; placed=""; junctionCount=0;
    const [title,info,task]=lessons[i];
    el("h2").textContent=title; el("[data-info]").textContent=info; el("aside").textContent=task;
    el("[data-prev]").disabled=!i;
    el("[data-go]").textContent=i===11?"Eğitimi bitir":"Sonraki →";
    panel.scrollTop=0;
    roads=[]; parents={};
    function seed(dir,n){
      for(let j=2;j<=n;j++){
        const k=key(dir*j,0);
        roads.push(cells.get(k)); parents[k]=j===2?null:key(dir*(j-1),0);
      }
    }
    seed(1,i===7?6:[3,5].includes(i)?5:3);
    if(i===4||i===11) seed(-1,3);
    const junctions=new Set(), keys=new Set();
    function refresh(){
      roads.forEach(c=>keys.add(id(c)));
      routes=buildEnemyPaths(roads,parents,junctions,gates);
    }
    refresh();
    draft={routeChoicePending:true,routeSelections:[],routeSelectionParents:{},routeSelectionJunctions:[],routeSelectionGateLinks:[],routeLimit:i===11?6:3,towers:[{cell:"1,-4"}]};
    const noop=()=>{}, modal={classList:{add:noop}};
    editor=createRouteEditor({state:draft,path:roads,pathKeys:keys,routeParents:parents,routeJunctionKeys:junctions,gateKeys:gates,cityKeys:city,cellMap:cells,
      PLANET:{map:{cityRadius:1},route:{initialRoutes:i===4||i===11?2:1}},ui:{routeCount:{},routeModal:modal,routeReminder:modal},
      setBanner:say,saveGame:noop,refreshRoute:refresh,updateUI:noop,showRouteChoiceUi:noop,continuePreparation:noop,countPaths:()=>routes.length});
    const tools=el("[data-tools]");
    tools.innerHTML="";
    if(i>0&&i<8||i===11){
      tools.innerHTML='<button data-back>Geri al</button> <button data-ok>Yolu Onayla</button>';
      el("[data-back]").onclick=()=>act(id(draft.routeSelections.at(-1)||{}),true);
      el("[data-ok]").onclick=()=>{
        if(target()) return say("Önce işaretli adımı tamamla.");
        const links=draft.routeSelectionJunctions.length;
        editor.finishRouteChoice();
        if(!draft.routeChoicePending){
          junctionCount+=links;
          done=true;
          const lengths=routes.map(r=>r.length);
          say(routes.length+" saldırı hattı · En kısa "+Math.min(...lengths)+" / en uzun "+Math.max(...lengths)+" hücre. Kırmızı noktalar düşman yönünü gösterir.");
          if(i===11) draft.routeChoicePending=true;
          draw();
        }
      };
    }
    say("");
    if(i===9||i===10){
      const items=i===9?CITY_BUILDINGS:TOWER_TYPES;
      const choice=document.createElement("select"); tools.append(choice);
      choice.setAttribute("aria-label","Yapı seç");
      Object.entries(items).forEach(([k,v])=>choice.add(new Option(v.key+" · "+v.name,k)));
      choice.onchange=()=>{const v=items[choice.value];say(resourceCostText(v.cost)+" · "+(i===9?v.note:towerFeatureText(choice.value)))};
      choice.onchange();
    }
    draw();
  }
  const sites={"-2,-2":["₡","Kredi merkezi her dalgada inşaat bütçeni artırır."],"-4,1":["Fe","Demir merkezi yapı ve yükseltmeler için düzenli demir sağlar."],"0,4":["S","Sarmit merkezi yerel maden üretir. Merkez uzaklaştıkça bedel ve gelir artabilir."],"3,-4":["⚑","Öncü karakol tüm kuleleri destekler. Kaynak merkezleri bir kez açılır, karakol üç seviyeye kadar gelişir."]};
  function act(k,undo=false){
    if(done&&index!==11)return;
    const c=cells.get(k);
    if(!c)return say("Geri alınacak mor hücre yok.");
    if(index!==11 && (undo?target()!=="undo"||k!==id(draft.routeSelections.at(-1)||{}):k!==target()))
      return say(target()==="undo"?"Son mor hücreyi sağ tıkla geri al.":target()?"Mint halkalı hücreyi seç.":"Yolu Onayla ile taslağı tamamla.");
    if(index===11 && !undo && roads.includes(c) && draft.routeSelections.length && areNeighbors(c,draft.routeTip)
      && junctionCount + draft.routeSelectionJunctions.length >= 8)
      return say("Bu tatbikatta sekiz bağlantı denedin. Yeni bir ağ için Sıfırla’yı seç.");
    if(index===0) say("Kırmızı nokta açık uçtan kubbenin savunma halkasına ilerliyor.");
    else if(index===8) say(sites[k][1]);
    else if(index===9||index===10){
      const pick=el("[data-tools] select").value;
      if(pick!==(index===9?"ironMine":"aegis")) return say(index===9?"Demir üreten madeni ara.":"Hava Üssü’nü seç.");
      placed=k; say(index===9?"Demir Madeni kuruldu. Artık her dalgada demir kazanırsın.":"Aegis kuruldu. Hava birlikleri için koruma hazır.");
    }else{
      say("");
      if(undo)editor.undoLatestPendingRouteCell(c);
      else editor.tryRouteCell(c);
      if(index===11&&!el("output").textContent)say(draft.routeSelections.length+" / 6 hücre seçildi.");
    }
    step++;
    if(!target()&&index!==11){
      if(!index||index>=8) done=true;
      else say("Taslak hazır. Yolu Onayla ve saldırı yönünü izle.");
    }
    draw();
  }
  const points=Array.from({length:6},(_,i)=>{const a=Math.PI*(i+.5)/3;return 18.6*Math.cos(a)+","+18.6*Math.sin(a)}).join(" ");
  function draw(){
    el("[data-go]").disabled=!done&&index!==11;
    const pending=draft.routeSelections.map(id);
    const focus=target()==="undo"?pending.at(-1):target();
    let html="";
    for(const [k,c] of cells){
      const road=roads.includes(c), preview=pending.includes(k);
      const fill=preview?"#8748c7":road?"#b95922":city.has(k)?"#176681":gates.has(k)?"#522e78":"#10283b";
      const label=k==="0,0"?"◆":k===placed||k==="1,-4"?"♜":gates.has(k)?"◎":index===8&&sites[k]?sites[k][0]:index===0&&k==="3,0"?"←":"";
      html+=`<g data-k="${k}" transform="translate(${c.x} ${c.y})"><polygon points="${points}" fill="${fill}" stroke="${focus===k?"#83ffcf":road?"#ffb76e":"#295068"}" stroke-width="${focus===k?3:1}"/><text text-anchor="middle" y="5" fill="white" font-size="16">${label}</text></g>`;
    }
    function line(a,b,color){
      const u=cells.get(a),v=cells.get(b);
      html+=`<path d="M${u.x} ${u.y} L${v.x} ${v.y}" stroke="${color}" stroke-width="3" pointer-events="none"/>`;
    }
    for(const [child,p] of Object.entries({...parents,...draft.routeSelectionParents}))
      for(const parent of [p].flat()) if(parent)line(child,parent,pending.includes(child)?"#eccfff":"#ffca86");
    for(const l of [...draft.routeSelectionJunctions,...draft.routeSelectionGateLinks])line(l.childKey||l.gateKey,l.parentKey,"#eccfff");
    if(done||index===11) routes.slice(0,36).forEach((r,n)=>{
      html+=`<circle r="5" stroke="#ffe0ab" fill="#ff374f" pointer-events="none"><animateMotion dur="${r.length*.53}s" begin="${n*.35}s" repeatCount="indefinite" path="M${r.map(c=>c.x+" "+c.y).join(" L")}"/></circle>`;
    });
    svg.innerHTML=html;
    if(el("[data-ok]"))el("[data-ok]").disabled=!!target()||!draft.routeChoicePending;
  }
  function click(e){
    const g=e.target.closest("[data-k]");
    if(g)act(g.dataset.k,e.type==="contextmenu");
  }
  svg.onclick=click;
  svg.oncontextmenu=e=>{e.preventDefault();click(e)};
  function exit(){
    try{localStorage.setItem(flag,"1")}catch{}
    panel.close();menu.focus();
  }
  panel.oncancel=e=>{e.preventDefault();exit()};
  panel.onkeydown=e=>e.stopPropagation();
  picker.onchange=()=>start(+picker.value);
  el("[data-exit]").onclick=exit;
  el("[data-reset]").onclick=()=>start(index);
  el("[data-prev]").onclick=()=>start(index-1);
  el("[data-go]").onclick=()=>index===11?exit():start(index+1);
  menu.onclick=()=>{start(0);panel.showModal()};
  let seen=false;
  try{seen=!!localStorage.getItem(flag)}catch{}
  if(!seen&&!latestSavedOperation()&&!location.search&&!location.hash)menu.click();
})();
