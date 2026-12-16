// Custom canvas art from the approved structure design atlas. Presentation only.
(() => {
  let ctx, kind = "", level = 1, aimTarget = { x: 1, y: 0 };
  const getTarget = () => aimTarget;
const A = {
sniper:{n:'Siper-15 Garnizonu',group:'tower',max:3,c:'#83eaff',d:['Savaş siperi içinde iki küçük yeşil asker.','Daha uzun siper hattı ve dört oyuncak asker.','Genişletilmiş mevzi, altı asker ve ek atış basamakları.']},
artillery:{n:'Kızıl Şafak Topçusu',group:'tower',max:3,c:'#ff9854',d:['II. Dünya Savaşı döneminden esinlenen sahra topu; bir namlu ve iki topçu.','İkinci namlu, genişletilmiş kundak ve cephane kutuları.','Üç namlulu ağır top; aynı iki kişilik topçu mürettebatı.']},
aegis:{n:'Aegis Hava Üssü',group:'tower',max:3,c:'#67dcff',d:['Eğik füze rampaları ve iki insan silüetli görevli.','Genişletilmiş rampalar ve üç görevli.','Dört görevli ve komutan; füzeler ateşlenince tüp boşalıp yeniden dolar.']},
outpost:{n:'Mızrak Muhafız Karakolu',group:'tower',max:3,c:'#a8d98b',d:['İki zırhlı asker kapıdan çıkıp tek kara düşmanının yolunu keser.','Üç kişilik birlik ve yükseltilmiş karakol.','Dört kişilik birlik tek hedef seçer: karada süngü, havada yalnız tüfek ateşi.']},
ice:{n:'Kryon Buz Hattı',group:'tower',max:3,c:'#9feeff',d:['Kristal başlık, hedefte menzil çapına yayılan buz parçacıkları.','Menzil dışından merkeze inen daha yoğun buz saldırısı.','Sancak açıkken menzil çemberi boyunca dönen kar fırtınası.']},
chain:{n:'Voltaj Ark Kulesi',group:'tower',max:3,c:'#c197ff',d:['Tesla bobini gövdesi, hedefe elektrik arkı atar.','Yükseltilmiş sargı ve daha güçlü yıldırım atışı.','Pasif statik arklar ve düzenli otomatik elektrik saldırısı.']},
flame:{n:'Kül Ejderi Alev Kulesi',group:'tower',max:3,c:'#ff704b',d:['Kırmızı-sarı-yeşil düşük ısılı alev bulutu.','Mavi, daha sıcak ve yoğun alev bulutu.','Mor-beyaz maksimum sıcaklıkta alev bulutu; lazer değil.']},
gamma:{n:'Helios Gama Dizisi',group:'tower',max:3,c:'#8df18e',d:['Gama ışını hedefe kilitlenince kesintisiz ateş eder.','Gelişmiş çekirdek ve genişletilmiş yayıcı ayaklar.','Sürekli gama ışınına ek, merkez küre çevresinde küçük görsel ışıma parçacıkları.']},
resonator:{n:'Kırıcı Rezonatör',group:'tower',max:3,c:'#f3df78',d:['Tek akort çatalı ve merkez rezonatör.','İkiz kollu çatal, yükseltilmiş köprü ve yeni gövde biçimi.','Üç çatallı rezonans dizisi ve çok katlı merkez çekirdeği.']},
cannon:{n:'Ufuk Mızrağı Ağır Topu',group:'tower',max:3,c:'#d7c6ab',d:['Hedefi takip eden raylı enerji topu ve iki operatör.','Yeni şarj odası ve güç göstergeleri.','Manyetik tutucu kanatlar ve halo izli kavisli mermi.']},
ironMine:{n:'Demir Madeni',group:'city',max:3,c:'#bd9875',d:['Yer altı kazı ağzı, cevher yığını ve küçük vinç.','Derin kuyu kulesi, yürüyen vinç kolu ve cevher taşıyıcıları.','Katmanlı maden şaftı, büyük döner vinç ve ışıklı eritme bacası.']},
sarmitMine:{n:'Sarmit Çıkarıcı',group:'city',max:3,c:'#db85ff',d:['Mor kristal yatağını saran düşük çıkarım çerçevesi.','Kristal yükselir; kesici kollar ve emiş boruları eklenir.','Kristal kulesi, üç eksenli kesici halka ve mor enerji akışı.']},
bank:{n:'Galaktik Banka',group:'city',max:3,c:'#f1c65f',d:['Güvenli kasa kütlesi ve küçük kredi ışıkları.','Kat kat yükselen kasa kanatları, giriş saçağı ve dönen kredi halkası.','Şehir silüetini belirleyen banka kulesi, parlayan kasa tacı ve transfer köprüsü.']},
lab:{n:'Araştırma Laboratuvarı',group:'city',max:1,c:'#59edff',d:['Tek seviyeli araştırma kubbesi ve dönen tarama anteni.']},
depot:{n:'Kuantum Deposu',group:'city',max:3,c:'#efbd72',d:['Alçak modüler stok hangarı ve yük kasaları.','İkinci kat depo modülü, hareketli vinç ve aydınlatılmış yükleme cephesi.','Lojistik kulesi, enerji bacası ve dönen yörünge bağlantı halkası.']},
repair:{n:'Tamir İstasyonu',group:'city',max:1,c:'#78e3b4',d:['Tek seviyeli bakım hangarı; mekanik kol tamir animasyonunu gösterir.']},
market:{n:'Galaktik Pazar Yeri',group:'city',max:1,c:'#f1c65f',d:['Tek seviyeli iki ticaret modülü ve aralarında gidip gelen yük kapsülü.']},
vitaExtractor:{n:'Vita Cevheri Çıkarıcısı · Syame',group:'city',max:3,c:'#63f1bd',d:['Zümrüt cevheri kapsülü ve kesik yüzeyli analiz düzeneği.','İki ayrı arıtma kolu ve serum haznesi.','Yüksek hassasiyetli Vita rafinerisi, çok katlı kristal kilidi.']},
zidenitePit:{n:'Zidenit Ocağı · Zidenh',group:'city',max:3,c:'#80f2a1',d:['Canlı mineral damarı çevresinde kök tutucu iskele.','Büyüyen damar için hareketli kesici kollar ve destek payandaları.','Köktaş mineral yatağını çevreleyen ağır, organik maden kulesi.']},
biospherePurifier:{n:'Döngü Suyu Arıtıcısı · Mihsal',group:'city',max:3,c:'#59ead8',d:['Köşeli su arıtma bloğu ve saydam akış kanalı.','İkinci filtre katı, açık boru köprüsü ve oksijen kulesi.','Biyosfer arıtma istasyonu; katmanlı tanklar ve canlı akış göstergeleri.']},
oceanSeparator:{n:'Okyanus Ayrıştırıcısı · Alıs',group:'city',max:3,c:'#62e8df',d:['Deniz tabanına oturan basınçlı ayrıştırıcı kabuk.','İkiz derin su girişleri, ayaklı pompa kulesi ve kabarcık çıkışı.','Geniş denizaltı toplama tesisi, filtre kolları ve akış göstergeleri.']},
radionicMine:{n:'Radyonik Mineral Ocağı · Mozel',group:'city',max:3,c:'#d5f475',d:['Zırhlı radyasyon madeni ve uyarı ışıklı çekirdek kabı.','Kalın kurşun zırh plakaları ve dışarı taşan maden kolları.','Ağır sığınak tipi reaktör-ocak, çok katlı radyasyon kalkanları.']},
dimensionGate:{n:'Boyut Kapısı',group:'map',max:1,c:'#d8ff55',d:['Tüm gezegen kapılarında aynı, altıgen kırık taş kemerli özgün geçit. Merkez girdabı canlı animasyonludur.']},
pioneerOutpost:{n:'Öncü Karakolu · Harita Merkezi',group:'map',max:3,c:'#d7ff2f',d:['Alçak keşif sığınağı, haberleşme direği ve kapalı ikmal noktası.','Genişleyen saha merkezi; gözetleme kulesi ve dış mevziler eklenir.','Tam gelişmiş ileri üs; komuta kulesi ve daha güçlü savunma çevresi.']},
creditNode:{n:'Kredi Rezervi',group:'map',max:1,c:'#f1c85c',d:['Yüzeye saçılmış eski kredi kasaları ve ışıklı veri rölesi.']},
ironNode:{n:'Demir Damarı',group:'map',max:1,c:'#bdc5cd',d:['Çıplak kaya yarığından çıkan demir cevheri ve işaretleme kazıkları.']},
sarmitNode:{n:'Sarmit Kristal Yatağı',group:'map',max:1,c:'#db85ff',d:['Yüzeyde doğal biçimde büyümüş mor sarmit kristalleri; çıkarıcı binadan bağımsız.']},
vitaNode:{n:'Vita Cevheri Damarı · Syame',group:'map',max:1,c:'#63f1bd',d:['Dağ yüzeyindeki yeşil Vita çıkıntısı ve küçük biyolüminesan parçacıklar.']},
zideniteNode:{n:'Zidenit Kök Damarı · Zidenh',group:'map',max:1,c:'#80f2a1',d:['Canlı kök gibi çatlaklardan yüzeye uzanan zidenit oluşumu.']},
biosphereNode:{n:'Biyosfer Su Gözü · Mihsal',group:'map',max:1,c:'#59ead8',d:['Kaya havzasında toplanan biyosfer suyu; küçük doğal buhar çıkışları.']},
oceanNode:{n:'Okyanus Termal Bacası · Alıs',group:'map',max:1,c:'#62e8df',d:['Deniz tabanındaki mineral bacası ve çevresinde kabarcıklarla akan kaynak.']},
radionicNode:{n:'Radyonik Fay · Mozel',group:'map',max:1,c:'#d5f475',d:['Çatlak zeminden sızan radyonik parıltı; uyarı kristalleriyle işaretli.']}
};

function poly(p,f,s=null,lw=1){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw;ctx.stroke()}}


function line(a,b,c,d,col,w=1){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}


function hex(x,y,r,f,s){const p=[];for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.82])}poly(p,f,s)}


