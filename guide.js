// Read-only field guide. Planet selection here never changes the active campaign.
(() => {
  const open = document.getElementById("menu-guide");
  if (!open) return;
  const panel = document.createElement("dialog");
  panel.id = "field-guide";
  panel.setAttribute("aria-labelledby","guide-title");
  const css = document.createElement("style");
  css.textContent = `
#field-guide{color:#eaf6ff;background:#091625;border:1px solid #355673;border-radius:19px;width:min(1080px,95vw);height:min(790px,93dvh);max-width:none;max-height:none;padding:0;overflow:hidden;box-shadow:0 28px 110px #000a;text-align:left;color-scheme:dark}
#field-guide::backdrop{background:#010712d9;backdrop-filter:blur(7px)}
#field-guide[open]{display:grid;grid-template-columns:205px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
#field-guide :is(header,nav,article,section,figure){box-sizing:border-box;margin:0}
#field-guide header{grid-column:1/-1;padding:18px 24px;display:flex;align-items:center;gap:14px;background:linear-gradient(115deg,#153754,#0a1727);border-bottom:1px solid #304b63}
#field-guide h2{font-size:23px;margin:0 auto 0 0;letter-spacing:-.5px}
#field-guide :is(button,select,input){font:inherit;font-size:14px;color:#dbedfd;background:#11263a;border:1px solid #33516a;padding:10px 12px;border-radius:9px;width:auto;min-height:0;box-shadow:none}
#field-guide button:hover,#field-guide button[aria-current=true]{background:#19415a;color:#99f6ef;border-color:#4eabae}
#field-guide :focus-visible{outline:2px solid #7cfff2;outline-offset:-2px}
#field-guide nav{padding:18px 12px;overflow:auto;border-right:1px solid #21374c;background:#091321}
#field-guide nav button{display:flex;width:100%;gap:10px;text-align:left;margin:3px 0;white-space:nowrap}
#field-guide nav button:not([aria-current=true]){border-color:transparent;background:transparent}
#field-guide small{font-size:12px;color:#82dcd6;letter-spacing:.05em}
#field-guide article{padding:24px 28px 40px;overflow:auto;overscroll-behavior:contain;line-height:1.55;font-size:15px}
#field-guide h3{font-size:26px;margin:4px 0 12px;color:#fff;letter-spacing:-.5px}
#field-guide p{margin:6px 0 0;color:#bfd1e2;font-size:15px;line-height:1.55}
#field-guide .fg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(305px,100%),1fr));gap:12px;margin:18px 0}
#field-guide section{padding:16px;background:linear-gradient(125deg,#12283d,#0d1e31);border:1px solid #243e55;border-radius:13px;overflow-wrap:anywhere}
#field-guide b{color:#fff;font-size:16px}
#field-guide .structure-icon{display:block;float:left;width:60px;height:60px;object-fit:contain;margin:0 13px 8px 0}
#field-guide section p{clear:both}
#field-guide section small{display:block;margin:5px 0}
#field-guide figure{background:#071320;border-radius:10px;margin-bottom:12px}
#field-guide svg{display:block;width:100%;height:124px}
#field-guide .fg-note{border-left:3px solid #f4b565;background:#ffae5010;padding:12px 16px;color:#ffdbad;margin:14px 0}
#field-guide details{padding:11px 4px;border-bottom:1px solid #263b50}
#field-guide summary{cursor:pointer;color:#c5edff}
#field-guide footer{display:flex;justify-content:space-between;gap:10px;margin-top:22px;flex-wrap:wrap}
@media(max-width:760px){#field-guide[open]{grid-template-columns:100%;grid-template-rows:auto auto minmax(0,1fr)}#field-guide nav{display:flex;padding:6px;gap:6px}#field-guide header{padding:10px;gap:6px;flex-wrap:wrap}#field-guide h2{font-size:18px}#field-guide article{padding:15px}#field-guide nav button{width:auto}#field-guide :is(button,select){padding:8px}}
`;
  document.head.append(css);
  const titles = ["İlk savunma","Yol ve kavşaklar","Geçitler ve arazi","Savunma kuleleri","Şehir ve ekonomi","Komuta ve gelişim","Düşman rehberi","Dalga takvimi","Kontroller"];
  const planets = GAME_DATA.campaign.planets.filter(p=>GAME_DATA.planets[p.id]);
  panel.innerHTML = `<header><h2 id="guide-title">Nasıl Oynanır?</h2>
    <select aria-label="Rehber gezegeni">${planets.map(p=>`<option value="${p.id}">${p.name}</option>`).join("")}</select>
    <button data-close aria-label="Rehberi kapat">Kapat ×</button></header>
    <nav aria-label="Rehber bölümleri">${titles.map((t,i)=>`<button data-page="${i}"><small>${String(i+1).padStart(2,"0")}</small>${t}</button>`).join("")}</nav>
    <article tabindex="0" aria-label="Oyun kuralları"></article>`;
  document.body.append(panel);
  const select=panel.querySelector("select"), article=panel.querySelector("article");
  const card=(title,description,art="",tag="")=>`<section>${art}<b>${title}</b>${tag?`<small>${tag}</small>`:""}<p>${description}</p></section>`;
  const grid=(...items)=>`<div class="fg-grid">${items.join("")}</div>`;
  const note=t=>`<p class="fg-note">${t}</p>`;
  const towerTips={
    sniper:"Hızlı tek hedef ateşi verir. İlk virajda kurarsan yaklaşan ve virajı dönen birliklere aynı noktadan ateş edebilir.",
    artillery:"Mermisi çarptığı yerde alan hasarı verir. Birden çok hattın buluştuğu noktaya yakın kur.",
    aegis:"Hava birliklerini öncelikli vurur. Uçan düşmanların izlediği hattı menzil çemberiyle kes.",
    outpost:"Yola asker gönderir. Karakolu seçip toplanma noktasını yol üzerinde ayarla. Askerin tuttuğu düşmanın arkasından diğerleri geçebilir.",
    ice:"Yerdeki grupları yavaşlatır, bazen dondurur. Önce buz, ardından topçu menziline girecekleri bir yer seç.",
    chain:"Elektrik yakındaki hedeflere sıçrar. Birbirine yakın gruplara karşı etkilidir.",
    flame:"Alanı ateşe verir ve yanma hasarı bırakır. Dar bir dönüşü veya yavaşlatılmış grubu hedefle.",
    gamma:"Gama ışını kalkanı aşar. Hava ve kara birliklerinin birlikte geçtiği bölgeyi kapsa.",
    resonator:"Vurduğu düşmanı diğer saldırılara karşı savunmasız bırakır. Birkaç kuleyle aynı alanı tarasın.",
    cannon:"Uzun menzilli ağır atış yapar. Atışlar arasındaki boşluğu hızlı kulelerle kapat."
  };
  const buildings={
    ironMine:"Her dalga başında demir üretir. Ağır silahlar ve yükseltmeler için erkenden kur.",
    sarmitMine:"Gezegene özgü kaynağı üretir. Özel kule ve geliştirme maliyetlerine bakarak üretimi artır.",
    bank:"Dalga başındaki kredi gelirini artırır. Erken kurmak daha çok dalgada gelir sağlar.",
    lab:"Araştırma seçip bedelini öde. Tamamlanan her dalga kalan süreyi azaltır. Yeni bir proje seçmeden önce etkin araştırmayı kontrol et.",
    depot:"Kaynak depolama sınırlarını yönetir. Yenilgide depo korunmuşsa devam ederken kapasitesi kadar kaynak taşıyabilirsin. Depo ilk seviyeye döner.",
    repair:"Kaynak harcayarak şehir canını yeniler. Can sıfıra düşmeden kullan, yenilgiden sonra onarım kapanır.",
    market:"Fazla kaynağı ihtiyacın olan türle takas et. Onaylamadan önce vereceğin ve alacağın miktarı karşılaştır."
  };
  // Axial hexes share edges. Orange is committed, purple is the new segment.
  function routeArt(kind,label){
    const point=([q,r])=>[36+40*q+20*r,63+34.64*r];
    const old=[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]];
    const draft=[[[5,0],[6,0],[7,0]],[[5,0],[5,-1],[4,-1]],[[2,0],[3,-1],[4,-1]],[[2,0],[3,-1],[4,-1],[4,0]]][kind];
    const line=(arr,color)=>`<polyline points="${arr.map(point).join(" ")}" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
    let cells="";
    for(let r=-1;r<=1;r++)for(let q=0;q<=7;q++){
      const [x,y]=point([q,r]);
      cells+=`<path transform="translate(${x} ${y})" d="M0 -21 18 -10.5 18 10.5 0 21 -18 10.5 -18 -10.5Z" fill="#11273a" stroke="#284259"/>`;
    }
    return `<figure><svg viewBox="0 0 352 126" role="img" aria-label="${label}">${cells}${line(old,"#ffad60")}${line(draft,"#bb91ff")}<circle cx="36" cy="63" r="15" fill="#15506a" stroke="#72f3ff" stroke-width="2"/><path d="M26 68a10 10 0 0 1 20 0Z" fill="#84f3ff"/><path d="M105 55 92 63 105 71" fill="none" stroke="white" stroke-width="3"/>${draft.map((v,i)=>`<circle cx="${point(v)[0]}" cy="${point(v)[1]}" r="6" fill="${i?"#c39aff":"#ffb863"}" stroke="#fff"/>`).join("")}</svg></figure>`;
  }
  let page=0;
  function show(index){
    page=index;
    const p=resolvePlanet(select.value),schedule=p.route.selectionSchedule;
    const icon=id=>StructureIcons.icon(id,p.id);
    const cost=c=>[c.c&&c.c+" kredi",c.i&&c.i+" demir",c.s&&c.s+" "+p.localResource].filter(Boolean).join(" + ");
    const a=p.hero.abilities;
    const pages=[
      ()=>`<p>Düşmanlar turuncu yolun dış ucundan doğar ve kubbeye ilerler. Şehre ulaşan her birlik can götürür. Son dalgayı şehir ayaktayken bitir.</p>`+
        grid(card("1 · Harekâtı seç","Oyuna Başla ile açık bir gezegen seç. Kolay, Normal, Zor veya Kâbus zorluğunu belirle. Zorluk düşman gücünü, sayısını ve başlangıç kaynaklarını etkiler."),
        card("2 · İlk kuleyi yerleştir","Siper-15’i seç. Yol dışındaki boş bir altıgenin üzerine gel. Menzil çemberi yolun birkaç parçasına değiyorsa sol tıkla kur.",icon("sniper")),
        card("3 · Dalgayı başlat","Yaklaşan dalga bilgisini oku. Havadan saldırı varsa Aegis için bütçe ayır. Dalga sırasında Boşluk ile duraklatıp savunmayı düzenle.",icon("aegis")),
        card("4 · Sonraki hattı hazırla","Sandıkları aç, sunulan geliştirmeyi seç ve yol taslağını onayla. Yeni uçtan kubbeye kadar savunmasız kalan bölümleri kontrol et."))+
        note("Bu rehberde gezegen değiştirerek kuralları karşılaştırabilirsin. Seçimin oyun kaydını veya gezegen kilitlerini değiştirmez.")+
        `<details><summary>Kayıt, yenilgi ve 3B demo</summary><p>Devam Et ile kayıtlı harekâta dön. Bulut kaydını kullanıyorsan cihaz değiştirmeden önce eşitleme durumuna bak. Yenilgide depo durumuna göre kaynak koruma seçeneğini kontrol et. Sarm 3B demosu ilk ${GAME_DATA.demos.sarm3d.waveLimit} dalgayla sınırlıdır ve bu cihazda ayrı kaydedilir.</p></details>`,
      ()=>note("Mavi kubbe şehrin, turuncu çizgi mevcut yol, mor çizgi taslağın. Beyaz ok düşmanın yönünü gösterir. Sen yolu ters yönde uzatırsın.")+
        grid(card("Açık ucu uzat","Ucun kenar komşusu olan boş altıgene tıkla. Şehrin koruma halkası, kuleler ve engeller üzerine yol çizemezsin.",routeArt(0,"Sağa doğru iki hücre uzayan yol")),
        card("Viraj oluştur","Bir sonraki hücreyi farklı yönde seç. Dönüşün iç tarafına kule yeri bırak. Son mor hücreye sağ tıklayarak son adımı geri al.",routeArt(1,"Yukarı dönüp sola ilerleyen yol")),
        card("Yan dal aç","Turuncu yolun ortasına tıkla ve boş bir komşudan devam et. Eski uç açık kalır. Her tam hat kullanılır ve gerekirse dalgaya ek düşman gelir.",routeArt(2,"Ortadan ayrılan ikinci saldırı hattı")),
        card("Kavşak kur","Mor uçtan komşu turuncu hücreye tıkla. Yan yana gelmek bağlantı kurmaz. Yeni bağlantı düşmana kestirme verebilir. En kısa hattı da koru.",routeArt(3,"Eski yola bağlanan alternatif kol")))+
        `<p>Bir hücre birkaç uca komşuysa önce istediğin ucu seç. Çok cepheli haritalarda hakkını hatlar arasında paylaşabilirsin. En az bir geçerli ekleme yaptıktan sonra <b>Yolu Onayla</b> ile bitir.</p>`+
        note(`${p.name} · İlk ${schedule.earlyWaveCount} dalgada ${schedule.earlyWaveCells} hücre hakkın var. Sonrasında 6’nın katlarında ${schedule.everySixWaves}, diğer 3’ün katlarında ${schedule.everyThreeWaves}, kalan dalgalarda ${schedule.defaultWaveCells} hücre kullanabilirsin.`),
      ()=>grid(card("Boyutsal geçit","Yolu kapıya kadar götür. Bağlanınca soluk kapı etkinleşir ve o kol burada biter. Aynı kapıya en fazla dört yol ağzı bağlanabilir.","","◎  Yeni saldırı girişi"),
        card("Risk ve ödül","Geçitten doğan düşmanların canı, kalkanı ve şehir hasarı iki katına çıkar. Öldürdüğünde üç kat kredi kazanırsın. Önce girişin savunmasını hazırla."),
        card("Kaynak merkezleri",`Kredi, demir ve ${p.localResource} merkezlerini haritada bul. U tuşuna basılı tutup bedeli gör ve sol tıkla etkinleştir. Normal merkezler bir kez açılır.`,icon("bank")),
        card("Öncü karakolu","Haritadaki karakolu etkinleştir ve seviyesini artır. Etki alanına giren düşmanlar zehir ve kanama hasarı alır. Mızrak Muhafız Karakolu ise asker gönderen bir kuledir.","","⚑  Alan savunması"))+
        note("Kuleyi yerleştirmeden önce hücrenin arazi bonusunu ve menzilini kontrol et. İleride uzatmak istediğin yol ucunun çevresini boş bırak."),
      ()=>`<p>Kurulum maliyetleri ${p.name} için gösterilir. Kuleyi seçerek hedef önceliğini, odak ateşini ve otomatik yükseltme sırasını ayarla. Öncelikler sırayla denenir. Odak ateşi açıkken kule geçerli hedefi menzilden çıkana veya ölene kadar izler.</p>`+
        grid(...Object.entries(p.towers).map(([id,t])=>card(t.name,towerTips[id],icon(id),`[${t.key}] · ${id==="aegis"?"Hava öncelikli":t.target==="all"?"Kara ve hava":"Kara"} · ${cost({...t.cost,...p.towerCostOverrides?.[id]})}`)))+
        note(`Kuleler 3. seviyeye ulaşabilir. Otomatik yükseltme dalga sonunda kaynak varsa çalışır. R ile geri dönüşüm, kurulum ve yükseltmelere harcadığın kaynakların %${Math.round(p.economy.towerRecycleRefund*100)} kadarını aşağı yuvarlayarak iade eder.`),
      ()=>`<p>Önce binayı, sonra kubbede uygun boş bir şehir hücresini seç. Krediyle inşa et, demir ve ${p.localResource} biriktir. Dalga başında üretim, sonunda temizleme ödülü alırsın.</p>`+
        grid(...Object.entries(p.cityBuildings).map(([id,t])=>card(id==="sarmitMine"?(p.localResourceVisual?.extractorName||p.localResource+" Çıkarıcı"):t.name,buildings[id],icon(id),`[${t.key}] · ${cost(id==="depot"?p.economy.depotUpgradeCosts[0]:t.cost)} · En çok Sv. ${t.max}`))),
      ()=>`<p>${p.hero.name} her dalganın başında rezonansını yeniler. Başlangıç kapasitesi ${p.hero.baseResonance}. Savaş sırasında yeteneği seç ve etki alanının merkezine tıkla.</p>`+
        grid(card("Q · "+a.shock.name,"Bir araya gelen düşmanlara anlık alan hasarı ver. Kubbeye yaklaşan son grubu durdurmak için saklayabilirsin.","",a.shock.resonanceCost+" rezonans"),
        card("E · "+a.ignition.name,"Seçtiğin alandaki kuleleri geçici olarak güçlendir. Çemberi birden fazla kuleyi içine alacak şekilde yerleştir.","",a.ignition.resonanceCost+" rezonans"),
        card("Komuta sancağı","Kampanyada her beş dalgada sunulan seçeneklerden birini seç. Sık kullandığın kuleyi, üretimi veya kubbeyi destekleyen etkileri karşılaştır.",StructureIcons.upgradeArt({id:"commandStandard"},"banner")),
        card("Araştırma ve ganimet","Laboratuvarda araştırmanın maliyetine ve tamamlanacağı dalgaya bak. Haritadaki sandıklara tıkla ve ödülleri topla. Açılmamış sandık varken yeni dalga başlamaz.",icon("lab")))+
        note("Dördüncü dalgadan sonra komutan geliştirmesi sunulduğunda şok hasarı ile ateşleme süresi arasında seçim yap.")+
        [["Araştırmalar",p.researches],["Sancaklar",p.banners],["Ganimet geliştirmeleri",p.perks]].map(([label,items])=>
          `<details><summary>${label} · ${items.length}</summary>${grid(...items.map(item=>card(item.name,item.desc.replaceAll("Sarmit",p.localResource),"",item.waves?item.waves+" dalga":item.maxStacks?"En çok "+item.maxStacks+" kez":"")))}</details>`).join(""),
      ()=>grid(card("Hava birlikleri","Zemin gölgesini ve süzülme hareketini izle. Sadece karaya ateş eden kuleler uçan birimleri vuramaz.",icon("aegis")),
        card("Kalkan taşıyıcı","Koruma alanı içindeki birliklere giden hasarı kalkan karşılar. Taşıyıcı menzile girmeden önce kalkan kırıcı geliştirmeleri hazırla.",icon("resonator")),
        card("İyileştirici","Yeşil artı ve hilal işaretlerini takip et. Kendi canını yeniler. 10. dalgadan sonra çevresindeki birlikleri de iyileştirir."),
        card("Kuluçka ve çağırıcı","Kuluçka ölünce küçük birlikler bırakır. Çağırıcı hayattayken takviye getirebilir. Arkada ikinci bir savunma hattı bırak."))+
        `<h3>${p.name} canlıları</h3><p>Bir düşmana tıklayarak savaş sırasındaki değerlerini incele. Aşağıdaki liste türlerin temel özelliklerini gösterir.</p>`+
        grid(...Object.values(GAME_DATA.planets[p.id].enemies).map(e=>card(e.name,[e.air?"Uçar":"Karadan ilerler",e.boss&&"Boss",e.healer&&"İyileştirir",e.shieldCarrier&&"Kalkan taşır",e.brood&&"Kuluçka",e.summoner&&"Takviye çağırır"].filter(Boolean).join(" · "),"",`Temel can ${e.hp} · Şehir hasarı ${e.cityDamage??1}`))),
      ()=>`<p>${p.name} harekâtında ${p.waves.length} ana dalga var. Bir başlığı açarak beklenen birlikleri gör. Zorluk, özel düşmanlar ve açık yollar dalganın gerçek bileşimini etkileyebilir.</p>`+
        note("Son ana dalgayı tamamlayınca sonsuz savunma açılır. Artık her tur yol çizmen gerekmez. İstersen yeni yol ekle, istersen mevcut ağı koruyup sıradaki dalgayı başlat.")+
        p.waves.map((w,i)=>`<details><summary>${w.title}</summary><p>${w.desc||""}</p><p>${[...new Set(w.groups.map(g=>p.enemies[g.type]?.name||g.type))].join(" · ")}</p></details>`).join(""),
      ()=>grid(...[
        ["Sol tık","Yapı seç, boş hücreye kur, düşmanı incele veya etkin yeteneği kullan."],
        ["Sağ tık","Yol taslağında son mor hücreyi geri al. Normal seçimde iptal et."],
        ["W A S D · Sürükle","Haritayı kaydır. Fare tekerleğiyle yakınlaş veya uzaklaş."],
        ["1–9 ve 0","Savunma kulesi seç. Her kulenin tuşunu kule kartında bulabilirsin."],
        ["Z X C V B N M","Şehir yapısı seç. Tuşlar Şehir ve ekonomi bölümünde listelenir."],
        ["U + sol tık","U’ya basılı tutup imleci yapının üzerine getir. Bedeli kontrol et, tıklayarak bir seviye yükselt veya merkezi aç."],
        ["U + Shift + sol tık","Kaynaklarınla ulaşabileceğin en yüksek seviyenin toplam bedelini görüp onayla."],
        ["R","Seçili veya imlecin altındaki kuleyi geri dönüştür."],
        ["Q ve E","Şok veya ateşleme yeteneğini seç, ardından hedef bölgeye tıkla."],
        ["Boşluk · F / G","Duraklat veya devam et. F ile yavaşlat, G ile hızlandır."],
        ["Tab","İstatistikleri aç veya kapat. Canlı hasar sıralamasında en çok hasar veren kuleyi gör."],
        ["Esc","Etkin seçimi iptal et veya menüyü aç. Rehberdeyken ana menüye dön."]
      ].map(([k,v])=>card(k,v)))
    ];
    article.innerHTML=`<small>${p.name.toLocaleUpperCase("tr-TR")}　 /　 ${index+1} — ${pages.length}</small><h3>${titles[index]}</h3>${pages[index]()}
      <footer><button data-practice>Öğretici Mod’da dene</button><button data-page="${(index+1)%pages.length}">${titles[(index+1)%pages.length]} →</button></footer>`;
    panel.querySelectorAll("nav button").forEach((b,i)=>b.setAttribute("aria-current",String(i===index)));
    article.scrollTop=0;
    if(panel.open) panel.querySelector('nav [aria-current=true]').scrollIntoView({block:"nearest",inline:"nearest"});
  }
  open.onclick=()=>{show(page);panel.showModal()};
  select.onchange=()=>show(page);
  panel.addEventListener("keydown",e=>e.stopPropagation());
  panel.addEventListener("keyup",e=>e.stopPropagation());
  panel.onclick=e=>{
    const b=e.target.closest("button");
    if(!b)return;
    if(b.hasAttribute("data-page")){
      const footer=b.closest("footer");
      show(Number(b.dataset.page));
      if(footer)article.focus();
    }else{
      panel.close();
      if(b.hasAttribute("data-practice"))document.getElementById("menu-training").click();
    }
  };
})();