function box(x,y,w,h,depth,color){const edge='#9bb8c3',dark='#1d3544',p=[[x,y],[x+w*.5,y-depth*.34],[x+w,y],[x+w,y+h],[x+w*.5,y+h+depth*.34],[x,y+h]];poly(p,color,edge,1.4);poly([[x,y+h],[x+w*.5,y+h+depth*.34],[x+w*.5,y+h+depth*.68],[x,y+h+depth*.34]],dark);poly([[x+w,y+h],[x+w*.5,y+h+depth*.34],[x+w*.5,y+h+depth*.68],[x+w,y+h+depth*.34]],'#294353')}


function pill(x,y,w,h,r,col,edge){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=col;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=1;ctx.stroke()}}


function base(x,y,s,t){ctx.save();ctx.translate(x,y);hex(0,7,s*1.12,'#0d2637','#4d8296');hex(0,2,s*.91,'#18394c','#80d6e9');hex(0,-4,s*.75,'#102738','#31566a');ctx.restore()}


function soldier(x,y,h,color,kit='rifle',stride=0){ctx.save();ctx.translate(x,y);const swing=Math.sin(stride)*h*.055;ctx.lineCap='round';ctx.lineJoin='round';
 // Human proportions: distinct helmet/head, shoulders, torso, arms, hands, legs and boots.
 ctx.strokeStyle='#17251e';ctx.lineWidth=h*.075;line(-h*.10,-h*.28,-h*.13+swing,-h*.02,'#17251e',h*.075);line(h*.10,-h*.28,h*.13-swing,-h*.02,'#17251e',h*.075);
 line(-h*.13+swing,-h*.02,-h*.18+swing,-h*.01,color,h*.09);line(h*.13-swing,-h*.02,h*.18-swing,-h*.01,color,h*.09);
 if(kit==='marine'){poly([[-h*.19,-h*.62],[-h*.29,-h*.54],[-h*.24,-h*.32],[-h*.12,-h*.27],[h*.12,-h*.27],[h*.24,-h*.34],[h*.29,-h*.54],[h*.18,-h*.62],[h*.10,-h*.57],[-h*.10,-h*.57]],color,'#aab5b8',h*.018);pill(-h*.16,-h*.91,h*.32,h*.20,h*.07,'#c3cdd0','#eef4ef');pill(-h*.25,-h*.73,h*.50,h*.16,h*.04,'#4c5d63','#9da9aa');pill(h*.18,-h*.72,h*.11,h*.29,h*.04,'#34434a','#7c888a');}
 else{poly([[-h*.13,-h*.61],[-h*.20,-h*.54],[-h*.16,-h*.31],[-h*.10,-h*.27],[h*.10,-h*.27],[h*.16,-h*.31],[h*.20,-h*.54],[h*.13,-h*.61]],color,'#b2c09a',h*.016);ctx.beginPath();ctx.arc(0,-h*.72,h*.105,Math.PI,Math.PI*2);ctx.lineTo(h*.11,-h*.66);ctx.lineTo(-h*.11,-h*.66);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#d5ddb9';ctx.lineWidth=h*.018;ctx.stroke();ctx.fillStyle='#26372b';ctx.beginPath();ctx.arc(0,-h*.70,h*.055,0,Math.PI*2);ctx.fill();}
 // Arms and hands stay visible beside the torso; the weapon is a narrow carried rifle, not the body silhouette.
 line(-h*.16,-h*.53,-h*.25,-h*.38,color,h*.075);line(h*.16,-h*.53,h*.24,-h*.40,color,h*.075);line(-h*.25,-h*.38,-h*.27,-h*.33,'#d7d6b2',h*.045);line(h*.24,-h*.40,h*.22,-h*.35,'#d7d6b2',h*.045);
 if(kit!=='unarmed'){line(-h*.10,-h*.48,h*.23,-h*.47,'#27353a',h*.035);line(h*.20,-h*.48,h*.30,-h*.48,'#d4d8cd',h*.022);line(0,-h*.45,0,-h*.35,'#27353a',h*.025)}
 if(kit==='rifle'){pill(-h*.20,-h*.65,h*.09,h*.16,h*.035,'#48543a','#89916f');}ctx.restore()}


// Tower-only materials keep painted surfaces readable without a full-canvas filter.
const TOWER_TINT = Object.freeze({sniper:"#9ae2f1", artillery:"#eca474", aegis:"#83d6ee", outpost:"#aedf90", ice:"#b1e8f4", chain:"#c8aaf3", flame:"#eb866c", gamma:"#97f198", resonator:"#efde87", cannon:"#dccbaf"});
function towerBase(s) {
  hex(0,7,s*1.12,'#263e4d','#638294');
  hex(0,2,s*.91,'#35566a','#88b9c8');
  hex(0,-4,s*.75,'#294354','#527287');
}
function drawTowerIndicators(s,t,color,flash,reducedMotion) {
  const strength=!reducedMotion && Number.isFinite(flash)?Math.max(0,Math.min(1,flash/.27)):0;
  const opacity=ctx.globalAlpha;
  ctx.save();
  // Small inset status panels follow the base surface. A shot briefly brightens them.
  for(let i=0;i<3;i++){
    const x=(i-1)*s*.18, y=s*.36+7;
    const pulse=reducedMotion?0:(Math.sin(t*2.1-i*.85)+1)*.5;
    ctx.globalAlpha=opacity*Math.min(.92,.48+pulse*.20+strength*.23);
    poly([[x-s*.060,y],[x+s*.060,y],[x+s*.045,y+s*.065],[x-s*.075,y+s*.065]],color);
  }
  ctx.restore();
}
function tower(x,y,s,t,flash=0,reducedMotion=false){const z=level,c=TOWER_TINT[kind] || A[kind].c;ctx.save();ctx.translate(x,y);towerBase(s);
 if(kind==='sniper'){
   // A connected zig-zag trench, sandbags, firing steps and small green toy-soldier silhouettes.
   box(-s*.53,-s*.12,s*1.06,s*.27,s*.16,'#4e6247');poly([[-s*.52,-s*.11],[-s*.34,-s*.28],[-s*.08,-s*.17],[s*.13,-s*.29],[s*.52,-s*.11],[s*.46,s*.05],[s*.12,-s*.08],[-s*.10,s*.02],[-s*.34,-s*.08]],'#23413c','#a9b680',2);
   for(let i=0;i<z*2;i++){let px=-s*.43+i*(s*.86/(z*2-1));pill(px-s*.055,-s*.17,s*.11,s*.10,4,'#909e67','#c7cc92')}
   for(let i=0;i<z*2;i++){let px=-s*.36+i*(s*.72/(z*2-1));soldier(px,-s*.01,27,'#5d7643','rifle',t*7+i)}
   poly([[-s*.51,s*.04],[-s*.34,s*.14],[-s*.09,s*.06],[s*.13,s*.16],[s*.51,s*.04],[s*.47,s*.15],[s*.12,s*.25],[-s*.13,s*.16],[-s*.35,s*.24]],'#5a6b46','#a9b680',2);
   for(let i=0;i<z;i++){let px=-s*.30+i*s*.30;box(px-s*.055,-s*.32,s*.11,s*.18,s*.06,'#667454');line(px,-s*.34,px,-s*.47,'#cdd9b1',2)}
 }
 else if(kind==='artillery'){
   // WWII field-howitzer silhouette: trail carriage, two wheels, breech and one extra barrel at each tier.
   box(-s*.36,-s*.02,s*.72,s*.26,s*.18,'#5e5847');
   for(const d of [-1,1]){ctx.beginPath();ctx.arc(d*s*.36,s*.16,s*.18,0,Math.PI*2);ctx.fillStyle='#2d3d3d';ctx.fill();ctx.strokeStyle='#a49673';ctx.lineWidth=4;ctx.stroke();ctx.beginPath();ctx.arc(d*s*.36,s*.16,s*.06,0,Math.PI*2);ctx.fillStyle='#cbbd94';ctx.fill();line(d*s*.36,s*.03,d*s*.36,s*.29,'#857e63',2)}
   poly([[-s*.30,s*.10],[-s*.48,s*.30],[-s*.43,s*.34],[-s*.08,s*.17]],'#756b4e','#c0b28a');poly([[s*.30,s*.10],[s*.48,s*.30],[s*.43,s*.34],[s*.08,s*.17]],'#756b4e','#c0b28a');
   const target=getTarget(t),barrels=z,aim=Math.atan2(target.y-y,target.x-x);
   for(let i=0;i<barrels;i++){
     const bx=(i-(barrels-1)/2)*s*.19;
     ctx.save();ctx.translate(bx,-s*.18);
     // Project the elevated barrel into the map plane.
     ctx.transform(1,0,-.32*Math.cos(aim)/.7,(.62-.18*Math.sin(aim))/.7,0,0);pill(-s*.055,-s*.69,s*.11,s*.72,3,'#716e59','#cebf99');pill(-s*.075,-s*.70,s*.15,s*.12,3,'#3d4c4c','#e5d5ab');pill(-s*.09,-s*.25,s*.18,s*.16,3,'#91815a','#d2c291');ctx.restore()}
   // Two artillery crew members remain present at every tier.
   soldier(-s*.28,s*.25,25,'#86905d','rifle',t*5);soldier(s*.27,s*.25,25,'#86905d','unarmed',t*5+1);
 }
 else if(kind==='aegis'){
   // Two steerable launcher trays. Missiles point at the selected air target; one cell clears during reload.
   const aimTarget=getTarget(t),heading=Math.atan2(aimTarget.y-y,aimTarget.x-x),ux=Math.cos(heading),uy=Math.sin(heading),cycle=t%2.7,launched=Math.floor(t/2.7)%6;
   box(-s*.43,-s*.02,s*.86,s*.28,s*.17,'#2e5b77');
   for(let idx=0;idx<6;idx++){const side=idx<3?-1:1,lane=idx%3,offset=side*s*.18+(lane-1)*s*.10,px=ux*s*.24-uy*offset,py=uy*s*.24+ux*offset,reload=idx===launched&&cycle>.18&&cycle<1.30;line(px-ux*s*.12,py-uy*s*.12,px+ux*s*.13,py+uy*s*.13,'#80a1ab',5);if(!reload){ctx.save();ctx.translate(px,py);ctx.rotate(heading+Math.PI/2);pill(-s*.035,-s*.22,s*.07,s*.30,5,'#d5dcd5','#f6fefe');poly([[-s*.035,-s*.21],[0,-s*.29],[s*.035,-s*.21]],'#edf9fd','#ffffff');ctx.restore()}else{ctx.strokeStyle='#486274';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px,py,4,0,Math.PI*2);ctx.stroke()}}
   box(-s*.18,-s*.38,s*.36,s*.34,s*.12,'#356c86');for(const side of [-1,1])box(side*s*.29,-s*.38,s*.19,s*.28,s*.09,'#40738a');
   const crew=z===1?2:z===2?3:4;for(let i=0;i<crew;i++){const px=(i-(crew-1)/2)*s*.18;soldier(px,s*.27,24,i===crew-1&&z===3?'#bab37a':'#7a8f95','unarmed',t*2+i);if(i===crew-1&&z===3){ctx.fillStyle='#efd58b';ctx.fillRect(px-3,s*.27-14,6,2)}}
 }
 else if(kind==='outpost'){
   // Armored guard station. Human power-armored troops step out of the door and file onto the route.
   box(-s*.45,-s*.11,s*.90,s*.36,s*.2,'#445c54');poly([[-s*.47,-s*.1],[0,-s*.47],[s*.47,-s*.1]],'#698273','#c3d6b1',2);box(-s*.14,-s*.12,s*.28,s*.36,s*.1,'#1b3036');pill(-s*.14,-s*.12,s*.28,s*.08,3,'#9fce93','#d8f7c6');
   if(z>=2){box(-s*.42,-s*.40,s*.18,s*.29,s*.1,'#59786d');box(s*.24,-s*.40,s*.18,s*.29,s*.1,'#59786d');line(-s*.34,-s*.43,-s*.34,-s*.61,'#bdddb1',3);line(s*.34,-s*.43,s*.34,-s*.61,'#bdddb1',3)}
   if(z===3){poly([[-s*.30,-s*.46],[0,-s*.76],[s*.30,-s*.46]],'#8aa492','#daebcb',2)}
 }
 else if(kind==='ice'){
   box(-s*.31,-s*.10,s*.62,s*.38,s*.2,'#2b6383');for(let i=0;i<z+2;i++){const a=i*Math.PI*2/(z+2)-Math.PI/2,px=Math.cos(a)*s*.42,py=-s*.25+Math.sin(a)*s*.28,hh=s*(.31+(i%2)*.13+z*.035);poly([[px-s*.10,py+hh*.42],[px-s*.07,py-hh*.42],[px,py-hh*.64],[px+s*.10,py-hh*.42],[px+s*.12,py+hh*.42]],i%2?'#8ce0ef':'#c5f1f7','#e7fcfc')}
   for(let i=0;i<5;i++){const a=t*.6+i*Math.PI*2/5;ctx.fillStyle='#def8fb';ctx.beginPath();ctx.arc(Math.cos(a)*s*.53,-s*.18+Math.sin(a)*s*.27,3,0,Math.PI*2);ctx.fill()}
 }
 else if(kind==='chain'){
   // Tesla coil stack: concentric physical windings around an iron core, with no floating orbital ring.
   box(-s*.30,-s*.03,s*.60,s*.33,s*.18,'#4f4170');box(-s*.12,-s*.67,s*.24,s*.67,s*.12,'#5b6d7d');for(let i=0;i<z+2;i++){const yy=-s*(.18+i*.13);ctx.beginPath();ctx.ellipse(0,yy,s*(.23+i*.025),s*.085,0,0,Math.PI*2);ctx.strokeStyle=i%2?'#e3d3f9':c;ctx.lineWidth=5;ctx.stroke()}poly([[-s*.19,-s*.67],[0,-s*.91],[s*.19,-s*.67]],'#8d88a2','#ece3fb',2);ctx.shadowColor=c;ctx.shadowBlur=5;ctx.beginPath();ctx.arc(0,-s*.84,s*.055,0,Math.PI*2);ctx.fillStyle='#fef6fe';ctx.fill();ctx.shadowBlur=0;
   if(z===3){for(let i=0;i<4;i++){const a=t*4+i*1.4;line(Math.cos(a)*s*.20,-s*.82+Math.sin(a)*s*.08,Math.cos(a+1)*s*.53,-s*.47+Math.sin(a+1)*s*.13,'#ebdcfa',2)} }
 }
 else if(kind==='flame'){
   box(-s*.34,-s*.15,s*.68,s*.46,s*.2,'#7a4237');
   // Dragon-shaped burner: brow, snout, nostrils and jaw read as a creature head.
   poly([[-s*.34,-s*.23],[-s*.30,-s*.55],[-s*.14,-s*.48],[-s*.02,-s*.63],[s*.22,-s*.56],[s*.36,-s*.35],[s*.24,-s*.19],[s*.04,-s*.25],[-s*.10,-s*.16]],'#b14d36','#f1c69b',2);poly([[-s*.16,-s*.25],[s*.34,-s*.31],[s*.20,-s*.18],[-s*.12,-s*.14]],'#66332f','#efb48b');ctx.fillStyle='#f5ebb8';ctx.fillRect(s*.11,-s*.45,s*.06,s*.035);poly([[-s*.24,-s*.50],[-s*.34,-s*.67],[-s*.11,-s*.52]],'#df8554','#f3d3a8');if(z>=2){poly([[-s*.28,-s*.28],[-s*.52,-s*.12],[-s*.30,s*.01],[-s*.08,-s*.17]],'#87443a','#eca071',2);poly([[s*.16,-s*.28],[s*.46,-s*.10],[s*.28,s*.05],[s*.06,-s*.16]],'#87443a','#eca071',2)}if(z===3){poly([[-s*.16,-s*.55],[-s*.22,-s*.83],[-s*.02,-s*.62]],'#d89461','#f5dfb7',2);poly([[s*.13,-s*.53],[s*.31,-s*.80],[s*.30,-s*.49]],'#d89461','#f5dfb7',2);poly([[-s*.20,-s*.12],[s*.30,-s*.16],[s*.18,-s*.04],[-s*.16,-s*.02]],'#e88d53','#f2d2a1',1)}
   const flamePal=[['#e54842','#eab463','#97d45c'],['#1e69de','#4fabe7','#7edbed'],['#6829dd','#ab6eeb','#fefbfe']][z-1];for(const d of [-1,1]){ctx.save();ctx.translate(d*s*.28,-s*.29);ctx.rotate(Math.sin(t*5+d)*.06);ctx.globalAlpha=.82;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.15,-s*(.24+z*.035),s*.03,-s*(.52+z*.07));ctx.quadraticCurveTo(s*.32,-s*.30,s*.20,0);ctx.fillStyle=flamePal[0];ctx.fill();ctx.beginPath();ctx.moveTo(s*.05,0);ctx.quadraticCurveTo(s*.09,-s*.20,s*.09,-s*.33);ctx.quadraticCurveTo(s*.23,-s*.18,s*.16,0);ctx.fillStyle=flamePal[1];ctx.fill();ctx.beginPath();ctx.arc(s*.09,-s*.18,s*.035,0,Math.PI*2);ctx.fillStyle=flamePal[2];ctx.fill();ctx.restore()}
 }
 else if(kind==='gamma'){
   box(-s*.31,-s*.05,s*.62,s*.36,s*.19,'#3d6448');for(const d of [-1,1]){poly([[d*s*.22,-s*.05],[d*s*.48,s*.16],[d*s*.43,s*.27],[d*s*.16,s*.10]],'#60865e','#b7de9c',2)}box(-s*.14,-s*.53,s*.28,s*.50,s*.12,'#5a8257');ctx.shadowColor=c;ctx.shadowBlur=6+Math.sin(t*3)*2;ctx.beginPath();ctx.arc(0,-s*.50,s*(.15+z*.018),0,Math.PI*2);ctx.fillStyle='#c1f199';ctx.fill();ctx.shadowBlur=0;poly([[-s*.15,-s*.64],[0,-s*.86],[s*.15,-s*.64]],'#9adf7f','#e4fad9',2);if(z===3){for(let i=0;i<8;i++){const a=t*.9+i*Math.PI/4,r=s*(.21+.045*Math.sin(t*2+i)),px=Math.cos(a)*r,py=-s*.50+Math.sin(a)*r*.72;ctx.globalAlpha=.38+.32*Math.sin(t*5+i);ctx.fillStyle=i%2?'#dbf7c8':'#f0fadc';ctx.shadowColor='#c1f199';ctx.shadowBlur=3;ctx.beginPath();ctx.arc(px,py,1.5+(i%3)*.45,0,Math.PI*2);ctx.fill();line(px-3,py,px+3,py,'#e6f9d2',.8)}}ctx.globalAlpha=1;ctx.shadowBlur=0
 }
 else if(kind==='resonator'){
   box(-s*.32,-s*.05,s*.64,s*.38,s*.20,'#6e663c');
   if(z===1){line(-s*.22,-s*.10,-s*.22,-s*.50,'#f4e4ad',5);line(s*.22,-s*.10,s*.22,-s*.50,'#f4e4ad',5);line(-s*.22,-s*.50,s*.22,-s*.50,c,7);line(0,-s*.48,0,-s*.75,c,6);ctx.beginPath();ctx.arc(0,-s*.78,s*.09,Math.PI,Math.PI*2);ctx.strokeStyle='#f5ebb7';ctx.lineWidth=5;ctx.stroke()}
   if(z===2){for(const d of [-1,1]){line(d*s*.26,-s*.08,d*s*.26,-s*.53,'#f4e4ad',5);line(d*s*.26,-s*.53,d*s*.10,-s*.69,c,6);line(d*s*.10,-s*.69,d*s*.10,-s*.83,'#f5ebb7',4)}line(-s*.34,-s*.22,s*.34,-s*.22,'#ceb665',5);box(-s*.13,-s*.42,s*.26,s*.16,s*.09,'#9f884b')}
   if(z===3){for(let i=-1;i<=1;i++){const xx=i*s*.22;line(xx,-s*.08,xx,-s*(.56+Math.abs(i)*.09),'#f4e4ad',6);line(xx,-s*(.56+Math.abs(i)*.09),xx+i*s*.12,-s*.82,c,6);line(xx+i*s*.12,-s*.82,xx+i*s*.12,-s*.94,'#f5ebb7',4)}box(-s*.38,-s*.38,s*.76,s*.17,s*.10,'#ac934f');poly([[-s*.13,-s*.42],[0,-s*.58],[s*.13,-s*.42],[0,-s*.26]],'#edda7e','#f5ebb7',2);ctx.beginPath();ctx.arc(0,-s*.38,s*.08,0,Math.PI*2);ctx.fillStyle='#f8f0c9';ctx.fill()}
   for(let i=1;i<=z;i++){ctx.beginPath();ctx.arc(0,-s*.42,s*(.32+i*.11),Math.PI*1.14,Math.PI*1.86);ctx.strokeStyle=`rgba(245,230,129,${.55/i})`;ctx.lineWidth=2;ctx.stroke()}
 }
 else if(kind==='cannon'){
   box(-s*.34,-s*.12,s*.68,s*.45,s*.2,'#605c53');for(const d of [-1,1]){ctx.beginPath();ctx.arc(d*s*.34,s*.18,s*.15,0,Math.PI*2);ctx.fillStyle='#3e4947';ctx.fill();ctx.strokeStyle='#b2aa95';ctx.lineWidth=3;ctx.stroke();poly([[d*s*.22,s*.14],[d*s*.60,s*.32],[d*s*.56,s*.39],[d*s*.18,s*.25]],'#515d59','#cbc9ba')}
   const aimTarget=getTarget(t),aimAngle=Math.atan2(aimTarget.y-y,aimTarget.x-x)+Math.PI/2;ctx.save();ctx.translate(0,-s*.20);ctx.rotate(aimAngle);pill(-s*.13,-s*(.94+z*.10),s*.26,s*(1.02+z*.12),8,'#aea48f','#ece2cc');pill(-s*.18,-s*(1.01+z*.10),s*.36,s*.20,8,'#797d75','#e1d5bc');for(let i=0;i<z-1;i++)line(-s*.12+i*s*.12,-s*.9,-s*.12+i*s*.12,-s*.26,'#ebe0c8',2);ctx.restore();box(-s*.20,-s*.35,s*.40,s*.22,s*.12,'#767d73');for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#94e2f0':'#f0d894';ctx.beginPath();ctx.arc(-s*.12+i*s*.08,-s*.24,2.5,0,Math.PI*2);ctx.fill()}soldier(-s*.36,s*.23,25,'#5e6e67','unarmed',t*2);soldier(s*.36,s*.23,25,'#5e6e67','unarmed',t*2+1)
 }
 drawTowerIndicators(s,t,c,flash,reducedMotion);
 ctx.restore()}


function container(x,y,w,h,color,label){box(x,y,w,h,h*.22,color);ctx.save();ctx.strokeStyle='rgba(225,239,235,.38)';ctx.lineWidth=1;for(let i=1;i<8;i++){let xx=x+w*i/8;line(xx,y+2,xx,y+h*.80,'rgba(220,232,229,.34)',1)}pill(x+w*.12,y+h*.34,w*.32,h*.12,2,'rgba(11,27,37,.62)');ctx.fillStyle='#e6eee4';ctx.font='bold 7px system-ui';ctx.textAlign='left';ctx.fillText(label,x+w*.14,y+h*.44);ctx.restore()}


function city(x,y,s,t){const z=level,c=A[kind].c;ctx.save();ctx.translate(x,y);base(0,0,s,t);
 if(kind==='depot'){
   // Port container stacks: corrugated steel, corner locks, painted freight codes, no hovering halo.
   container(-s*.47,-s*.36,s*.47,s*.27,'#4d7380','Q-17');container(0,-s*.36,s*.47,s*.27,'#a36849','S-04');
   container(-s*.47,-s*.05,s*.47,s*.27,'#53777e','C-21');container(0,-s*.05,s*.47,s*.27,'#736b51','K-08');
   if(z>=2){container(-s*.23,-s*.67,s*.47,s*.27,'#9a7453','V-32');box(-s*.51,s*.24,s*1.02,s*.16,s*.08,'#334c5b');for(const d of [-1,1]){ctx.fillStyle='#e9bd79';ctx.fillRect(d*s*.39,s*.13,s*.055,s*.12)}}
   if(z===3){container(-s*.47,-s*.98,s*.47,s*.27,'#456b83','R-90');container(0,-s*.98,s*.47,s*.27,'#985e50','X-12');box(-s*.08,-s*1.27,s*.16,s*.30,s*.08,'#536b73');line(-s*.48,-s*.80,s*.48,-s*.80,'#d9bd8c',4);line(s*.36,-s*.80,s*.36,-s*.55,'#d9bd8c',2);pill(s*.31,-s*.58,s*.10,s*.06,2,'#e4c17d')}
 }
 else if(kind==='ironMine'){
   // Mine adit, rails, ore carts, visible pickaxe and a working derrick.
   box(-s*.48,-s*.04,s*.96,s*.39,s*.22,'#625142');ctx.beginPath();ctx.moveTo(-s*.30,s*.18);ctx.lineTo(-s*.30,-s*.15);ctx.quadraticCurveTo(-s*.30,-s*.52,0,-s*.52);ctx.quadraticCurveTo(s*.30,-s*.52,s*.30,-s*.15);ctx.lineTo(s*.30,s*.18);ctx.closePath();ctx.fillStyle='#10191d';ctx.fill();ctx.strokeStyle='#bd9568';ctx.lineWidth=6;ctx.stroke();line(-s*.22,s*.10,s*.22,s*.10,'#a9a38d',3);line(-s*.18,s*.18,s*.18,s*.18,'#a9a38d',3);for(const d of [-1,1])line(d*s*.15,s*.08,d*s*.15,s*.21,'#858574',2);
   box(-s*.11,-s*.64,s*.22,s*.52,s*.1,'#755c41');line(0,-s*.62,0,-s*.95,'#e2bc88',5);line(-s*.35,-s*.91,s*.35,-s*.91,'#d8bc97',6);line(s*.22,-s*.91,s*.22,-s*.48+Math.sin(t*1.8)*4,'#f5d4a3',2);
   // Oversized pickaxe is a clear icon on the mine roof.
   ctx.save();ctx.translate(s*.40,-s*.58);ctx.rotate(-.45);line(0,-s*.25,0,s*.17,'#c39b67',5);line(-s*.18,-s*.23,s*.18,-s*.23,'#d8d0b7',7);line(-s*.18,-s*.23,-s*.26,-s*.16,'#d8d0b7',4);line(s*.18,-s*.23,s*.28,-s*.16,'#d8d0b7',4);ctx.restore();if(z>1){for(let i=0;i<z;i++)box(-s*.45+i*s*.38,s*.34,s*.22,s*.18,s*.08,'#8a6447');if(z===3){box(s*.25,-s*.65,s*.20,s*.30,s*.12,'#a36e43');box(-s*.43,-s*.50,s*.18,s*.28,s*.1,'#8c7554')}}
 }
 else if(kind==='sarmitMine'){
   box(-s*.43,-s*.10,s*.86,s*.40,s*.2,'#4f385d');for(let i=0;i<z+1;i++){const px=(i-z/2)*s*.30,hh=s*(.43+(i%2)*.15+z*.03);poly([[px-s*.10,s*.12],[px-s*.07,-hh*.65],[px,-hh],[px+s*.12,-hh*.62],[px+s*.1,s*.12]],i%2?'#b37ce1':'#e4aaff','#f3d7ff',1.5)}for(let d of [-1,1]){line(d*s*.30,s*.14,d*s*.44,-s*.34,'#9f78b4',5);poly([[d*s*.39,-s*.34],[d*s*.34,-s*.45],[d*s*.30,-s*.34]],'#d6a7ec','#f3d7ff')}
 }
 else if(kind==='bank'){
   box(-s*.43,-s*.05,s*.86,s*.46,s*.22,'#6b5a35');box(-s*.30,-s*.55,s*.60,s*.48,s*.16,'#94804b');for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#ffdd83':'#ffe9a8';ctx.fillRect(-s*.22+(i%2)*s*.28,-s*.43+Math.floor(i/2)*s*.20,s*.12,s*.07)}poly([[-s*.36,-s*.55],[0,-s*.83],[s*.36,-s*.55]],'#d0b35e','#ffebaa');if(z>1){box(-s*.54,-s*.29,s*.18,s*.62,s*.1,'#887344');box(s*.36,-s*.29,s*.18,s*.62,s*.1,'#887344')}if(z===3){box(-s*.12,-s*1.03,s*.24,s*.52,s*.1,'#a68d51');line(-s*.4,-s*.78,s*.4,-s*.78,'#f6d779',4)}
   // Galactic credit mark: a G cut through by two horizontal bars.
   ctx.fillStyle='#fff0ad';ctx.font=`900 ${s*.42}px Georgia,serif`;ctx.textAlign='center';ctx.fillText('G',0,s*.22);line(-s*.17,s*.06,s*.17,s*.06,'#483a20',3);line(-s*.17,s*.16,s*.17,s*.16,'#483a20',3)
 }
 else if(kind==='lab'){
   // Angular research block with bevelled roof panels; this building has no orbiting ellipses.
   box(-s*.43,-s*.05,s*.86,s*.48,s*.22,'#345466');poly([[-s*.46,-s*.06],[-s*.30,-s*.47],[s*.30,-s*.47],[s*.46,-s*.06]],'#367187','#a5e9f3',2);poly([[-s*.28,-s*.49],[0,-s*.75],[s*.28,-s*.49]],'#5b9aa9','#c3f8ff',2);for(let i=-1;i<=1;i++){line(i*s*.20,-s*.39,i*s*.20,-s*.10,'#9ceafa',3);ctx.fillStyle=i?'#b4f6ff':'#75f1d9';ctx.fillRect(i*s*.20-s*.035,-s*.32,s*.07,s*.07)}
   if(z>=2){box(-s*.61,-s*.14,s*.17,s*.31,s*.1,'#2d596e');box(s*.44,-s*.14,s*.17,s*.31,s*.1,'#2d596e');for(let i=-1;i<=1;i++)line(i*s*.18,-s*.69,i*s*.18,-s*.55,'#d8fbff',2)}if(z===3){poly([[-s*.15,-s*.75],[0,-s*1.00],[s*.15,-s*.75]],'#8fd3da','#efffff',2);line(0,-s*.99,0,-s*1.18,'#c7ffff',3)}
 }
 else if(kind==='repair'){
   box(-s*.48,-s*.08,s*.96,s*.43,s*.24,'#38574e');poly([[-s*.5,-s*.08],[0,-s*.47],[s*.5,-s*.08]],'#537267','#a5e4c5');pill(-s*.22,s*.04,s*.44,s*.31,5,'#122b2b','#8cf2c6');
   // Red cross on the roof, plus a clearly shaped open-end wrench on the facade.
   ctx.fillStyle='#d84742';ctx.fillRect(-s*.08,-s*.43,s*.16,s*.38);ctx.fillRect(-s*.20,-s*.30,s*.40,s*.13);
   ctx.save();ctx.translate(s*.27,s*.02);ctx.rotate(-.55);line(0,-s*.20,0,s*.22,'#c7d1c7',s*.07);ctx.beginPath();ctx.arc(0,-s*.23,s*.12,Math.PI*.12,Math.PI*.88);ctx.strokeStyle='#d8dfd8';ctx.lineWidth=s*.065;ctx.stroke();ctx.beginPath();ctx.arc(0,s*.24,s*.09,0,Math.PI*2);ctx.fillStyle='#384d48';ctx.fill();ctx.strokeStyle='#d8dfd8';ctx.stroke();ctx.restore();
   ctx.save();for(let i=0;i<(z===1?1:z===2?2:3);i++){const side=i===0?1:i===1?-1:0;ctx.save();ctx.translate(side*s*.12+Math.sin(t*1.3+i)*s*.08,-s*(.28+(i===2?.12:0)));ctx.rotate(Math.sin(t*2+i)*.17);line(0,0,s*.17,-s*.19,'#b8e8ce',7);line(s*.17,-s*.19,s*.24,-s*.39,'#a5ecc9',6);ctx.beginPath();ctx.arc(s*.24,-s*.4,7,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();ctx.restore()}ctx.restore();if(z>=2){box(-s*.58,-s*.25,s*.18,s*.34,s*.1,'#467061');box(s*.40,-s*.25,s*.18,s*.34,s*.1,'#467061')}if(z===3){poly([[-s*.50,-s*.48],[0,-s*.86],[s*.5,-s*.48]],'#71937b','#b6f1cb');line(0,-s*.86,0,-s*1.08,c,4)}
 }
 else if(kind==='market'){
   box(-s*.50,-s*.03,s*.47,s*.39,s*.22,'#665638');box(s*.04,-s*.18,s*.46,s*.54,s*.23,'#806b3d');poly([[-s*.53,-s*.04],[-s*.27,-s*.34],[0,-s*.04]],'#c19d52','#ffdd83');poly([[s*.02,-s*.19],[s*.27,-s*.51],[s*.53,-s*.19]],'#d0b15f','#ffe49a');for(let i=0;i<3;i++){ctx.fillStyle='#ffdf86';ctx.fillRect(-s*.4+i*s*.14,s*.07,s*.07,4);ctx.fillRect(s*.13+i*s*.10,-s*.02,s*.06,4)}if(z>=2){box(-s*.70,-s*.39,s*.18,s*.43,s*.1,'#806c49');box(s*.53,-s*.44,s*.18,s*.48,s*.1,'#8c7547');line(-s*.55,-s*.45,s*.62,-s*.48,'#e8cb7a',4)}if(z===3){box(-s*.13,-s*.89,s*.26,s*.42,s*.13,'#a88d52');for(let i=0;i<3;i++)box(-s*.4+i*s*.4,-s*.66,s*.19,s*.18,s*.08,'#90794b')}
   // Merchant's balance: upright post, pivot, two hanging pans and an animated beam.
   line(0,-s*.51,0,s*.16,'#e7d08a',5);const tilt=Math.sin(t*1.2)*.055;ctx.save();ctx.rotate(tilt);line(-s*.34,-s*.44,s*.34,-s*.44,'#ffe6a0',5);for(const d of [-1,1]){line(d*s*.28,-s*.43,d*s*.28,-s*.20,'#f2dda5',2);ctx.beginPath();ctx.moveTo(d*s*.43,-s*.20);ctx.lineTo(d*s*.13,-s*.20);ctx.lineTo(d*s*.19,-s*.11);ctx.lineTo(d*s*.37,-s*.11);ctx.closePath();ctx.fillStyle='#c79c52';ctx.fill();ctx.strokeStyle='#f4d783';ctx.stroke()}ctx.restore();
 }
 else if(kind==='vitaExtractor'){
   // Syame: angular green-vein ore crusher feeding a sealed Vita serum vessel.
   box(-s*.47,-s*.02,s*.68,s*.42,s*.20,'#395d54');box(s*.22,-s*.23,s*.25,s*.63,s*.13,'#315f58');poly([[-s*.17,-s*.18],[-s*.08,-s*.55],[0,-s*.68],[s*.12,-s*.51],[s*.17,-s*.16],[0,s*.06]],'#62c89d','#c5ffe7',2);line(-s*.25,-s*.18,-s*.06,-s*.47,'#a0f5c9',3);line(s*.12,-s*.22,s*.25,-s*.44,'#a0f5c9',3);
   for(let i=0;i<z;i++){const vx=-s*.37+i*s*.12;box(vx,-s*.55,s*.08,s*.32,s*.06,'#638a79')}ctx.beginPath();ctx.moveTo(s*.34,-s*.60);ctx.lineTo(s*.42,-s*.60);ctx.lineTo(s*.40,-s*.38);ctx.lineTo(s*.36,-s*.38);ctx.closePath();ctx.fillStyle='#a9ffe0';ctx.fill();ctx.strokeStyle='#e4fff6';ctx.stroke();for(let i=0;i<z+1;i++){ctx.fillStyle=`rgba(107,255,192,${.45+.45*Math.sin(t*3+i)})`;ctx.fillRect(-s*.36+i*s*.11,s*.23,4,4)}
 }
 else if(kind==='zidenitePit'){
   // Zidenh: living ore pushes through cracked ground; root-like braces hold it in place.
   box(-s*.47,-s*.03,s*.94,s*.41,s*.22,'#435344');poly([[-s*.23,s*.10],[-s*.18,-s*.37],[-s*.07,-s*.53],[0,-s*.30],[s*.10,-s*.57],[s*.20,-s*.31],[s*.25,s*.10]],'#8de0a4','#dcffbb',2);for(const d of [-1,1]){poly([[d*s*.40,s*.13],[d*s*.31,-s*.16],[d*s*.19,-s*.34],[d*s*.25,-s*.38],[d*s*.40,-s*.24],[d*s*.49,s*.04]],'#617e55','#b7d98c',2);line(d*s*.40,s*.15,d*s*.23,-s*.23,'#8fa86c',5)}
   for(let i=0;i<z+1;i++){const q=Math.sin(t*2+i)*.5+.5;ctx.fillStyle=`rgba(190,255,155,${.35+q*.6})`;ctx.beginPath();ctx.arc(-s*.18+i*s*.12,-s*.13,3+q*2,0,Math.PI*2);ctx.fill()}if(z===3){poly([[-s*.36,-s*.04],[-s*.28,-s*.48],[-s*.18,-s*.22]],'#758d60','#d4e7a7');poly([[s*.30,-s*.04],[s*.24,-s*.47],[s*.14,-s*.19]],'#758d60','#d4e7a7')}
 }
 else if(kind==='biospherePurifier'){
   // Mihsal: rectangular water-treatment basins, visible channels, filters and an oxygen column.
   box(-s*.49,-s*.06,s*.98,s*.47,s*.22,'#315962');for(let i=0;i<3;i++){const bx=-s*.39+i*s*.28;box(bx,-s*.44,s*.22,s*.37,s*.10,i===1?'#347d82':'#3b6970');ctx.fillStyle='#45cbbf';ctx.globalAlpha=.55+Math.sin(t*2+i)*.22;ctx.fillRect(bx+s*.025,-s*.25,s*.17,s*.12);ctx.globalAlpha=1;line(bx+s*.11,-s*.48,bx+s*.11,-s*.60,'#9cece1',3)}
   line(-s*.40,-s*.50,s*.40,-s*.50,'#83ded4',5);for(let i=0;i<z+2;i++){const px=-s*.34+i*s*.20,py=-s*.34-Math.abs(Math.sin(t*2+i))*s*.05;ctx.beginPath();ctx.arc(px,py,2+i%2,0,Math.PI*2);ctx.fillStyle='#c4fff3';ctx.fill()}if(z>=2){box(-s*.08,-s*.77,s*.16,s*.28,s*.08,'#4d8583');line(s*.02,-s*.76,s*.02,-s*.56,'#d6fff2',3)}if(z===3){box(-s*.56,-s*.21,s*.11,s*.38,s*.06,'#498486');box(s*.45,-s*.21,s*.11,s*.38,s*.06,'#498486')}
 }
 else if(kind==='oceanSeparator'){
   // Alıs: pressure-rated deep-sea collector with a reinforced front cone and paired intake arms.
   box(-s*.40,-s*.02,s*.80,s*.39,s*.21,'#24556a');poly([[-s*.36,-s*.04],[-s*.25,-s*.35],[0,-s*.50],[s*.25,-s*.35],[s*.36,-s*.04],[0,s*.12]],'#397d8b','#a5faf0',2);poly([[-s*.18,-s*.05],[0,-s*.25],[s*.18,-s*.05],[0,s*.12]],'#102f42','#b3fff1',2);for(const d of [-1,1]){line(d*s*.30,-s*.10,d*s*.52,-s*.45,'#82dcd5',7);line(d*s*.52,-s*.45,d*s*.54,-s*.61,'#b4fff5',3)}
   for(let i=0;i<z+2;i++){const p=i%2?-1:1,px=p*(s*.30+(i%3)*s*.04),py=-s*.42-(i%3)*s*.10+Math.sin(t*3+i)*4;ctx.beginPath();ctx.arc(px,py,2+i%3,0,Math.PI*2);ctx.fillStyle='#a9fff0';ctx.fill()}if(z===3){poly([[-s*.22,-s*.48],[0,-s*.75],[s*.22,-s*.48]],'#377f8b','#aafff1',2);box(-s*.53,s*.20,s*.20,s*.16,s*.08,'#427281');box(s*.33,s*.20,s*.20,s*.16,s*.08,'#427281')}
 }
 else if(kind==='radionicMine'){
   // Mozel: bunker mine with layered shielding, warning pylons and a non-repeating radiation mark.
   box(-s*.48,-s*.08,s*.96,s*.47,s*.24,'#555b43');poly([[-s*.50,-s*.09],[-s*.36,-s*.46],[s*.36,-s*.46],[s*.50,-s*.09]],'#6a7651','#d4e58b',2);box(-s*.15,-s*.54,s*.30,s*.47,s*.12,'#3e4b3e');ctx.beginPath();ctx.arc(0,-s*.37,s*.18,0,Math.PI*2);ctx.strokeStyle='#d5f475';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#e4ff86';ctx.font=`bold ${s*.25}px system-ui`;ctx.textAlign='center';ctx.fillText('☢',0,-s*.28);
   if(z>=2){for(const d of [-1,1]){box(d*s*.39,-s*.31,s*.15,s*.47,s*.09,'#77805a');ctx.fillStyle='#f0d56b';for(let i=0;i<3;i++)ctx.fillRect(d*s*.39-s*.035,-s*.24+i*s*.11,s*.07,3)}}if(z===3){box(-s*.23,-s*.79,s*.46,s*.25,s*.12,'#7c845e');for(let i=0;i<5;i++)line(-s*.18+i*s*.09,-s*.77,-s*.18+i*s*.09,-s*.57,'#d5f475',2)}
 }
 ctx.restore()}


function mapLandmark(x,y,s,t){const z=level,c=A[kind].c;ctx.save();ctx.translate(x,y);hex(0,8,s*1.13,'#172a30','#607c76');hex(0,3,s*.94,'#293b38','#83988a');
 if(kind==='dimensionGate'){
   // One shared portal silhouette: fractured basalt arch around a living dimensional aperture.
   poly([[-s*.50,s*.18],[-s*.45,-s*.18],[-s*.34,-s*.55],[-s*.20,-s*.51],[-s*.14,-s*.25],[-s*.10,-s*.55],[0,-s*.76],[s*.12,-s*.54],[s*.16,-s*.25],[s*.23,-s*.53],[s*.38,-s*.49],[s*.49,-s*.12],[s*.50,s*.18],[s*.31,s*.13],[s*.26,-s*.18],[s*.17,-s*.35],[s*.09,-s*.14],[s*.06,s*.15],[-s*.08,s*.15],[-s*.10,-s*.12],[-s*.18,-s*.36],[-s*.27,-s*.17],[-s*.31,s*.15]],'#38423a','#c0db91',3);
   poly([[-s*.28,s*.12],[-s*.25,-s*.16],[-s*.15,-s*.31],[-s*.12,-s*.05],[0,s*.10],[s*.12,-s*.04],[s*.15,-s*.30],[s*.26,-s*.12],[s*.28,s*.12],[0,s*.20]],'#102927','#dfff66',2);
   const cx=0,cy=-s*.05,rad=s*.20;ctx.save();ctx.beginPath();ctx.ellipse(cx,cy,rad*.72,rad,0,0,Math.PI*2);ctx.clip();const grad=ctx.createRadialGradient(0,cy,1,0,cy,rad);grad.addColorStop(0,'#f4ffe0');grad.addColorStop(.20,'#c4ff62');grad.addColorStop(.55,'#42d8b1');grad.addColorStop(1,'#142f41');ctx.fillStyle=grad;ctx.fillRect(-rad,cy-rad,rad*2,rad*2);for(let i=0;i<9;i++){const q=(i+1)/9,a=t*.85+i*2.1,rr=rad*q,px=Math.cos(a)*rr,py=cy+Math.sin(a)*rr;ctx.globalAlpha=.24;ctx.beginPath();ctx.arc(px,py,rad*.09,0,Math.PI*2);ctx.fillStyle=i%2?'#e7ff8a':'#74fff1';ctx.fill()}ctx.restore();ctx.beginPath();ctx.ellipse(0,cy,rad*.72,rad,0,0,Math.PI*2);ctx.strokeStyle='#edff9c';ctx.lineWidth=3;ctx.shadowColor='#dfff66';ctx.shadowBlur=22;ctx.stroke();ctx.shadowBlur=0;
   for(let i=0;i<6;i++){const a=t*.32+i*Math.PI/3,px=Math.cos(a)*s*.47,py=-s*.06+Math.sin(a)*s*.39;ctx.fillStyle=i%2?'#b3dc69':'#efffa4';ctx.shadowColor='#cfff69';ctx.shadowBlur=10;ctx.beginPath();ctx.arc(px,py,3+(i%2),0,Math.PI*2);ctx.fill()}ctx.shadowBlur=0;
 }else if(kind==='pioneerOutpost'){
   // Readable field base: low command bunker, open gate, antenna and human-sized perimeter posts.
   box(-s*.43,-s*.10,s*.86,s*.36,s*.20,'#4b5c48');poly([[-s*.48,-s*.10],[-s*.34,-s*.42],[s*.34,-s*.42],[s*.48,-s*.10]],'#77846a','#d8e0a7',2);box(-s*.13,-s*.15,s*.26,s*.41,s*.10,'#102127');pill(-s*.13,-s*.13,s*.26,s*.08,3,'#c9e777','#efffae');
   for(const d of [-1,1]){box(d*s*.48,-s*.03,s*.13,s*.28,s*.07,'#5a684d');line(d*s*.415,-s*.02,d*s*.415,-s*.43,'#d6e28d',3);ctx.beginPath();ctx.arc(d*s*.415,-s*.44,4,0,Math.PI*2);ctx.fillStyle='#e7f39b';ctx.fill()}
   line(0,-s*.42,0,-s*.84,'#c7d28a',4);line(-s*.15,-s*.67,s*.15,-s*.67,'#c7d28a',3);line(-s*.10,-s*.58,s*.10,-s*.58,'#c7d28a',2);
   if(z>=2){box(-s*.57,-s*.26,s*.16,s*.45,s*.08,'#68765a');box(s*.41,-s*.26,s*.16,s*.45,s*.08,'#68765a');for(const d of [-1,1]){line(d*s*.59,s*.04,d*s*.59,-s*.34,'#aab78b',3);line(d*s*.59,-s*.34,d*s*.48,-s*.44,'#aab78b',2)}}
   if(z===3){box(-s*.22,-s*.67,s*.44,s*.26,s*.11,'#65765b');poly([[-s*.25,-s*.67],[0,-s*.91],[s*.25,-s*.67]],'#9aaa75','#e3edb7',2);for(let i=0;i<3;i++)soldier(-s*.19+i*s*.19,s*.20,22,'#77835c','unarmed',t*2+i)}
 }else if(kind==='creditNode'){
   // Scattered vault canisters and a low data relay, no building-shaped extractor.
   for(let i=0;i<5;i++){const px=(i-2)*s*.17,py=s*.05+Math.sin(i*4)*s*.06;box(px-s*.06,py-s*(.20+(i%2)*.07),s*.12,s*.23,s*.07,i%2?'#8a7547':'#a58b51');line(px,py-s*.24,px,py-s*.09,'#ffdf82',2);ctx.fillStyle='#ffe58b';ctx.fillRect(px-s*.025,py-s*.17,s*.05,3)}box(-s*.08,-s*.59,s*.16,s*.40,s*.08,'#59694a');ctx.beginPath();ctx.arc(0,-s*.64,s*.10,0,Math.PI*2);ctx.strokeStyle='#f8d76d';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#fff0a1';ctx.font=`bold ${s*.18}px system-ui`;ctx.textAlign='center';ctx.fillText('₡',0,-s*.57);
 }else if(kind==='ironNode'){
   poly([[-s*.60,s*.15],[-s*.42,-s*.13],[-s*.27,-s*.08],[-s*.13,-s*.39],[s*.02,-s*.13],[s*.18,-s*.48],[s*.34,-s*.12],[s*.52,-s*.25],[s*.61,s*.15]],'#4e5150','#adb7b4',2);for(let i=0;i<6;i++){const px=-s*.34+i*s*.13,py=-s*(.12+(i%3)*.07);poly([[px-s*.06,py+s*.11],[px-s*.03,py-s*.15],[px,py-s*.22],[px+s*.05,py-s*.09],[px+s*.06,py+s*.10]],i%2?'#aab7ba':'#738489','#d6dddb',1)}for(const d of [-1,1]){line(d*s*.48,s*.04,d*s*.48,-s*.30,'#b8ac8b',2);line(d*s*.48,-s*.30,d*s*.40,-s*.24,'#b8ac8b',2)}
 }else if(kind==='sarmitNode'){
   poly([[-s*.58,s*.16],[-s*.42,-s*.07],[s*.46,-s*.08],[s*.59,s*.16]],'#3d3547','#9c83b0',2);for(let i=0;i<7;i++){const px=(i-3)*s*.13,hh=s*(.26+(i%3)*.09);poly([[px-s*.07,s*.13],[px-s*.06,-hh*.65],[px,-hh],[px+s*.07,-hh*.55],[px+s*.08,s*.13]],i%2?'#bb81df':'#e1aaff','#f0d7ff',1.5)}for(let i=0;i<9;i++){const a=t*.3+i*2.4,r=s*(.35+(i%3)*.06);ctx.globalAlpha=.45+.35*Math.sin(t*3+i);ctx.fillStyle='#e8bdff';ctx.beginPath();ctx.arc(Math.cos(a)*r,-s*.10+Math.sin(a)*r*.52,2,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 }else if(kind==='vitaNode'){
   poly([[-s*.56,s*.12],[-s*.35,-s*.14],[-s*.18,-s*.07],[0,-s*.43],[s*.18,-s*.08],[s*.38,-s*.27],[s*.55,s*.12]],'#344a45','#88c7a1',2);for(let i=0;i<4;i++){const px=(i-1.5)*s*.19,hh=s*(.26+(i%2)*.13);poly([[px-s*.09,s*.12],[px-s*.07,-hh*.58],[px,-hh],[px+s*.08,-hh*.55],[px+s*.10,s*.12]],'#58b995','#c4ffe3',2)}for(let i=0;i<7;i++){const a=t*.45+i*2.2;ctx.globalAlpha=.3+.4*Math.sin(t*3+i);ctx.fillStyle='#bdffe0';ctx.beginPath();ctx.arc(Math.cos(a)*s*.43,-s*.14+Math.sin(a)*s*.24,2,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 }else if(kind==='zideniteNode'){
   poly([[-s*.59,s*.16],[-s*.48,-s*.08],[-s*.29,-s*.02],[-s*.17,-s*.22],[0,-s*.09],[s*.12,-s*.34],[s*.26,-s*.04],[s*.45,-s*.15],[s*.60,s*.16]],'#404c3a','#899b69',2);for(const d of [-1,1]){poly([[d*s*.08,s*.15],[d*s*.14,-s*.12],[d*s*.29,-s*.28],[d*s*.33,-s*.20],[d*s*.23,-s*.02],[d*s*.21,s*.15]],'#6f9b66','#bde99a',2);poly([[d*s*.18,-s*.03],[d*s*.33,-s*.18],[d*s*.43,-s*.40],[d*s*.46,-s*.25],[d*s*.34,-s*.02]],'#829b68','#d3f2a5',2)}for(let i=0;i<6;i++){ctx.fillStyle=`rgba(214,255,166,${.4+.4*Math.sin(t*3+i)})`;ctx.beginPath();ctx.arc(-s*.32+i*s*.13,-s*.1,2,0,Math.PI*2);ctx.fill()}
 }else if(kind==='biosphereNode'){
   ctx.beginPath();ctx.ellipse(0,s*.03,s*.52,s*.23,0,0,Math.PI*2);ctx.fillStyle='#254b4b';ctx.fill();ctx.strokeStyle='#78d8c2';ctx.lineWidth=4;ctx.stroke();const g=ctx.createLinearGradient(0,-s*.10,0,s*.28);g.addColorStop(0,'#9affdc');g.addColorStop(.5,'#37b6ac');g.addColorStop(1,'#155b6c');ctx.beginPath();ctx.ellipse(0,s*.02,s*.40,s*.15,0,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();for(let i=0;i<5;i++){const px=(i-2)*s*.17,py=-s*(.16+Math.abs(i-2)*.07)+Math.sin(t*2+i)*3;ctx.globalAlpha=.35+.35*Math.sin(t*3+i);ctx.fillStyle='#bfffee';ctx.beginPath();ctx.arc(px,py,3+i%2,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;for(const d of [-1,1]){poly([[d*s*.39,s*.02],[d*s*.47,-s*.20],[d*s*.50,s*.03],[d*s*.42,s*.16]],'#536b60','#9ef3d1',2)}
 }else if(kind==='oceanNode'){
   poly([[-s*.58,s*.13],[-s*.43,-s*.04],[-s*.33,-s*.13],[s*.33,-s*.13],[s*.46,-s*.02],[s*.59,s*.14]],'#284858','#65bfc0',2);box(-s*.15,-s*.44,s*.30,s*.34,s*.13,'#397c82');for(const d of [-1,1]){poly([[d*s*.10,-s*.41],[d*s*.23,-s*.67],[d*s*.32,-s*.49],[d*s*.25,-s*.34]],'#57bdba','#b2fff3',2);for(let i=0;i<3;i++){const bx=d*s*(.24+i*.06),by=-s*(.72+i*.11)+Math.sin(t*3+i)*4;ctx.globalAlpha=.6;ctx.fillStyle='#c8fff4';ctx.beginPath();ctx.arc(bx,by,3+i%2,0,Math.PI*2);ctx.fill()}}ctx.globalAlpha=1;
 }else if(kind==='radionicNode'){
   poly([[-s*.60,s*.13],[-s*.42,-s*.06],[-s*.28,s*.02],[-s*.11,-s*.22],[s*.03,-s*.06],[s*.18,-s*.30],[s*.31,-s*.02],[s*.48,-s*.12],[s*.60,s*.14]],'#454a3b','#a0a86d',2);ctx.save();ctx.shadowColor='#d5f475';ctx.shadowBlur=22;ctx.strokeStyle='#dbfa72';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-s*.32,s*.07);ctx.lineTo(-s*.13,-s*.06);ctx.lineTo(s*.04,s*.02);ctx.lineTo(s*.20,-s*.14);ctx.lineTo(s*.34,-s*.05);ctx.stroke();ctx.restore();for(let i=0;i<7;i++){const a=t*.4+i*2.4,r=s*(.29+(i%2)*.10);ctx.fillStyle='#e8fa8b';ctx.globalAlpha=.3+.35*Math.sin(t*3+i);ctx.beginPath();ctx.arc(Math.cos(a)*r,-s*.08+Math.sin(a)*r*.4,2,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;for(const d of [-1,1]){poly([[d*s*.40,s*.12],[d*s*.48,-s*.10],[d*s*.55,s*.12]],'#69734b','#d9ec83',2)}
 }
 ctx.restore()}

  function drawModel(context, id, tier, time, x, y, unit, targetX = 1, targetY = 0, renderer = "tower", visual = {}) {
    if (!context || !A[id] || !Number.isFinite(unit) || unit <= 0) return false;
    ctx = context; kind = id; level = Math.max(1, Math.min(A[id].max || 3, Math.round(tier || 1)));
    aimTarget = { x: Number.isFinite(targetX) ? targetX : 1, y: Number.isFinite(targetY) ? targetY : 0 };
    ctx.save();
    try {
      ctx.translate(x, y);
      if (renderer === "tower") {
        const reduced = Boolean(visual.reducedMotion);
        const clock = reduced ? 0 : (Number.isFinite(time) ? time : 0);
        tower(0, 0, unit, clock, visual.fireFlash || 0, reduced);
      }
      else if (renderer === "city") city(0, 0, unit, time || 0);
      else mapLandmark(0, 0, unit, time || 0);
    } finally { ctx.restore(); }
    return true;
  }
  const api = {
    drawTower: (context,id,tier,time,x,y,unit,targetX,targetY,visual) => drawModel(context,id,tier,time,x,y,unit,targetX,targetY,"tower",visual),
    drawBuilding: (context,id,tier,time,x,y,unit) => drawModel(context,id,tier,time,x,y,unit,1,0,"city"),
    drawLandmark: (context,id,tier,time,x,y,unit) => drawModel(context,id,tier,time,x,y,unit,1,0,"map"),
    drawGuard(context,x,y,time,unit,color="#6d816f",heading=0,stride=0) {
      if (!context) return false;
      ctx=context; ctx.save();
      try { ctx.translate(x,y); ctx.rotate(heading+Math.PI/2); soldier(0,0,unit,color,"marine",(time||0)*8+stride); }
      finally { ctx.restore(); }
      return true;
    },
    buildingId(id, planetId) {
      if (A[id]) return id;
      const byPlanet={syame:"vitaExtractor",zidenh:"zidenitePit",mihsal:"biospherePurifier",alis:"oceanSeparator",mozel:"radionicMine"};
      if (id === "localExtractor" || id === "extractor" || id === "sarmitExtractor") return planetId === "sarm" ? "sarmitMine" : byPlanet[planetId];
      return null;
    },
    landmarkId(type, planetId) {
      if (type === "credit") return "creditNode";
      if (type === "iron") return "ironNode";
      if (type === "outpost") return "pioneerOutpost";
      const byPlanet={sarm:"sarmitNode",syame:"vitaNode",zidenh:"zideniteNode",mihsal:"biosphereNode",alis:"oceanNode",mozel:"radionicNode"};
      return byPlanet[planetId] || null;
    },
  };
  window.StructureArt = Object.freeze(api);
})();
