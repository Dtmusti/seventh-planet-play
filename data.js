/*
 * SEVENTH PLANET — içerik tanımları
 *
 * Yeni gezegen eklerken veya denge değiştirirken önce bu dosya düzenlenir.
 * game.js operasyonu bağlar; savaş simulation.js, görünüm renderer dosyalarındadır.
 */
const GAME_DATA = {
  spawnSpacing: { body: [.5,1], shield: [1.5,5] },
  activePlanet: "sarm",
  // Seçilen mod tüm gezegenlerin ortak tehdit eğrisine uygulanır.
  difficulties: {
    easy: { name: "Kolay", description: "Daha az ve dayanıklı düşman; şehir hasarı azalır, başlangıç kaynakları artar.", health: .78, speed: .9, count: .88, cityDamage: .8, startingResources: 1.2, waveReward: 1 },
    normal: { name: "Normal", description: "Oyunun dengelenmiş temel deneyimi.", health: 1, speed: 1, count: 1, cityDamage: 1, startingResources: 1, waveReward: 1 },
    hard: { name: "Zor", description: "Daha kalabalık ve güçlü baskınlar; şehir daha fazla hasar alır.", health: 1.22, speed: 1.08, count: 1.12, cityDamage: 1.2, startingResources: .9, waveReward: 1.1 },
    nightmare: { name: "Kâbus", description: "Acımasız düşmanlar, hızlı hücumlar ve kısıtlı başlangıç kaynakları.", health: 1.48, speed: 1.16, count: 1.25, cityDamage: 1.45, startingResources: .78, waveReward: 1.25 },
  },
  // Ayrı kayıtlı görsel dikey dilim. Kampanya dengesi değişmez.
  demos: {
    sarm3d: {
      title: "Sarm · İlk Savunma",
      towerIds: ["sniper", "ice", "aegis"],
      map: { radius: 9, cityRadius: 2, gateCells: [], cameraLimit: { x: 450, y: 450 } },
      route: { initialRouteCells: 7, initialRoutes: 1, selectionSchedule: { earlyWaveCount: 0, earlyWaveCells: 0, defaultWaveCells: 0, everyThreeWaves: 0, everySixWaves: 0 } },
      fixedPath: [[0,-3],[0,-4],[1,-5],[2,-6],[3,-6],[4,-6],[5,-6]],
      initialTowers: [{ type: "sniper", q: -1, r: -3, level: 2 }, { type: "ice", q: 2, r: -5, level: 2 }, { type: "aegis", q: 4, r: -5, level: 2 }],
      enemyOverrides: { alpha: { hp: 260 } },
      enemyTuning: { stages: [{ from: 1, through: 3, health: .5, speed: .6, shield: 1, upgradePressure: 0 }], introSpeedByWave: { 1: 1, 2: 1, 3: 1 } },
      waves: [
        { title: "1 · İlk Temas", desc: "Aurex sürüsü yaklaşıyor. Hazır kulelerini incele veya yeni savunma kur.", reward: [160, 25], groups: [{ type: "aurex", count: 8, gap: .9 }] },
        { title: "2 · Gökyüzü Alarmı", desc: "Cindervane uçuşuna karşı Aegis, kara birliklerine karşı Kryon devrede.", reward: [200, 35], groups: [{ type: "rollox", count: 5, gap: 1.2 }, { type: "cindervane", count: 7, gap: .85, delay: 2 }] },
        { title: "3 · Aurex Alpha", desc: "Kısa demo finali. Kulelerini yükselt ve Mira Saren'in yeteneklerini kullan.", reward: [260, 45], groups: [{ type: "alpha", count: 1, gap: 1 }, { type: "aurex", count: 6, gap: .8, delay: 2 }] },
      ],
    },
  },

  campaign: {
    title: "Galaktik Savunma Harekâtı",
    planets: [
      { id: "earth", name: "Dünya", role: "Ana dünya", resource: "Kredi ağı", state: "home", note: "İnsanlığın elindekinin kıymetini hatırlatan başlangıç noktası." },
      { id: "sarm", name: "Sarm", role: "Harekât 01", resource: "Sarmit", state: "active", note: "Kubbe şehrini koru, atmosferi kalıcılaştıracak ilk kaynağı güvenceye al." },
      { id: "syame", name: "Syame", role: "Harekât 02", resource: "Ömür Serumu", state: "locked", requires: "sarm", note: "İki rota ve yüksek dağ kolonisi. Sarm tamamlanınca açılır." },
      { id: "zidenh", name: "Zidenh", role: "Harekât 03", resource: "Yaşayan Mineral", state: "locked", requires: "syame", note: "Delik deşik yaşayan gezegende su arayışı başlar." },
      { id: "mihsal", name: "Mihsal", role: "Merkez Dünya", resource: "Su ve biyosfer", state: "locked", requires: "zidenh", note: "Cumhuriyetin merkezi; dört yönden gelen isyan tehdidi." },
      { id: "alis", name: "Alıs", role: "Harekât 05", resource: "Okyanus Kaynakları", state: "locked", requires: "mihsal", note: "Su altı kolonisi ve deniz savunması." },
      { id: "mozel", name: "Mozel", role: "Harekât 06", resource: "Radyonik Mineral", state: "locked", requires: "alis", note: "Radyasyon sığınağı, caydırıcılığın ağır bedeli." },
    ],
  },
  story: {
    title: "Başlangıç Protokolü",
    subtitle: "Yedi gezegenin savunma kaydı",
    scenes: [
      {
        id: "earth",
        image: "assets/story-earth.png",
        title: "Dünya'dan Kaçış",
        caption: "2680'de Dünya hâlâ yeterlidir. Fakat paylaşmayı reddeden insanlık, çözümü yıldızlarda arar.",
        duration: 7600,
        reading: "Dünya, insanlığın elindeki en zengin ve en yaşanabilir dünyadır. Yine de kaynakların adil paylaşılmaması; sefaletin hem yeryüzünde hem de yörüngedeki yeni kolonilerde sürmesine yol açar. Oyuncu, Galaktik Cumhuriyetin şehir savunmasından sorumlu baş komutanı olarak bu çelişkinin tam ortasına girer.",
      },
      {
        id: "sarm",
        image: "assets/story-sarm.png",
        title: "Sarmit ve Kızıl Kubbe",
        caption: "Sarmit, ışık yılı mesafeleri on beş dakikaya indirir. Bedeli ise Sarm'ın kırılgan atmosferidir.",
        duration: 7600,
        reading: "Sarm, Dünya'dan küçük ama insanlığın yıldızlara açılmasını sağlayan Sarmit bakımından eşsiz bir gezegendir. Kubbe şehri, atmosferi ayakta tutan son kalkandır. Aurex sürüleri, Pyrewolf avcıları ve gökyüzündeki Lumidrake'ler bu sınırı dalga dalga sınar; Siper-15, Kızıl Şafak ve Helios dizileri savunmanın ilk omurgasını oluşturur.",
      },
      {
        id: "syame-zidenh",
        image: "assets/story-syame-zidenh.png",
        title: "Ömür ve Çöküş",
        caption: "Syame ömrü uzatır; Zidenh gezegenleri yaşatır. İkisi de insan açgözlülüğünün gölgesindedir.",
        duration: 7600,
        reading: "Syame'in Vita Cevheri işlendiğinde insan ömrünü %250 uzatan bir seruma dönüşür. Zidenh'in yaşayan minerali ise kısa ömründen yüz yıl çalınarak Sarm'ın atmosferini ayakta tutabilir. Bu mucizeler, insanlığın ihtiyacından fazlasını isteme eğilimini görünür kılar: Zidenh sonsuz değildir; binlerce yıl sonra onu tüketmemek için yeni kaynak aramak gerekecektir.",
      },
      {
        id: "republic",
        image: "assets/story-republic.png",
        title: "Cumhuriyetin Bedeli",
        caption: "Mihsal başkent olur, Alıs su taşır, Mozel caydırıcılık vaadiyle yanar.",
        duration: 7600,
        reading: "Mihsal'in Yızlam şehri yeni Galaktik Cumhuriyetin başkentidir; fakat biri adaleti savunan, diğeri iktidar hırsıyla hareket eden iki isyancı güç ortaya çıkar. Alıs'ın okyanusları Zidenh'e umut verirken Mihsal'i koruma kaygısı suyun da metalaşmasına yol açar. Mozel'deki radyonik maden ise caydırıcılık bahanesiyle üretilen gücün, gerçekte kontrol arzusuna dönüştüğünü hatırlatır.",
      },
      {
        id: "commander",
        image: "assets/main-menu-galaxy.png",
        title: "Komutanın Yemini",
        caption: "Yedi gezegen, tek savunma ağı. Her rota bir karar; her kule bir bedel.",
        duration: 7600,
        reading: "Görevin şehirleri korumaktır; ama her savunma hattı aynı zamanda bir tercihtir. Kıt kaynakları kim için kullanacağın, hangi koloniyi önce koruyacağın ve gücü ne kadar ileri taşıyacağın, Cumhuriyetin geleceğini belirler. Yedi Gezegen'in hikâyesi fetih değil, insanlığın zaten sahip olduğu şeyin kıymetini yeniden öğrenme hikâyesidir.",
      },
    ],
  },
  planets: {
    sarm: {
      id: "sarm",
      name: "Sarm",
      cityName: "Sarm Savunma Komutanlığı",
      localResource: "Sarmit",
      localResourceVisual: { icon: "◆", color: "#cb6cff", label: "SARMİT", extractorName: "Sarmit Çıkarıcı" },
      // Acil Savunma Paketi: yeni operasyon ilk dalgada on kulelik bir
      // savunma ve iki pahalı kuleyi S3'e çıkaracak esnekliği taşır.
      startingResources: { credits: 2400, iron: 375, sarmit: 60 },
      towerCostOverrides: {
        outpost: { s: 3 }, ice: { s: 3 }, chain: { s: 3 }, flame: { s: 3 },
        gamma: { s: 3 }, resonator: { s: 3 }, cannon: { s: 3 },
      },
      city: { maxHealth: 30, repair: { credits: 40, sarmit: 1, health: 3 } },
      map: {
        cellSize: 47,
        origin: { x: 560, y: 390 },
        radius: 24,
        cityRadius: 4,
        cameraLimit: { x: 1600, y: 1500 },
        gateCells: [[24, 0], [24, -24], [0, -24], [-24, 0], [-24, 24], [0, 24]],
        // Harita başında var olan, ancak üç hücrelik yakın tarama olmadan
        // görünmeyen taktik arazi değerleri. Koordinat tohumu sayesinde her
        // gezegende rastlantısal görünür, fakat kayıtsız da kalıcıdır.
        tacticalTerrain: {
          seed: 91.731,
          scanRadius: 3,
          weights: { 0: .885, 1: .075, 2: .028, 3: .009, 4: .003 },
        },
      },
      route: {
        testMode: false,
        initialRouteCells: 10,
        branchThresholds: [{ cells: 70, routes: 3 }, { cells: 50, routes: 2 }],
        selectionSchedule: { earlyWaveCount: 3, earlyWaveCells: 6, defaultWaveCells: 6, everyThreeWaves: 4, everySixWaves: 5 },
      },
      campaignActs: [
        { id: "contact", name: "İlk Temas", range: [1, 3], note: "Aurex ve Rollox ile temel savunma hattını kur." },
        { id: "ash", name: "Kızıl Toz", range: [4, 6], note: "Hava tehdidini karşıla; Aurex Alpha ilk komuta sınavıdır." },
        { id: "hunters", name: "Avcı Sürüleri", range: [7, 9], note: "Hız, zırh ve Gravemast baskısını dengele." },
        { id: "shield", name: "Kalkan Krizi", range: [10, 12], note: "Kuluçkayı, enerji kalkanlarını ve alfa liderini çöz." },
        { id: "siege", name: "Obruk Kuşatması", range: [13, 15], note: "Şifacıları ve güçlenen Aegis uçuşlarını ayrıştır." },
        { id: "colossus", name: "Kolozun Gölgesi", range: [16, 18], note: "Kubbe kuşatmasını kır ve Sarm Kolosu’nu durdur." },
      ],
      economy: {
        // Kredi bol kaldığında bütün savunma kararları otomatikleşiyordu.
        // Demir ve Sarmit akışını koruyup kredi eğrisini bilinçli olarak daralttık.
        baseCredits: 30,
        creditsPerWave: 5,
        waveCreditRewardMultiplier: .70,
        baseIron: 5,
        ironPerWave: 1,
        ironMinePerLevel: 3,
        bankPerLevel: 0.30,
        towerRecycleRefund: 0.60,
        marketResearchMultiplier: 1.15,
        cityBuildingUpgradeFactor: 0.55,
        depotUpgradeCosts: [{ c: 80, i: 0, s: 0 }, { c: 180, i: 0, s: 12 }, { c: 320, i: 0, s: 30 }],
        sarmitMineOutput: [0, 6, 11, 17],
        storageCaps: [500, 1200, 4000, 10000],
        marketOffers: [
          { id: "creditToIron", give: { c: 32 }, receive: { i: 4 }, label: "32 kredi → 4 demir" },
          { id: "creditToSarmit", give: { c: 48 }, receive: { s: 3 }, label: "48 kredi → 3 Sarmit" },
          { id: "ironToCredit", give: { i: 5 }, receive: { c: 28 }, label: "5 demir → 28 kredi" },
          { id: "sarmitToCredit", give: { s: 4 }, receive: { c: 40 }, label: "4 Sarmit → 40 kredi" },
        ],
        resourceCenters: {
          total: 51,
          types: { credit: 12, iron: 12, sarmit: 12, outpost: 15 },
          minimumRadius: 5,
          seed: 31.417,
          tiersEveryRadius: 8,
          definitions: {
            credit: { cost: { c: 80, i: 10, s: 0 }, costPerTier: { c: 20, i: 3, s: 0 }, income: { c: 10, i: 0, s: 0 }, incomePerTier: { c: 3, i: 0, s: 0 } },
            iron: { cost: { c: 90, i: 0, s: 2 }, costPerTier: { c: 20, i: 0, s: 1 }, income: { c: 0, i: 3, s: 0 }, incomePerTier: { c: 0, i: 1, s: 0 } },
            sarmit: { cost: { c: 105, i: 12, s: 0 }, costPerTier: { c: 20, i: 3, s: 0 }, income: { c: 0, i: 0, s: 1 }, incomePerTier: { c: 0, i: 0, s: 1 } },
            outpost: { cost: { c: 160, i: 0, s: 0 }, costPerTier: { c: 30, i: 0, s: 0 } },
          },
        },
      },
      hero: {
        name: "Mira Saren",
        baseResonance: 3,
        abilities: {
          shock: { name: "Sarmit Şoku", resonanceCost: 1, baseDamage: 78, damagePerLevel: 20, radius: 82 },
          ignition: { name: "Ateşleme Protokolü", resonanceCost: 2, radius: 180, baseDuration: 4.5, durationPerLevel: 1.3 },
        },
      },
      towers: {
        sniper: { key: "1", name: "Siper-15 Garnizonu", cost: { c: 70, i: 0 }, range: 297.5, damage: 25, rate: 0.95, levelRateReduction: .15, color: "#d6e8ff", target: "all", icon: "⌖" },
        artillery: { key: "2", name: "Kızıl Şafak Topçusu", cost: { c: 105, i: 0 }, range: 308, damage: 19, splash: 56, lavaVisualDuration: 4, lavaVisualCells: 3, rate: 2.325, color: "#ff9c46", target: "ground", icon: "✹" },
        aegis: { key: "3", name: "Aegis Hava Üssü", cost: { c: 92, i: 0 }, range: 190, damage: 20, rate: 0.72, color: "#69dcff", target: "air", airDamageMultiplier: 5, icon: "▲" },
        outpost: { key: "4", name: "Mızrak Muhafız Karakolu", cost: { c: 88, i: 13 }, range: 132, damage: 15, rate: .55, color: "#a9d88b", target: "ground", slow: 1.3, icon: "⚔" },
        // Kryon, sürekli kilitleyen bir hat yerine kısa süreli alan kontrolü
        // sağlar: hedef %35 hıza düşer, dondurma ise kısa ve nadirdir.
        ice: { key: "5", name: "Kryon Buz Hattı", cost: { c: 98, i: 15 }, range: 177, damage: 5.5, rate: 3, fixedInterval: true, color: "#9feeff", target: "ground", slow: 1.15, slowFactor: .35, freezeChance: .04, freezeDuration: 1.5, splash: 30, icon: "❄" },
        chain: { key: "6", name: "Voltaj Ark Kulesi", cost: { c: 118, i: 19 }, range: 210.6, damage: 18, rate: .64, color: "#be91ff", target: "all", chain: 3, icon: "ϟ" },
        flame: { key: "7", name: "Kül Ejderi Alev Kulesi", cost: { c: 102, i: 16 }, range: 177, damage: 17, splash: 55, rate: .4, color: "#ff6e3e", target: "ground", burn: 2.1, icon: "♨" },
        gamma: { key: "8", name: "Helios Gama Dizisi", cost: { c: 135, i: 22 }, range: 196.2, damage: 55, rate: .76, color: "#8cf68d", target: "all", chain: 2, icon: "☢" },
        resonator: { key: "9", name: "Kırıcı Rezonatör", cost: { c: 112, i: 18 }, range: 238, damage: 8, rate: .7, color: "#f5e681", target: "all", expose: 2.5, icon: "◉" },
        cannon: { key: "0", name: "Ufuk Mızrağı Ağır Topu", cost: { c: 155, i: 27 }, range: 778, damage: 1036, rate: 20 / 1.9, levelRateReduction: 2 / 1.9, color: "#d7c6ab", target: "ground", icon: "▰" },
      },
      cityBuildings: {
        ironMine: { key: "Z", name: "Demir Madeni", icon: "⛏", cost: { c: 75, i: 0, s: 0 }, max: 3, note: "+ dalga başı demir" },
        sarmitMine: { key: "X", name: "Sarmit Çıkarıcı", icon: "◆", cost: { c: 85, i: 0, s: 0 }, max: 3, note: "S1: +6 · S2: +11 · S3: +17 Sarmit/dalga" },
        bank: { key: "C", name: "Galaktik Banka", icon: "₡", cost: { c: 95, i: 10, s: 0 }, max: 3, note: "+ taban kredi geliri" },
        lab: { key: "V", name: "Araştırma Laboratuvarı", icon: "⌬", cost: { c: 115, i: 0, s: 0 }, max: 1, note: "Kule hasarı +%10" },
        depot: { key: "B", name: "Kuantum Deposu", icon: "▣", cost: { c: 80, i: 0, s: 0 }, max: 3, note: "S1: 1.200 · S2: 4.000 · S3: 10.000 / kaynak" },
        repair: { key: "N", name: "Tamir İstasyonu", icon: "✚", cost: { c: 90, i: 0, s: 0 }, max: 1, note: "Kubbeyi onar" },
        market: { key: "M", name: "Galaktik Pazar Yeri", icon: "⇄", cost: { c: 85, i: 0, s: 0 }, max: 1, note: "Kredi, demir ve Sarmit arasında takas" },
      },
      perks: [
        { id: "sniper", name: "Keskin Optikler", desc: "Siper-15 hasarı +%20.", apply: "Siper-15 +%20" },
        { id: "artillery", name: "Yoğun Mühimmat", desc: "Topçu hasarı ve patlama alanı +%20.", apply: "Topçu +%20" },
        { id: "aegis", name: "Aegis Güç Hücresi", desc: "Aegis hasarı +%20, menzil +%10.", apply: "Aegis güçlendi" },
        { id: "range", name: "Hedefleme Ağı", desc: "Tüm kulelerin menzili +%12.", apply: "Genel menzil +%12", elite: true },
        { id: "city", name: "Kubbe Takviyesi", desc: "Şehir anında +4 can kazanır.", apply: "Kubbe +4 can" },
        { id: "credit", name: "Acil Tedarik", desc: "Anında 85 kredi al.", apply: "+85 kredi" },
        { id: "allDamage", name: "Ortak Ateş Kontrolü", desc: "Tüm kulelerin hasarı +%12.", apply: "Tüm kule hasarı +%12", elite: true },
        { id: "allRate", name: "Aşırı Yük Ağı", desc: "Tüm kuleler %10 daha hızlı ateş eder.", apply: "Tüm kule atım hızı +%10", elite: true },
        { id: "allShield", name: "Kalkan Kırıcı Mühimmat", desc: "Tüm kulelerin kalkan hasarı +%25.", apply: "Genel kalkan hasarı +%25", elite: true },
        { id: "sniperPierce", name: "Delici İğne", desc: "Siper-15 hasarı +%18 ve kalkan hasarı +%20.", apply: "Siper-15 delici mühimmat", mod: { type: "sniper", damage: .18, shield: .20 }, maxStacks: 1 },
        { id: "sniperScope", name: "Yörünge Dürbünü", desc: "Siper-15 menzili +%16.", apply: "Siper-15 menzili +%16", mod: { type: "sniper", range: .16 }, maxStacks: 1 },
        { id: "artilleryShrapnel", name: "Parçacık Yağmuru", desc: "Kızıl Şafak patlama alanı +%28.", apply: "Topçu alanı +%28", mod: { type: "artillery", splash: .28 }, maxStacks: 1 },
        { id: "artilleryFurnace", name: "Termal Hazne", desc: "Kızıl Şafak yanma süresi +%35.", apply: "Topçu yanması +%35", mod: { type: "artillery", burn: .35 }, maxStacks: 1 },
        { id: "aegisGuidance", name: "Aegis İz Sürümü", desc: "Aegis hasarı +%16, atım hızı +%10.", apply: "Aegis iz sürümü", mod: { type: "aegis", damage: .16, rate: .10 }, maxStacks: 1 },
        { id: "iceDeepfreeze", name: "Derin Don", desc: "Kryon yavaşlatması +%25.", apply: "Kryon yavaşlatması +%25", mod: { type: "ice", slow: .25 }, maxStacks: 1 },
        { id: "iceFracture", name: "Buz Kırığı", desc: "Kryon kalkan hasarı +%30.", apply: "Kryon kalkan kırımı", mod: { type: "ice", shield: .30 }, maxStacks: 1 },
        { id: "chainRelay", name: "Ark Rölesi", desc: "Voltaj Ark Kulesi +1 hedefe sıçrar.", apply: "Voltaj +1 sıçrama", mod: { type: "chain", chain: 1 }, maxStacks: 1 },
        { id: "chainOverload", name: "Statik Taşma", desc: "Voltaj Ark Kulesi hasarı +%15.", apply: "Voltaj hasarı +%15", mod: { type: "chain", damage: .15 }, maxStacks: 1 },
        { id: "flamePressure", name: "Basınçlı Alev", desc: "Kül Ejderi menzili +%18.", apply: "Alev menzili +%18", mod: { type: "flame", range: .18 }, maxStacks: 1 },
        { id: "flameNapalm", name: "Napalm Harmanı", desc: "Kül Ejderi yanması +%32.", apply: "Alev yanması +%32", mod: { type: "flame", burn: .32 }, maxStacks: 1 },
        { id: "gammaPrism", name: "Prizma Mercek", desc: "Helios +1 ek hedefe vurur.", apply: "Helios +1 hedef", mod: { type: "gamma", chain: 1 }, maxStacks: 1 },
        { id: "gammaFocus", name: "Gama Odaklama", desc: "Helios hasarı +%17.", apply: "Helios hasarı +%17", mod: { type: "gamma", damage: .17 }, maxStacks: 1 },
        { id: "gammaRelay", name: "Helios Rezonans Halkası", desc: "Her Helios, menzilindeki diğer kuleleri %16 daha hızlı ateşletir.", apply: "Helios komşu kulelere hız aurası", mod: { type: "gamma", auraRate: .16 }, maxStacks: 1 },
        { id: "resonatorRupture", name: "Rezonans Yarığı", desc: "Kırıcı Rezonatör direnç kırmasını +%30 güçlendirir.", apply: "Rezonatör kırımı +%30", mod: { type: "resonator", expose: .30 }, maxStacks: 1 },
        { id: "resonatorArc", name: "Uzak Rezonans", desc: "Kırıcı Rezonatör menzili +%15.", apply: "Rezonatör menzili +%15", mod: { type: "resonator", range: .15 }, maxStacks: 1 },
        { id: "cannonCapacitor", name: "Ufuk Kapasitörü", desc: "Ufuk Mızrağı hasarı +%24.", apply: "Ufuk hasarı +%24", mod: { type: "cannon", damage: .24 }, maxStacks: 1, elite: true },
        { id: "cannonBreach", name: "Kıta Delici", desc: "Ufuk Mızrağı kalkan hasarı +%45.", apply: "Ufuk kalkan kırımı", mod: { type: "cannon", shield: .45 }, maxStacks: 1, elite: true },
        { id: "guardMedics", name: "Saha Sağlıkçıları", desc: "Mızrak Muhafız askerleri %35 daha fazla canla doğar.", apply: "Muhafız canı +%35", mod: { type: "outpost", guardHealth: .35 }, maxStacks: 1 },
        { id: "guardBlades", name: "Manyetik Mızraklar", desc: "Mızrak Muhafız askerleri +%22 hasar verir.", apply: "Muhafız hasarı +%22", mod: { type: "outpost", guardDamage: .22 }, maxStacks: 1 },
        { id: "networkTargeting", name: "Ağ Hedefleme", desc: "Tüm kulelerin kritik şansı +%6.", apply: "Genel kritik +%6", mod: { crit: .06 }, maxStacks: 1, elite: true },
        { id: "networkArmor", name: "Savaş Alaşımı", desc: "Tüm kulelerin kalkan hasarı +%15.", apply: "Genel kalkan hasarı +%15", mod: { shield: .15 }, maxStacks: 1 },
      ],
      banners: [
        { id: "crimsonStandard", name: "Kızıl Sancak", icon: "⚑", desc: "Tüm savunma kulelerinin hasarı +%10.", apply: "Kızıl Sancak · hasar +%10", mod: { towerDamage: .10 }, maxStacks: 3 },
        { id: "longwatchStandard", name: "Uzun Nöbet Sancağı", icon: "⌁", desc: "Tüm savunma kulelerinin menzili +%12.", apply: "Uzun Nöbet · menzil +%12", mod: { towerRange: .12 }, maxStacks: 3 },
        { id: "rapidStandard", name: "Aşırı Yük Sancağı", icon: "ϟ", desc: "Tüm kulelerin atım aralığı %10 kısalır.", apply: "Aşırı Yük · hız +%10", mod: { towerRate: .10 }, maxStacks: 3 },
        { id: "breachStandard", name: "Yarık Sancağı", icon: "◈", desc: "Tüm kulelerin kalkan hasarı +%20.", apply: "Yarık · kalkan hasarı +%20", mod: { shield: .20 }, maxStacks: 3 },
        { id: "logisticsStandard", name: "İkmal Sancağı", icon: "₡", desc: "Dalga başı kredi geliri +%20.", apply: "İkmal · kredi +%20", mod: { credits: .20 }, maxStacks: 3 },
        { id: "forgeStandard", name: "Dökümhane Sancağı", icon: "⛏", desc: "Dalga başı demir geliri +3.", apply: "Dökümhane · +3 demir", mod: { ironIncome: 3 }, maxStacks: 3 },
        { id: "localStandard", name: "Yerel Akış Sancağı", icon: "◆", desc: "Dalga başı yerel kaynak geliri +2.", apply: "Yerel Akış · +2 kaynak", mod: { localIncome: 2 }, maxStacks: 3 },
        { id: "guardStandard", name: "Muhafız Yemini", icon: "⚔", desc: "Mızrak Muhafız askerleri +%25 can ve +%15 hasar kazanır.", apply: "Muhafız Yemini", mod: { guardHealth: .25, guardDamage: .15 }, maxStacks: 2 },
        { id: "bulwarkStandard", name: "Kubbe Sancağı", icon: "◉", desc: "Normal düşmanların şehre verdiği hasar %20 azalır.", apply: "Kubbe · hasar azaltma %20", mod: { cityArmor: .20 }, maxStacks: 3 },
        { id: "commandStandard", name: "Komuta Sancağı", icon: "✦", desc: "Maksimum Komuta Rezonansı +1 olur.", apply: "Komuta · +1 rezonans", special: "resonance", maxStacks: 2 },
        { id: "targetingStandard", name: "Hedefleme Sancağı", icon: "⌖", desc: "Tüm kulelerin kritik vuruş ihtimali +%6.", apply: "Hedefleme · kritik +%6", mod: { crit: .06 }, maxStacks: 3 },
      ],
      researches: [
        { id: "sniperRounds", name: "Alevli Mermiler", desc: "Siper-15 hasarı +%20.", apply: "Siper-15 araştırması", waves: 2 },
        { id: "cryoLattice", name: "Kriyo Kafesi", desc: "Kryon Buz Hattı yavaşlatması güçlenir.", apply: "Kriyo araştırması", waves: 3 },
        { id: "marketLogic", name: "Ticaret Algoritması", desc: "Dalga başı temel kredi geliri +%15.", apply: "Ekonomi araştırması", waves: 2 },
        { id: "commandReserveI", name: "Komuta Rezonans Deposu I", desc: "Dalga başı Komuta Rezonansı +2 (maksimum 5).", apply: "Komuta kapasitesi +2", waves: 3 },
        { id: "commandReserveII", name: "Komuta Rezonans Deposu II", desc: "Dalga başı Komuta Rezonansı +2 (maksimum 7).", apply: "Komuta kapasitesi +2", waves: 4 },
      ],
      waves: [
        { title: "Dalga 1 - İlk Temas", desc: "12 Aurex yaklaşıyor.", reward: [55, 13], groups: [{ type: "aurex", count: 12, gap: 0.78 }] },
        { title: "Dalga 2 - Zırhlı Sürü", desc: "20 Aurex ve 4 Rollox.", reward: [72, 17], groups: [{ type: "aurex", count: 20, gap: .45 }, { type: "rollox", count: 4, gap: 1.1, delay: 5 }] },
        { title: "Dalga 3 - Uzun Hat", desc: "16 Aurex ve 8 Rollox.", reward: [88, 21], groups: [{ type: "aurex", count: 16, gap: .46 }, { type: "rollox", count: 8, gap: .8, delay: 3.5 }] },
        { title: "Dalga 4 - Toz Kanatlar", desc: "12 Cindervane ve 16 Aurex.", reward: [105, 25], groups: [{ type: "cindervane", count: 12, gap: .58 }, { type: "aurex", count: 16, gap: .48, delay: 1.4 }] },
        { title: "Dalga 5 - Ateş Hattı", desc: "Pyrewolf sürüsü ve zırhlı öncü birlikler.", reward: [125, 31], groups: [{ type: "pyrewolf", count: 8, gap: .75 }, { type: "rollox", count: 12, gap: .62, delay: 2 }, { type: "aurex", count: 10, gap: .44, delay: 4 }] },
        { title: "Dalga 6 - Aurex Alpha", desc: "Mini boss ve hava tehdidi; özel yaratıklar rotaya rastgele katılabilir.", reward: [165, 42], groups: [{ type: "alpha", count: 1, gap: 1 }, { type: "cindervane", count: 8, gap: .5, delay: 1.4 }] },
        { title: "Dalga 7 - Boynuzlu Avcılar", desc: "Tharok avcıları, Pyrewolf sürüsüyle rotayı zorluyor.", reward: [188, 48], groups: [{ type: "tharok", count: 7, gap: .72 }, { type: "pyrewolf", count: 15, gap: .44, delay: 1.7 }, { type: "cindervane", count: 8, gap: .52, delay: 4.2 }] },
        { title: "Dalga 8 - Kızıl Gökyüzü", desc: "Yoğun Cindervane kanatları yer birliklerine perde oluyor.", reward: [216, 54], groups: [{ type: "cindervane", count: 24, gap: .33 }, { type: "aurex", count: 22, gap: .36, delay: 2.4 }, { type: "rollox", count: 7, gap: .85, delay: 5 }] },
        { title: "Dalga 9 - Gravemast", desc: "Obur kemik devi savunma hattını test ediyor.", reward: [275, 68], groups: [{ type: "gravemast", count: 1, gap: 1 }, { type: "rollox", count: 12, gap: .55, delay: 3.8 }] },
        { title: "Dalga 10 - Kuluçka Yarığı", desc: "Tek Broodjaw yavrularla hattı doldururken kalkanlar sürüyü korur.", reward: [290, 74], groups: [{ type: "broodjaw", count: 1, gap: .9 }, { type: "lumidrake", count: 2, gap: 1.1, delay: 1 }, { type: "aurex", count: 25, gap: .31, delay: 1.6 }, { type: "pyrewolf", count: 16, gap: .42, delay: 4.5 }] },
        { title: "Dalga 11 - Mavi Kalkan", desc: "Lumidrake muhafızları saldırganları görünmez duvarlarla koruyor.", reward: [310, 80], groups: [{ type: "lumidrake", count: 4, gap: .9 }, { type: "cindervane", count: 20, gap: .34, delay: 1 }, { type: "aurex", count: 10, gap: .3, delay: 3.4 }] },
        { title: "Dalga 12 - Tharok Apex", desc: "Yırtıcı sürünün alfa lideri, koruyucu uçuşlarla saldırıyor.", reward: [350, 92], groups: [{ type: "tharokApex", count: 1, gap: 1 }, { type: "lumidrake", count: 2, gap: 1, delay: 1 }, { type: "tharok", count: 14, gap: .53, delay: 1.4 }, { type: "pyrewolf", count: 20, gap: .36, delay: 4.3 }] },
        { title: "Dalga 13 - Zehirli Boynuzlar", desc: "Venstag şifacısı ve kalkanlı sürü zırhlı öncüleri ayakta tutuyor.", reward: [365, 97], groups: [{ type: "venstag", count: 1, gap: .72 }, { type: "lumidrake", count: 4, gap: .82, delay: 1.2 }, { type: "rollox", count: 18, gap: .48, delay: 1.5 }, { type: "aurex", count: 30, gap: .28, delay: 4.6 }] },
        { title: "Dalga 14 - Yanan Ufuk", desc: "Alev sürüsü ve iki koruyucu uçuş aynı anda saldırıyor.", reward: [400, 105], groups: [{ type: "pyrewolf", count: 27, gap: .31 }, { type: "lumidrake", count: 2, gap: .9, delay: 1.1 }, { type: "cindervane", count: 28, gap: .28, delay: 1.6 }, { type: "ossivar", count: 1, gap: .58, delay: 5 }] },
        { title: "Dalga 15 - Kızıl Obruk", desc: "Dreadmaw ile birlikte daha güçlü Aegis kanatları yükseliyor.", reward: [455, 119], groups: [{ type: "dreadmaw", count: 1, gap: 1 }, { type: "aegisDrake", count: 4, gap: .78, delay: 1.5 }, { type: "broodjaw", count: 1, gap: .7, delay: 4.7 }, { type: "aurex", count: 24, gap: .3, delay: 2.6 }, { type: "pyrewolf", count: 16, gap: .38, delay: 7.2 }] },
        { title: "Dalga 16 - Son Kabile", desc: "Aegis kanatları Sarm canlılarının bütün alt türlerine eşlik ediyor.", reward: [480, 128], groups: [{ type: "aurex", count: 32, gap: .25 }, { type: "aegisDrake", count: 2, gap: .88, delay: 1 }, { type: "tharok", count: 18, gap: .42, delay: 1.4 }, { type: "venstag", count: 1, gap: .62, delay: 4.5 }, { type: "cindervane", count: 25, gap: .29, delay: 7 }] },
        { title: "Dalga 17 - Kubbe Kuşatması", desc: "Hızlı sürüler güçlü Aegis kalkanlarının ardında ilerliyor.", reward: [530, 142], groups: [{ type: "pyrewolf", count: 35, gap: .24 }, { type: "rollox", count: 22, gap: .42, delay: 1.3 }, { type: "aegisDrake", count: 4, gap: .78, delay: 5.8 }, { type: "ossivar", count: 1, gap: .5, delay: 8 }] },
        { title: "Dalga 18 - Sarm Kolosu", desc: "Tek bir yaşayan enerji kolosu, son sürünün tamamını yönetiyor.", reward: [850, 225], groups: [{ type: "sarmColossus", count: 1, gap: 1 }, { type: "aegisDrake", count: 2, gap: .9, delay: 1.2 }, { type: "cindervane", count: 48, gap: .2, delay: 4.2 }, { type: "pyrewolf", count: 28, gap: .3, delay: 7.5 }] },
      ],
      enemies: {
        aurex: { name: "Aurex", hp: 76, speed: 42, reward: 7, air: false, color: "#f2bf55", radius: 12, cityDamage: 1 },
        rollox: { name: "Rollox", hp: 180, speed: 25, reward: 13, air: false, color: "#938f8a", radius: 16, cityDamage: 1 },
        cindervane: { name: "Cindervane", hp: 70, speed: 62, reward: 11, air: true, color: "#bf7181", radius: 11, cityDamage: 1 },
        pyrewolf: { name: "Pyrewolf", hp: 105, speed: 50, reward: 15, air: false, color: "#ff634c", radius: 12, cityDamage: 1 },
        broodjaw: { name: "Broodjaw", hp: 250, speed: 21, reward: 24, air: false, color: "#75a96e", radius: 18, cityDamage: 3, brood: true, special: true },
        ossivar: { name: "Ossivar", hp: 210, speed: 34, reward: 28, air: false, color: "#d4d0b9", radius: 16, cityDamage: 3, special: true },
        lumidrake: { name: "Lumidrake", hp: 185, speed: 44, reward: 29, air: false, color: "#62a9ff", radius: 15, cityDamage: 3, shieldCarrier: true, shieldHp: 360, shieldRadius: 118 },
        aegisDrake: { name: "Aegis Lumidrake", hp: 260, speed: 41, reward: 38, air: false, color: "#b78cff", radius: 17, cityDamage: 3, shieldCarrier: true, shieldHp: 594, shieldRadius: 132 },
        venstag: { name: "Venstag", hp: 220, speed: 31, reward: 30, air: false, color: "#86c56e", radius: 16, cityDamage: 3, special: true, healer: true, regen: 7 },
        skyreaver: { name: "Gökkıran", hp: 235, speed: 58, reward: 36, air: true, color: "#ff8dd8", radius: 15, cityDamage: 3, special: true },
        riftcaller: { name: "Yarık Çağırıcısı", hp: 390, speed: 28, reward: 48, air: false, color: "#df5cff", radius: 19, cityDamage: 3, special: true, summoner: true, summonInterval: 4.8, summonLimit: 8, rallyRadius: 175 },
        riftling: { name: "Yarık Yavrusu", hp: 132, speed: 76, reward: 5, air: false, color: "#b287ff", radius: 8, cityDamage: 1, summoned: true },
        alpha: { name: "Aurex Alpha", hp: 680, speed: 28, reward: 85, air: false, color: "#ffd15e", radius: 25, cityDamage: 3, boss: true },
        tharok: { name: "Tharok", hp: 165, speed: 37, reward: 17, air: false, color: "#c98852", radius: 15, cityDamage: 1 },
        gravemast: { name: "Gravemast", hp: 1040, speed: 20, reward: 118, air: false, color: "#d4c0aa", radius: 28, cityDamage: 3, boss: true },
        tharokApex: { name: "Tharok Apex", hp: 1240, speed: 31, reward: 132, air: false, color: "#ff985a", radius: 28, cityDamage: 3, boss: true },
        dreadmaw: { name: "Dreadmaw", hp: 1540, speed: 22, reward: 160, air: false, color: "#7e4f5f", radius: 31, cityDamage: 3, boss: true },
        sarmWarden: { name: "Sarm Yutan", hp: 2050, speed: 19, reward: 230, air: false, color: "#ffdf79", radius: 35, cityDamage: 3, boss: true },
        sarmColossus: { name: "Sarm Kolosu", hp: 10576, speed: 15, reward: 720, air: false, color: "#fff0a8", radius: 52, cityDamage: 3, boss: true },
        hatchling: { name: "Yavru", hp: 22, speed: 66, reward: 1, air: false, color: "#99d386", radius: 7, cityDamage: 1 },
      },
      targetingOptions: [["random", "Rastgele"], ["nearest", "Şehre en yakın"], ["farthest", "Şehre en uzak"], ["maxHp", "Canı en yüksek"], ["minHp", "Canı en düşük"], ["boss", "Sadece boss"], ["special", "Sadece özel"], ["shield", "Kalkan taşıyıcısı"], ["healer", "İyileştirici"]],
      outposts: {
        // Öncü Saldırı Karakolu'nun küresel saldırı desteği dört katına
        // çıkarıldı; diğer üç destek özelliği aynı kaldı.
        levels: [null, { damage: .32, crit: .04, shield: .10, range: .15 }, { damage: .60, crit: .08, shield: .12, range: .18 }, { damage: 1.00, crit: .12, shield: .18, range: .20 }],
        stacking: [1, .45, .25, .15, .10, .08, .07, .06, .05, .04, .035, .03, .025, .02, .015],
        upgradeCosts: [{ c: 115, i: 18, s: 7 }, { c: 195, i: 36, s: 16 }],
      },
    },
    // Syame, ikinci oynanabilir harekâttır. Ortak savunma sistemlerini
    // Sarm'dan miras alır; aşağıdaki alanlar yalnız gezegene özgü farklardır.
    syame: {
      id: "syame",
      name: "Syame",
      cityName: "Asterion Zirve Kolonisi",
      localResource: "Vita Cevheri",
      localResourceVisual: { icon: "✥", color: "#63f1bd", label: "VITA", extractorName: "Vita Cevheri Çıkarıcı" },
      role: "Harekât 02 · Yaşam Serumu",
      // Tüm koloniler aynı Acil Savunma Paketi ile başlar. Buradaki sarmit
      // alanı arayüzde Syame'in yerel kaynağı olan Vita Cevheri olarak görünür.
      startingResources: { credits: 2400, iron: 375, sarmit: 60 },
      towerCostOverrides: {},
      city: { maxHealth: 30, repair: { credits: 48, sarmit: 1, health: 3 } },
      map: {
        cellSize: 47,
        origin: { x: 560, y: 390 },
        radius: 24,
        cityRadius: 4,
        cameraLimit: { x: 1600, y: 1500 },
        gateCells: [[24, 0], [24, -24], [0, -24], [-24, 0], [-24, 24], [0, 24]],
        palette: { sky: "#203a5c", ridge: "#bfd8ec", ground: "#557187", city: "#b9edff", path: "#80ddff" },
      },
      environment: {
        scale: "Sarm'ın 6 katı",
        summitMeters: 10957,
        atmosphere: "Belirli yüksekliklerde Dünya ile uyumlu; ek atmosferleştirme gerektirmez.",
        composition: "%8–12 organik madde, ağırlıkla inorganik dağ ekosistemi.",
        resource: "İşlenince Vita Serumu'na dönüşen, insan ömrünü %250 artırabilen doğal cevher.",
      },
      route: {
        testMode: false,
        initialRoutes: 2,
        initialRouteCells: 15,
        // İlk üç dalga için hedef, temel hıza göre yaklaşık %40 daha yavaş
        // bir öğretici akış. Üçüncü dalgada genel hız çarpanı devreye girdiği
        // için ayrı değer kullanılır.
        earlySpeedMultiplier: .56,
        branchThresholds: [{ cells: 70, routes: 3 }, { cells: 50, routes: 2 }],
        selectionSchedule: { earlyWaveCount: 3, earlyWaveCells: 6, defaultWaveCells: 6, everyThreeWaves: 4, everySixWaves: 5 },
        note: "Koloni iki ayrı dağ geçidinden aynı anda saldırı alır.",
      },
      // Syame iki aktif rota ile başladığı için ilk kalkan karşılaşması diğer
      // dünyalardan daha erken gelir. Bu giriş rampası, kristal kalkanların
      // stratejik değerini korurken ilk defa oynayan komutanı bir duvara
      // çarptırmaz; 13. dalgadan sonra küresel zorluk kuralları tam uygulanır.
      enemyTuning: {
        introSpeedByWave: { 1: .56, 2: .56, 3: .28 },
        stages: [
          { from: 4, through: 6, health: 1.65, speed: 1.15, shield: .80, upgradePressure: .35 },
          { from: 7, through: 9, health: 1.95, speed: 1.35, shield: .90, upgradePressure: .65 },
          { from: 10, through: 12, health: 2.45, speed: 1.60, shield: 1, upgradePressure: .85 },
        ],
      },
      hero: {
        name: "Kael Veyr",
        callsign: "Yüksek Geçit Komutanı",
        baseResonance: 3,
        abilities: {
          shock: { name: "Çığ Mührü", resonanceCost: 1, baseDamage: 82, damagePerLevel: 22, radius: 88 },
          ignition: { name: "İrtifa Darbesi", resonanceCost: 2, radius: 190, baseDuration: 4.2, durationPerLevel: 1.4 },
        },
      },
      economy: { baseCredits: 28, creditsPerWave: 5, waveCreditRewardMultiplier: .70, sarmitMineOutput: [0, 5, 10, 16] },
      // Dağ gezegeninin çağırıcı olayı, Sarm'ın yarık türlerini miras almaz.
      // Anaç havada kalır; nadir çağrı ise kara kalkanlı Aeralith'tir.
      riftSummons: { caller: "sporekiteMatriarch", regular: "sporeling", rare: "aeralith", rareChance: .004 },
      campaignActs: [
        { id: "ascent", name: "Yüksek Geçit", range: [1, 3], note: "İki rotayı aynı anda tut; hava sürülerini erken karşıla." },
        { id: "winds", name: "Keskin Rüzgâr", range: [4, 6], note: "Kristal kanatlar ve dağ keçileri geçitleri zorluyor." },
        { id: "cliffs", name: "Uçurum Avı", range: [7, 9], note: "Ashpuma atılımları ve Bouldershell zırhını çöz." },
        { id: "spores", name: "Spor Bulutu", range: [10, 12], note: "Görüş bozan Sporekite sürülerini ayrıştır." },
        { id: "shadows", name: "Gölge Koçları", range: [13, 15], note: "Morrowram ve Lichenspider ağlarını karşıla." },
        { id: "summit", name: "Zirve Hükmü", range: [16, 18], note: "Skydrake sürüsünü Asterion’un üstünde durdur." },
      ],
      waves: [
        { title: "Dalga 1 - İlk Tırmanış", desc: "Craghoof sürüsü ilk geçide iniyor.", reward: [58, 14], groups: [{ type: "craghoof", count: 14, gap: .72 }] },
        { title: "Dalga 2 - İnce Kanatlar", desc: "Razorsail’ler ikinci geçidi yokluyor.", reward: [75, 18], groups: [{ type: "craghoof", count: 14, gap: .48 }, { type: "razorsail", count: 12, gap: .52 }] },
        { title: "Dalga 3 - İki Cephe", desc: "Hava ve kaya yaratıkları eşzamanlı baskı kuruyor.", reward: [94, 23], groups: [{ type: "razorsail", count: 18, gap: .42 }, { type: "ashpuma", count: 9, gap: .68 }] },
        { title: "Dalga 4 - Kristal Rüzgâr", desc: "Aeralith kalkanları geçitleri örüyor.", reward: [112, 28], groups: [{ type: "aeralith", count: 3, gap: .82 }, { type: "craghoof", count: 18, gap: .44 }] },
        { title: "Dalga 5 - Kül Puması", desc: "Ashpuma atılımları savunma aralıklarını test ediyor.", reward: [134, 34], groups: [{ type: "ashpuma", count: 20, gap: .42 }, { type: "razorsail", count: 14, gap: .5 }] },
        { title: "Dalga 6 - Skydrake Keşfi", desc: "İlk dağ ejderhası hava hattını yarıyor.", reward: [172, 44], groups: [{ type: "skydrake", count: 1, gap: 1 }, { type: "sporekite", count: 10, gap: .5 }] },
        { title: "Dalga 7 - Taş Kabuk", desc: "Bouldershell tankları iki geçidi daraltıyor.", reward: [196, 50], groups: [{ type: "bouldershell", count: 8, gap: .72 }, { type: "razorsail", count: 22, gap: .37 }] },
        { title: "Dalga 8 - Alacakaranlık Pençesi", desc: "Vesperclaw gece dalışlarıyla savunmayı bölüyor.", reward: [226, 57], groups: [{ type: "vesperclaw", count: 22, gap: .4 }, { type: "ashpuma", count: 16, gap: .47 }] },
        { title: "Dalga 9 - Zirve Koçu", desc: "Morrowram geçit taşlarını titretiyor.", reward: [286, 70], groups: [{ type: "morrowram", count: 1, gap: 1 }, { type: "bouldershell", count: 10, gap: .62 }] },
        { title: "Dalga 10 - Ağ Geçidi", desc: "Lichenspider sürüsü yol dokusunu değiştiriyor.", reward: [305, 78], groups: [{ type: "lichenspider", count: 2, gap: .9 }, { type: "sporekite", count: 24, gap: .34 }, { type: "craghoof", count: 24, gap: .32 }] },
        { title: "Dalga 11 - Kırık Gökyüzü", desc: "Kristal planörler ve keskin kanatlar birleşiyor.", reward: [332, 86], groups: [{ type: "aeralith", count: 7, gap: .72 }, { type: "razorsail", count: 30, gap: .29 }] },
        { title: "Dalga 12 - Dağ Ejderi", desc: "Skydrake tekrar yükselirken puma sürüsü yaklaşır.", reward: [372, 98], groups: [{ type: "skydrake", count: 1, gap: 1 }, { type: "ashpuma", count: 24, gap: .34 }, { type: "vesperclaw", count: 15, gap: .4 }] },
        { title: "Dalga 13 - Spor Fırtınası", desc: "Görüşü bozan kanatlar zırhlı sürüye perde oluyor.", reward: [390, 104], groups: [{ type: "sporekite", count: 34, gap: .26 }, { type: "bouldershell", count: 16, gap: .5 }, { type: "aeralith", count: 5, gap: .78 }] },
        { title: "Dalga 14 - Gölge Ağ", desc: "Lichenspider ve Morrowram saldırıyı yönlendiriyor.", reward: [430, 113], groups: [{ type: "lichenspider", count: 3, gap: .76 }, { type: "morrowram", count: 1, gap: 1 }, { type: "razorsail", count: 32, gap: .27 }] },
        { title: "Dalga 15 - Dağların Sesi", desc: "İki geçitte dayanıklı tanklar ve ejderha baskısı.", reward: [485, 126], groups: [{ type: "bouldershell", count: 20, gap: .42 }, { type: "skydrake", count: 1, gap: 1 }, { type: "vesperclaw", count: 24, gap: .32 }] },
        { title: "Dalga 16 - Çifte Uçurum", desc: "Hava sürüleri ve puma baskısı eşzamanlı yükseliyor.", reward: [515, 136], groups: [{ type: "ashpuma", count: 30, gap: .27 }, { type: "aeralith", count: 8, gap: .66 }, { type: "sporekite", count: 30, gap: .25 }] },
        { title: "Dalga 17 - Asterion Kuşatması", desc: "İki rota da kristal kalkanların ardında doluyor.", reward: [565, 152], groups: [{ type: "craghoof", count: 38, gap: .23 }, { type: "bouldershell", count: 22, gap: .38 }, { type: "morrowram", count: 2, gap: .9 }] },
        { title: "Dalga 18 - Zirve Hükümdarı", desc: "Tek bir kadim Skydrake, bütün sürüyü Asterion’a sürüyor.", reward: [900, 240], groups: [{ type: "skydrake", count: 1, gap: 1 }, { type: "aeralith", count: 8, gap: .7 }, { type: "vesperclaw", count: 40, gap: .22 }, { type: "ashpuma", count: 28, gap: .28 }] },
      ],
      enemies: {
        razorsail: { name: "Razorsail", hp: 72, speed: 66, reward: 9, air: true, color: "#caecff", radius: 11, cityDamage: 1, role: "Keskin kanatlı sürü" },
        aeralith: { name: "Aeralith", hp: 190, speed: 43, reward: 27, air: false, color: "#9ddcff", radius: 15, cityDamage: 3, shieldCarrier: true, shieldHp: 150, shieldRadius: 96, role: "Kristal kalkanlı kara avcısı" },
        vesperclaw: { name: "Vesperclaw", hp: 116, speed: 72, reward: 15, air: true, color: "#bd8cff", radius: 12, cityDamage: 1, role: "Gece avcısı" },
        sporekite: { name: "Sporekite", hp: 84, speed: 56, reward: 13, air: true, color: "#bdff9d", radius: 11, cityDamage: 1, role: "Spor taşıyıcısı" },
        skydrake: { name: "Skydrake", hp: 1420, speed: 26, reward: 175, air: true, color: "#78c8ff", radius: 30, cityDamage: 3, boss: true, role: "Dağ ejderhası" },
        craghoof: { name: "Craghoof", hp: 118, speed: 39, reward: 10, air: false, color: "#d8e1cc", radius: 13, cityDamage: 1, role: "Zırhlı dağ keçisi" },
        ashpuma: { name: "Ashpuma", hp: 136, speed: 57, reward: 16, air: false, color: "#c99975", radius: 14, cityDamage: 1, role: "Kül puması" },
        bouldershell: { name: "Bouldershell", hp: 290, speed: 23, reward: 25, air: false, color: "#8e9ca2", radius: 19, cityDamage: 3, role: "Taş kabuklu tank" },
        morrowram: { name: "Morrowram", hp: 300, speed: 34, reward: 38, air: false, color: "#9e7de0", radius: 18, cityDamage: 3, special: true, role: "Gölgeli koç" },
        lichenspider: { name: "Lichenspider", hp: 270, speed: 30, reward: 36, air: false, color: "#a7d987", radius: 17, cityDamage: 3, special: true, healer: true, regen: 8, role: "Kayalık ağ örücüsü" },
        sporekiteMatriarch: { name: "Sporekite Anaç", hp: 250, speed: 38, reward: 36, air: true, color: "#e0ffad", radius: 18, cityDamage: 3, special: true, summoner: true, summonInterval: 5.2, summonLimit: 7, rallyRadius: 170, rallyColor: "#bfff86", role: "Spor yavruları çağıran hava varyantı" },
        sporeling: { name: "Spor Yavrusu", hp: 112, speed: 70, reward: 5, air: false, color: "#c9f79f", radius: 8, cityDamage: 1, summoned: true, role: "Sporekite Anaç'ın çağırdığı hızlı yavru" },
      },
      specialEnemyTypes: ["morrowram", "lichenspider"],
      infiniteGroups: { regular: "craghoof", armored: "bouldershell", flying: "razorsail", minorBoss: "morrowram", majorBoss: "skydrake", shield: "aeralith" },
    },
    zidenh: {
      id: "zidenh",
      name: "Zidenh",
      cityName: "Köktaş Obruk Kolonisi",
      localResource: "Zidenit",
      localResourceVisual: { icon: "⬢", color: "#80f2a1", label: "ZİDENİT", extractorName: "Zidenit Ocağı" },
      role: "Harekât 03 · Yaşayan Mineral",
      // Zidenh'in su kıtlığı anlatı ve harita baskısıdır. Ekonominin üç
      // kaynaklı yapısı korunur; sarmit iç alanı arayüzde Zidenit görünür.
      startingResources: { credits: 2400, iron: 375, sarmit: 60 },
      towerCostOverrides: {},
      city: { maxHealth: 30, repair: { credits: 52, sarmit: 1, health: 3 } },
      map: {
        cellSize: 47,
        origin: { x: 560, y: 390 },
        radius: 24,
        cityRadius: 4,
        cameraLimit: { x: 1600, y: 1500 },
        gateCells: [[24, 0], [24, -24], [0, -24], [-24, 0], [-24, 24], [0, 24]],
        palette: { sky: "#132c27", ridge: "#405f4c", ground: "#263d2e", city: "#b5ffca", path: "#9cf27b" },
      },
      environment: {
        scale: "Sarm'ın yaklaşık 60 katı",
        orbit: "460 yerel gün; yaklaşık 1,5 Dünya yılı.",
        atmosphere: "İnsan yaşamına uygundur; yüzeyi obruklar, mağaralar ve seyrek orman parçalarıyla delik deşiktir.",
        water: "Büyük deniz ve göller yok denecek kadar azdır; sınırlı yeraltı suyu yalnız orman dokusunu taşır.",
        resource: "Zidenit yaşayan minerali, gezegenin ömründen on saniye karşılığında Sarm atmosferine yaklaşık yüz yıl destek verir.",
      },
      route: {
        testMode: false,
        // Üç cephe, Syame'in toplam 30 hücrelik açılış ölçeğini korur:
        // üç bağımsız obruk hattı × 10 hücre.
        initialRoutes: 3,
        initialRouteCells: 10,
        earlySpeedMultiplier: .52,
        branchThresholds: [{ cells: 70, routes: 3 }, { cells: 50, routes: 2 }],
        selectionSchedule: { earlyWaveCount: 3, earlyWaveCells: 6, defaultWaveCells: 6, everyThreeWaves: 4, everySixWaves: 5 },
        note: "Üç ayrı obruk hattı koloniyi çevreler; rota hakkı bu cepheler arasında serbestçe dağıtılır.",
      },
      // Üç rota ham canı gereksiz şişirmeden baskı kurar. Girişte oyuncu
      // konumlanmayı öğrenir, son üç perdede yaşayan mineralin gücü belirginleşir.
      enemyTuning: {
        introSpeedByWave: { 1: .52, 2: .52, 3: .44 },
        stages: [
          { from: 1, through: 3, health: 1.00, speed: 1.00, shield: .70, upgradePressure: .15 },
          { from: 4, through: 6, health: 1.35, speed: 1.05, shield: .72, upgradePressure: .25 },
          { from: 7, through: 9, health: 1.60, speed: 1.17, shield: .84, upgradePressure: .40 },
          { from: 10, through: 12, health: 1.90, speed: 1.30, shield: .92, upgradePressure: .60 },
          { from: 13, through: 15, health: 2.25, speed: 1.50, shield: 1.05, upgradePressure: .78 },
          { from: 16, through: 18, health: 2.65, speed: 1.72, shield: 1.18, upgradePressure: .96 },
        ],
      },
      hero: {
        name: "Ilya Koren",
        callsign: "Obruk Hatları Uzmanı",
        baseResonance: 3,
        abilities: {
          shock: { name: "Sismik Kırılma", resonanceCost: 1, baseDamage: 88, damagePerLevel: 24, radius: 90 },
          ignition: { name: "Çekirdek Rezonansı", resonanceCost: 2, radius: 195, baseDuration: 4.4, durationPerLevel: 1.4 },
        },
      },
      economy: { baseCredits: 28, creditsPerWave: 5, waveCreditRewardMultiplier: .70, sarmitMineOutput: [0, 5, 10, 16] },
      // Çağırıcı yaratıklar ve yavruları gezegen verisiyle seçilir. Böylece
      // Sarm'ın Yarık Çağırıcısı başka dünyaya sızmaz.
      riftSummons: { caller: "burrowspore", regular: "sporeling", rare: "mossram", rareChance: .004 },
      campaignActs: [
        { id: "veins", name: "İlk Damar", range: [1, 3], note: "Üç obruk hattına yerleş; mineral sırtlı sürüleri ve ilk hava tehdidini ayır." },
        { id: "shields", name: "Kalkanlı Obruk", range: [4, 6], note: "Yosun koçlarının enerji kalkanını kır; ağır jeot muhafızını durdur." },
        { id: "hunt", name: "Kök Avı", range: [7, 9], note: "Hızlı Sinkjaw'lar ile Hollowwing avını farklı cephelerde çöz." },
        { id: "spores", name: "Spor ve Ağ", range: [10, 12], note: "Çağırıcı sporları ve Lattice Weaver iyileştirmesini ayır." },
        { id: "livingStone", name: "Yaşayan Taş", range: [13, 15], note: "Yaşayan mineralin koruduğu zırhlı sürüyü kuşatma büyümeden kır." },
        { id: "core", name: "Çekirdeğin Bedeli", range: [16, 18], note: "Coremaw'i durdur; gezegenin ömrünü kaynak gibi tüketmenin bedeliyle yüzleş." },
      ],
      waves: [
        { title: "Dalga 1 - İlk Damar", desc: "Veinback sürüsü üç obruk hattını yokluyor.", reward: [60, 15], groups: [{ type: "veinback", count: 18, gap: .70 }] },
        { title: "Dalga 2 - Obruk İzleri", desc: "Sinkjaw'lar mineral damarlarının arasından hızla sızıyor.", reward: [78, 20], groups: [{ type: "veinback", count: 16, gap: .48 }, { type: "sinkjaw", count: 10, gap: .56 }] },
        { title: "Dalga 3 - Buhar Kanatları", desc: "Aquifer Eel sürüsü yeraltı buhar akımlarından yükseliyor.", reward: [98, 25], groups: [{ type: "aquiferEel", count: 12, gap: .50 }, { type: "rootstalker", count: 10, gap: .62 }] },
        { title: "Dalga 4 - Yosun Kalkanı", desc: "Mossram kalkanları savunma atışlarını emmeye başlıyor.", reward: [118, 30], groups: [{ type: "mossram", count: 2, gap: .85 }, { type: "veinback", count: 20, gap: .42 }] },
        { title: "Dalga 5 - Kök Avı", desc: "Rootstalker'lar ve hava akıntısı yılanları birlikte saldırıyor.", reward: [142, 36], groups: [{ type: "rootstalker", count: 20, gap: .40 }, { type: "aquiferEel", count: 14, gap: .48 }] },
        { title: "Dalga 6 - Jeot Muhafızı", desc: "Bir kadim Geodehorn, çöken geçitleri zorluyor.", reward: [178, 45], groups: [{ type: "geodehornElder", count: 1, gap: 1 }, { type: "sinkjaw", count: 18, gap: .42 }] },
        { title: "Dalga 7 - Çöküş Koşusu", desc: "Hızlı obruk avcıları ağır kabukların önünü açıyor.", reward: [204, 52], groups: [{ type: "sinkjaw", count: 26, gap: .34 }, { type: "geodehorn", count: 8, gap: .70 }] },
        { title: "Dalga 8 - Boşluk Aslanı", desc: "Hollowwing, kök avcılarını üç hatta yönlendiriyor.", reward: [236, 60], groups: [{ type: "hollowwing", count: 1, gap: .92 }, { type: "rootstalker", count: 18, gap: .40 }, { type: "aquiferEel", count: 16, gap: .42 }] },
        { title: "Dalga 9 - Ağ Örücüsü", desc: "Lattice Weaver, Mossram'ların kalkanının ardında iyileştiriyor.", reward: [300, 74], groups: [{ type: "latticeWeaver", count: 1, gap: 1 }, { type: "mossram", count: 3, gap: .75 }, { type: "veinback", count: 22, gap: .32 }] },
        { title: "Dalga 10 - Spor Obruğu", desc: "Burrowspore, savunma hattının içinden yeni sürüler çağırıyor.", reward: [325, 82], groups: [{ type: "burrowspore", count: 1, gap: 1 }, { type: "sinkjaw", count: 28, gap: .30 }, { type: "geodehorn", count: 10, gap: .58 }] },
        { title: "Dalga 11 - Nemli Yarık", desc: "Hava akımı yılanları, kalkanlı koçlara perde oluyor.", reward: [352, 90], groups: [{ type: "aquiferEel", count: 32, gap: .27 }, { type: "mossram", count: 5, gap: .66 }] },
        { title: "Dalga 12 - Kadim Koç", desc: "Mossram Elder, obruk ağını sarsan bir hücum başlatıyor.", reward: [394, 102], groups: [{ type: "mossramElder", count: 1, gap: 1 }, { type: "hollowwing", count: 2, gap: .78 }, { type: "rootstalker", count: 22, gap: .32 }] },
        { title: "Dalga 13 - Kök ve Spor", desc: "Ağ örücüler ile spor çağırıcıları aynı anda ilerliyor.", reward: [420, 112], groups: [{ type: "latticeWeaver", count: 2, gap: .78 }, { type: "burrowspore", count: 1, gap: 1 }, { type: "veinback", count: 30, gap: .27 }] },
        { title: "Dalga 14 - Taşan Obruk", desc: "Jeot kabuklar, nem akıntılarının altında ağırlaşıyor.", reward: [462, 124], groups: [{ type: "aquiferEel", count: 34, gap: .25 }, { type: "geodehorn", count: 16, gap: .48 }, { type: "mossram", count: 4, gap: .66 }] },
        { title: "Dalga 15 - Jeot Sarsıntısı", desc: "Kadim Geodehorn, Hollowwing sürüsünü cepheye sürüyor.", reward: [520, 138], groups: [{ type: "geodehornElder", count: 1, gap: 1 }, { type: "hollowwing", count: 2, gap: .72 }, { type: "sinkjaw", count: 32, gap: .27 }] },
        { title: "Dalga 16 - Karanlık Orman", desc: "Kök avcıları, ağ örücülerin iyileştirme ağına sığınıyor.", reward: [552, 148], groups: [{ type: "rootstalker", count: 34, gap: .25 }, { type: "latticeWeaver", count: 2, gap: .78 }, { type: "aquiferEel", count: 30, gap: .25 }] },
        { title: "Dalga 17 - Derinçekirdek Kuşatması", desc: "Bütün obruklar aynı anda yaşayan taşın kalbine açılıyor.", reward: [610, 165], groups: [{ type: "geodehorn", count: 22, gap: .36 }, { type: "mossram", count: 6, gap: .60 }, { type: "burrowspore", count: 2, gap: .90 }, { type: "veinback", count: 36, gap: .23 }] },
        { title: "Dalga 18 - Yaşayan Yutak", desc: "Tek bir Coremaw, Zidenh'in çekirdeğinden koloniyi yutmaya geliyor.", reward: [960, 255], groups: [{ type: "coremaw", count: 1, gap: 1 }, { type: "latticeWeaver", count: 1, gap: .90 }, { type: "aquiferEel", count: 42, gap: .20 }, { type: "rootstalker", count: 28, gap: .25 }] },
      ],
      enemies: {
        veinback: { name: "Veinback", hp: 108, speed: 38, reward: 10, air: false, color: "#a7d779", radius: 13, cityDamage: 1, role: "Mineral sırtlı dört ayaklı sürü" },
        sinkjaw: { name: "Sinkjaw", hp: 90, speed: 58, reward: 11, air: false, color: "#d5bd78", radius: 11, cityDamage: 1, role: "Hızlı obruk avcısı" },
        rootstalker: { name: "Rootstalker", hp: 145, speed: 46, reward: 15, air: false, color: "#7caa6e", radius: 14, cityDamage: 1, role: "Kökler arasında pusu kuran avcı" },
        geodehorn: { name: "Geodehorn", hp: 310, speed: 23, reward: 26, air: false, color: "#a5b993", radius: 20, cityDamage: 3, role: "Jeot kabuklu ağır tank" },
        aquiferEel: { name: "Aquifer Eel", hp: 96, speed: 62, reward: 14, air: true, color: "#78e6df", radius: 12, cityDamage: 1, role: "Nem akımlarında süzülen hava avcısı" },
        burrowspore: { name: "Burrowspore", hp: 330, speed: 29, reward: 42, air: false, color: "#d585db", radius: 19, cityDamage: 3, special: true, summoner: true, summonInterval: 5.1, summonLimit: 7, rallyRadius: 175, rallyColor: "#cf6eff", role: "Yeraltı spor çağırıcısı" },
        hollowwing: { name: "Hollowwing", hp: 290, speed: 42, reward: 39, air: false, color: "#ffc978", radius: 18, cityDamage: 3, special: true, role: "Dört ayaklı aslanımsı obruk avcısı" },
        mossram: { name: "Mossram", hp: 240, speed: 34, reward: 31, air: false, color: "#8bf2a2", radius: 16, cityDamage: 3, shieldCarrier: true, shieldHp: 220, shieldRadius: 108, role: "Yosun boynuzlu kara kalkan taşıyıcısı" },
        latticeWeaver: { name: "Lattice Weaver", hp: 305, speed: 27, reward: 40, air: false, color: "#d9f4bd", radius: 18, cityDamage: 3, special: true, healer: true, regen: 9, role: "İskelet örümcek, canlı ağ şifacısı" },
        coremaw: { name: "Coremaw", hp: 1750, speed: 19, reward: 205, air: false, color: "#fff0a1", radius: 37, cityDamage: 3, boss: true, role: "Trolümsü yaşayan mineral yutağı" },
        sporeling: { name: "Spor Yavrusu", hp: 138, speed: 70, reward: 5, air: false, color: "#df9ce7", radius: 8, cityDamage: 1, summoned: true, role: "Burrowspore'un çağırdığı hızlı yavru" },
        geodehornElder: { name: "Geodehorn Elder", hp: 950, speed: 22, reward: 130, air: false, color: "#e5efb4", radius: 31, cityDamage: 3, boss: true, role: "Kadim jeot kabuklu lider" },
        mossramElder: { name: "Mossram Elder", hp: 1280, speed: 25, reward: 160, air: false, color: "#c3ffc2", radius: 33, cityDamage: 3, boss: true, shieldCarrier: true, shieldHp: 780, shieldRadius: 124, role: "Kadim kara kalkan taşıyıcısı" },
        hollowwingPrime: { name: "Hollowwing Prime", hp: 720, speed: 39, reward: 112, air: false, color: "#ffe2a5", radius: 27, cityDamage: 3, boss: true, role: "Sonsuz obrukların elit avcısı" },
      },
      specialEnemyTypes: ["hollowwing", "latticeWeaver", "burrowspore"],
      infiniteGroups: { regular: "veinback", armored: "geodehorn", flying: "aquiferEel", minorBoss: "hollowwingPrime", majorBoss: "geodehornElder", shield: "mossram" },
    },
    mihsal: {
      spawnMultiplier: 2,
      id: "mihsal",
      name: "Mihsal",
      cityName: "Yızlam Cumhuriyet Başkenti",
      localResource: "Biyosfer Suyu",
      localResourceVisual: { icon: "✺", color: "#59ead8", label: "BİYOAKIŞ", extractorName: "Döngü Suyu Arıtıcısı" },
      role: "Merkez Dünya · Çifte Yıldız",
      // Dört ayrı savunma cephesi, tek rota sayısal baskısından daha değerlidir.
      // Açılış paketi bu nedenle dört hattın her birine ilk savunmayı kurar.
      startingResources: { credits: 3000, iron: 450, sarmit: 70 },
      towerCostOverrides: {},
      city: { maxHealth: 30, repair: { credits: 56, sarmit: 1, health: 3 } },
      map: {
        cellSize: 47,
        origin: { x: 560, y: 390 },
        radius: 26,
        cityRadius: 5,
        cameraLimit: { x: 1700, y: 1600 },
        gateCells: [[26, 0], [26, -26], [0, -26], [-26, 0], [-26, 26], [0, 26]],
        palette: { sky: "#223a68", ridge: "#4d8e7b", ground: "#284b45", city: "#d8f5ff", path: "#ffd36d" },
        tacticalTerrain: {
          seed: 137.426,
          scanRadius: 3,
          weights: { 0: .885, 1: .075, 2: .028, 3: .009, 4: .003 },
        },
      },
      environment: {
        scale: "Dünya'nın yaklaşık 60 katı",
        orbit: "İki yıldızın çevresinde Dünya ekosistemine yakın ikili bir döngü.",
        atmosphere: "Dünya ile aynı ekolojik temeli taşıyan, iki yıldızlı yaşanabilir merkez dünya.",
        water: "Zidenh'e taşınan su başlangıçta umut getirir; uzun vadede Mihsal biyosferini de tüketme riski taşır.",
        resource: "Biyosfer Suyu, Yızlam'ın arıtma ağından döngüye alınan yerel yaşam ve su altyapısı kaynağıdır.",
      },
      route: {
        testMode: false,
        // Dört bağımsız açılış hattı × on hücre: başkentin dört cephesi.
        initialRoutes: 4,
        initialRouteCells: 10,
        initialRouteBuildAttempts: 60,
        earlySpeedMultiplier: .48,
        branchThresholds: [{ cells: 70, routes: 3 }, { cells: 50, routes: 2 }],
        selectionSchedule: { earlyWaveCount: 3, earlyWaveCells: 6, defaultWaveCells: 6, everyThreeWaves: 4, everySixWaves: 5 },
        note: "Yızlam dört bağımsız cepheden savunulur; rota hakkını açık hatlar arasında serbestçe dağıt.",
      },
      // Dört cephe kendi başına baskıdır. İlk perdede can şişirmek yerine
      // konuşlanma alanı bırakılır; kalkan ve kuşatma sonraki perdelerde yükselir.
      enemyTuning: {
        introSpeedByWave: { 1: .48, 2: .48, 3: .42 },
        stages: [
          { from: 1, through: 3, health: .95, speed: 1.00, shield: .65, upgradePressure: .12 },
          { from: 4, through: 6, health: 1.25, speed: 1.02, shield: .70, upgradePressure: .20 },
          { from: 7, through: 9, health: 1.45, speed: 1.12, shield: .78, upgradePressure: .32 },
          { from: 10, through: 12, health: 1.65, speed: 1.22, shield: .88, upgradePressure: .48 },
          { from: 13, through: 15, health: 1.90, speed: 1.35, shield: .98, upgradePressure: .63 },
          { from: 16, through: 18, health: 2.15, speed: 1.48, shield: 1.08, upgradePressure: .78 },
        ],
      },
      hero: {
        name: "Selin Aras",
        callsign: "Yızlam Ağ Komutanı",
        baseResonance: 3,
        abilities: {
          shock: { name: "Çift Yıldız Darbesi", resonanceCost: 1, baseDamage: 92, damagePerLevel: 24, radius: 94 },
          ignition: { name: "Cumhuriyet Ağı", resonanceCost: 2, radius: 200, baseDuration: 4.2, durationPerLevel: 1.4 },
        },
      },
      economy: { baseCredits: 30, creditsPerWave: 5, waveCreditRewardMultiplier: .72, sarmitMineOutput: [0, 6, 12, 19] },
      // Çağırıcı ve yavrusu Mihsal'e ait kalır; önceki gezegenlerin fauna
      // anahtarları bu dört cepheli harekâta sızmaz.
      riftSummons: { caller: "mirrorChimera", regular: "shardling", rare: "bastionExo", rareChance: .004 },
      campaignActs: [
        { id: "twinsun", name: "Çifte Şafak", range: [1, 3], note: "Dört cepheye yerleş; Yızlam'ın ilk sivil savunma halkasını kur." },
        { id: "canals", name: "Kanal Sabotajı", range: [4, 6], note: "Kalkanlı isyancı teknolojisini ve ağır yol kırıcılarını ayır." },
        { id: "wilds", name: "Yeşil İsyan", range: [7, 9], note: "Mutasyona uğramış sürüler ile hava tehdidini farklı hatlarda çöz." },
        { id: "mirror", name: "Kırık Cumhuriyet", range: [10, 12], note: "Ayna yaratıklarının çağırdığı birlikleri ve iyileştirme ağını kır." },
        { id: "siege", name: "Meydan Kuşatması", range: [13, 15], note: "Zırhlı kuşatma birlikleri dört koldan Yızlam'a yaklaşıyor." },
        { id: "shades", name: "Yızlam Son Nöbeti", range: [16, 18], note: "Aynataç Behemotu'nu durdur; başkenti güç hırsının kuşatmasından çıkar." },
      ],
      waves: [
        { title: "Dalga 1 - Çifte Şafak", desc: "Ash Raider devriyeleri dört sivil kemeri yokluyor.", reward: [62, 16], groups: [{ type: "ashRaider", count: 18, gap: .70 }] },
        { title: "Dalga 2 - Kırık Hat", desc: "Hızlı Steeltooth sürüsü milislerin açtığı boşluklardan sızıyor.", reward: [80, 21], groups: [{ type: "ashRaider", count: 16, gap: .48 }, { type: "steeltooth", count: 10, gap: .56 }] },
        { title: "Dalga 3 - Kristal Kanatlar", desc: "Crystal Raven sürüsü, keskin nişancıların altında gökyüzünü kaplıyor.", reward: [100, 26], groups: [{ type: "crystalRaven", count: 14, gap: .50 }, { type: "dawnSniper", count: 12, gap: .58 }] },
        { title: "Dalga 4 - Hidrokalkan", desc: "Bastion Exo birlikleri su kemerlerini hareketli kalkanlara çeviriyor.", reward: [122, 32], groups: [{ type: "bastionExo", count: 2, gap: .86 }, { type: "ashRaider", count: 20, gap: .42 }] },
        { title: "Dalga 5 - Asitli Geçit", desc: "Acid Boar sürüleri yol taşlarını eriterek savunma halkasını zorluyor.", reward: [148, 39], groups: [{ type: "acidBoar", count: 10, gap: .54 }, { type: "steeltooth", count: 18, gap: .42 }] },
        { title: "Dalga 6 - Yol Kırıcı", desc: "İlk Roadbreaker exo-konvoyu Yızlam'a ağır kuşatma baskısı kuruyor.", reward: [184, 47], groups: [{ type: "roadbreaker", count: 10, gap: .62 }, { type: "dawnSniper", count: 18, gap: .42 }] },
        { title: "Dalga 7 - Çelik Diş", desc: "Mutant avcılar, ağır isyancı birliklerin önünü açıyor.", reward: [212, 55], groups: [{ type: "steeltooth", count: 26, gap: .34 }, { type: "roadbreaker", count: 8, gap: .70 }] },
        { title: "Dalga 8 - İkili Günbatımı", desc: "Crystal Raven'lar ve Dawn Sniper'lar dört cepheyi eşzamanlı bölüyor.", reward: [244, 64], groups: [{ type: "crystalRaven", count: 28, gap: .34 }, { type: "dawnSniper", count: 20, gap: .38 }] },
        { title: "Dalga 9 - Dikenli Şifa", desc: "Thorn Deer, kalkanlı birlikleri biyolojik ağla iyileştiriyor.", reward: [308, 78], groups: [{ type: "thornDeer", count: 1, gap: 1 }, { type: "bastionExo", count: 3, gap: .75 }, { type: "acidBoar", count: 12, gap: .46 }] },
        { title: "Dalga 10 - Ayna Çağrısı", desc: "Mirror Chimera, başkentin çevresine parçalı sürüler çağırıyor.", reward: [336, 88], groups: [{ type: "mirrorChimera", count: 1, gap: 1 }, { type: "ashRaider", count: 30, gap: .30 }, { type: "roadbreaker", count: 12, gap: .56 }] },
        { title: "Dalga 11 - Meclis Ablukası", desc: "Bastion Exo zırhı, hava sürüsüne koruyucu perde oluyor.", reward: [368, 98], groups: [{ type: "bastionExo", count: 5, gap: .64 }, { type: "crystalRaven", count: 26, gap: .29 }, { type: "dawnSniper", count: 20, gap: .34 }] },
        { title: "Dalga 12 - Yansıyan Pençe", desc: "Ayna parçaları asitli avcıları ve kalkanlı birlikleri yönlendiriyor.", reward: [410, 110], groups: [{ type: "mirrorChimera", count: 1, gap: 1 }, { type: "steeltooth", count: 24, gap: .32 }, { type: "acidBoar", count: 14, gap: .48 }] },
        { title: "Dalga 13 - Biyosfer Yarığı", desc: "Acid Boar sürüsü, Roadbreaker zırhının ardında genişliyor.", reward: [440, 121], groups: [{ type: "acidBoar", count: 22, gap: .36 }, { type: "roadbreaker", count: 18, gap: .44 }, { type: "bastionExo", count: 4, gap: .64 }] },
        { title: "Dalga 14 - Kırık Taç", desc: "Şifacılar ve ayna yaratıkları başkentin dört hattını aynı anda zorluyor.", reward: [482, 134], groups: [{ type: "thornDeer", count: 2, gap: .82 }, { type: "mirrorChimera", count: 1, gap: 1 }, { type: "crystalRaven", count: 30, gap: .27 }] },
        { title: "Dalga 15 - Meydan Kuşatması", desc: "Yol kırıcıları, kalabalık milislerin ardında Yızlam'a yaklaşıyor.", reward: [542, 148], groups: [{ type: "roadbreaker", count: 24, gap: .38 }, { type: "ashRaider", count: 36, gap: .26 }, { type: "bastionExo", count: 5, gap: .60 }] },
        { title: "Dalga 16 - Dört Ufuk", desc: "Kanatlar, hızlı sürüler ve biyolojik şifa ağı savunmayı bölüyor.", reward: [576, 160], groups: [{ type: "crystalRaven", count: 36, gap: .25 }, { type: "steeltooth", count: 30, gap: .27 }, { type: "thornDeer", count: 1, gap: 1 }] },
        { title: "Dalga 17 - Cumhuriyet Kırılması", desc: "Her cephe aynı anda zırhlı isyancı ve mutant baskısına açılıyor.", reward: [636, 178], groups: [{ type: "ashRaider", count: 42, gap: .22 }, { type: "roadbreaker", count: 22, gap: .34 }, { type: "bastionExo", count: 6, gap: .56 }, { type: "acidBoar", count: 10, gap: .42 }] },
        { title: "Dalga 18 - Aynataç Behemotu", desc: "Tek bir Aynataç Behemotu, kalan isyancı sürülerin önünde Yızlam'ı yıkmaya geliyor.", reward: [1020, 275], groups: [{ type: "twinshade", count: 1, gap: 1 }, { type: "crystalRaven", count: 40, gap: .20 }, { type: "steeltooth", count: 30, gap: .24 }, { type: "roadbreaker", count: 16, gap: .42 }] },
      ],
      enemies: {
        // İnsan düşmanlar, adalet odaklı devrimci kanat değil; iktidar hırsıyla
        // hareket eden fraksiyonun kiralık milisleri ve el konmuş exo birlikleridir.
        ashRaider: { name: "Ash Raider", hp: 96, speed: 42, reward: 9, air: false, color: "#d8b17b", radius: 12, cityDamage: 1, role: "İktidar fraksiyonunun kiralık milisi" },
        dawnSniper: { name: "Dawn Sniper", hp: 80, speed: 37, reward: 10, air: false, color: "#ffdca0", radius: 11, cityDamage: 1, role: "Sabotajcı isyancı keskin nişancı" },
        roadbreaker: { name: "Roadbreaker", hp: 280, speed: 24, reward: 24, air: false, color: "#aeb9c7", radius: 19, cityDamage: 3, role: "Ağır exo-kuşatma birliği" },
        bastionExo: { name: "Bastion Exo", hp: 240, speed: 32, reward: 29, air: false, color: "#72c9ff", radius: 16, cityDamage: 3, shieldCarrier: true, shieldHp: 250, shieldRadius: 110, role: "Kara enerji kalkanı taşıyan exo birlik" },
        steeltooth: { name: "Steeltooth", hp: 126, speed: 60, reward: 14, air: false, color: "#d7e3b7", radius: 13, cityDamage: 1, role: "Mutasyona uğramış hızlı yırtıcı" },
        acidBoar: { name: "Acid Boar", hp: 230, speed: 39, reward: 31, air: false, color: "#c6f05d", radius: 17, cityDamage: 3, special: true, role: "Asit püskürten kuşatma domuzu" },
        crystalRaven: { name: "Crystal Raven", hp: 102, speed: 65, reward: 13, air: true, color: "#9de9ff", radius: 12, cityDamage: 1, role: "Kristal tüylü hava sürüsü" },
        thornDeer: { name: "Thorn Deer", hp: 275, speed: 30, reward: 38, air: false, color: "#a3ef93", radius: 18, cityDamage: 3, special: true, healer: true, regen: 9, role: "Dikenli boynuzlarıyla sürüyü iyileştiren mutant" },
        mirrorChimera: { name: "Mirror Chimera", hp: 330, speed: 29, reward: 42, air: false, color: "#d89dff", radius: 19, cityDamage: 3, special: true, summoner: true, summonInterval: 5.2, summonLimit: 7, rallyRadius: 175, rallyColor: "#d48cff", role: "Ayna parçalarından sürü çağıran fantastik yaratık" },
        twinshade: { name: "Aynataç Behemotu", hp: 1880, speed: 18, reward: 225, air: false, color: "#ffecb8", radius: 37, cityDamage: 3, boss: true, role: "İktidar fraksiyonunun serbest bıraktığı fantastik kuşatma yaratığı" },
        shardling: { name: "Ayna Filizi", hp: 118, speed: 70, reward: 5, air: false, color: "#e4c5ff", radius: 8, cityDamage: 1, summoned: true, role: "Mirror Chimera'nın çağırdığı hızlı ayna yavrusu" },
        bastionPrime: { name: "Bastion Prime", hp: 880, speed: 26, reward: 132, air: false, color: "#c1f1ff", radius: 30, cityDamage: 3, boss: true, shieldCarrier: true, shieldHp: 690, shieldRadius: 126, role: "Sonsuz savunma hatlarının elit exo komutanı" },
        chimeraPrime: { name: "Mirror Chimera Prime", hp: 740, speed: 34, reward: 114, air: false, color: "#f0c8ff", radius: 27, cityDamage: 3, boss: true, role: "Sonsuz modda ayna sürülerini yöneten elit avcı" },
      },
      specialEnemyTypes: ["acidBoar", "thornDeer", "mirrorChimera"],
      // Aynataç Behemotu yalnızca kampanya finalidir; sonsuz modda tekrar etmez.
      infiniteGroups: { regular: "ashRaider", armored: "roadbreaker", flying: "crystalRaven", minorBoss: "chimeraPrime", majorBoss: "bastionPrime", shield: "bastionExo" },
    },
    // Alıs kendi kule, canlı ve ekonomi verisini taşır; ortak motor korunur.
    alis: {
      "id": "alis",
      "name": "Alıs",
      "cityName": "Mercanaltı Kolonisi",
      "localResource": "Okyanus Kaynakları",
      "localResourceVisual": {"icon":"◈","color":"#62e8df","label":"OKYANUS KAYNAKLARI","extractorName":"Okyanus Ayrıştırıcısı"},
      "role": "Harekât 05 · Okyanus Savunması",
      "startingResources": {"credits":2700,"iron":400,"sarmit":60},
      "towerCostOverrides": {},
      "city": {"maxHealth":30,"repair":{"credits":60,"sarmit":2,"health":3}},
      "map": {
        "cellSize": 47,
        "origin": {"x":560,"y":390},
        "radius": 26,
        "cityRadius": 5,
        "cameraLimit": {"x":1700,"y":1600},
        "gateCells": [[26,0],[26,-26],[0,-26],[-26,0],[-26,26],[0,26]],
        "palette": {"sky":"#052a42","ridge":"#075568","ground":"#041f30","city":"#b1fff2","path":"#63e3d9"},
        "tacticalTerrain": {"seed":137.426,"scanRadius":3,"weights":{"0":0.885,"1":0.075,"2":0.028,"3":0.009,"4":0.003}},
        "portalLore": "Derin deniz yarıkları, basınç akıntılarıyla sürüleri koloninin dış çeperine taşır."
      },
      "environment": {
        "scale": "Yüzeyinin neredeyse tamamı okyanustur.",
        "orbit": "Koloni yaşamı yüzey takviminden çok derinlik vardiyalarıyla düzenlenir.",
        "atmosphere": "Yerleşimlerin çoğu basınca dayanıklı su altı kubbelerindedir.",
        "water": "Zidenh için taşınan su, okyanus yaşamının ortak kaynağıdır.",
        "resource": "Okyanus kaynakları, koloninin ayrıştırma ve kapalı su döngüsünde işlenir."
      },
      "route": {
        "testMode": false,
        "initialRoutes": 5,
        "initialRouteCells": 10,
        "initialRouteBuildAttempts": 80,
        "earlySpeedMultiplier": 0.48,
        "branchThresholds": [{"cells":70,"routes":3},{"cells":50,"routes":2}],
        "selectionSchedule": {"earlyWaveCount":3,"earlyWaveCells":6,"defaultWaveCells":6,"everyThreeWaves":4,"everySixWaves":5},
        "note": "Beş deniz tabanı koridorunu savun; yükselen yüzücüler üst savunma katmanından geçer."
      },
      "enemyTuning": {
        "introSpeedByWave": {"1":0.48,"2":0.48,"3":0.42},
        "stages": [
          {"from":1,"through":3,"health":0.95,"speed":1,"shield":0.65,"upgradePressure":0.12},
          {"from":4,"through":6,"health":1.25,"speed":1.02,"shield":0.7,"upgradePressure":0.2},
          {"from":7,"through":9,"health":1.45,"speed":1.12,"shield":0.78,"upgradePressure":0.32},
          {"from":10,"through":12,"health":1.65,"speed":1.22,"shield":0.88,"upgradePressure":0.48},
          {"from":13,"through":15,"health":1.9,"speed":1.35,"shield":0.98,"upgradePressure":0.63},
          {"from":16,"through":18,"health":2.15,"speed":1.48,"shield":1.08,"upgradePressure":0.78}
        ]
      },
      "hero": {
        "name": "Deniz Eren",
        "callsign": "Derinlik Savunma Komutanı",
        "baseResonance": 3,
        "abilities": {"shock":{"name":"Basınç Darbesi","resonanceCost":1,"baseDamage":96,"damagePerLevel":24,"radius":96},"ignition":{"name":"Hidrotermal Rezonans","resonanceCost":2,"radius":200,"baseDuration":4.2,"durationPerLevel":1.4}}
      },
      "economy": {"baseCredits":30,"creditsPerWave":5,"waveCreditRewardMultiplier":0.72,"sarmitMineOutput":[0,5,10,16]},
      "riftSummons": {"caller":"broodNautilus","regular":"nautilusLarva","rare":"shellwarden","rareChance":0.004},
      "campaignActs": [
        {"id":"dive","name":"İlk Dalış","range":[1,3],"note":"Vatozlar üst su katmanına yükseliyor; sonar savunmasını kur."},
        {"id":"shell","name":"Kabuk ve Basınç","range":[4,6],"note":"Hendek kaplumbağaları taban hattına ağır baskı kuruyor."},
        {"id":"current","name":"Akıntı Avı","range":[7,9],"note":"Mercan dokuyucu, kalkanlı sürüyü iyileştiriyor."},
        {"id":"brood","name":"Mercan ve Kuluçka","range":[10,12],"note":"Nautilus larvaları hızlı avcıların arasına karışıyor."},
        {"id":"hadal","name":"Hadal Kuşatması","range":[13,15],"note":"Hendek kaplumbağaları beş koridoru kuşatıyor."},
        {"id":"abyss","name":"Okyanusun Bedeli","range":[16,18],"note":"Tek bir Abisal Leviathan, Mercanaltı kubbesine yükseliyor."}
      ],
      "waves": [
        {"title":"Dalga 1 - İlk Dalış","desc":"Mercan gezginleri beş taban koridorunu yokluyor.","reward":[62,16],"groups":[{"type":"reefCrawler","count":18,"gap":0.7}]},
        {"title":"Dalga 2 - İğne Akıntısı","desc":"İğnekanatlar kabuklu sürünün arasından sızıyor.","reward":[80,21],"groups":[{"type":"reefCrawler","count":16,"gap":0.48},{"type":"needlefin","count":10,"gap":0.56}]},
        {"title":"Dalga 3 - Yükselen Vatozlar","desc":"Vatozlar üst su katmanına yükseliyor; sonar savunmasını kur.","reward":[100,26],"groups":[{"type":"gliderRay","count":14,"gap":0.5},{"type":"tideHunter","count":12,"gap":0.58}]},
        {"title":"Dalga 4 - Kabuk Kalkanı","desc":"Kabuk muhafızları taban sürüsünü kalkanla koruyor.","reward":[122,32],"groups":[{"type":"shellwarden","count":2,"gap":0.86},{"type":"reefCrawler","count":20,"gap":0.42}]},
        {"title":"Dalga 5 - Tuzlu Pençe","desc":"Tuzlu pençeler hızlı avcılarla kubbeye yaklaşıyor.","reward":[148,39],"groups":[{"type":"brineCrab","count":10,"gap":0.54},{"type":"needlefin","count":18,"gap":0.42}]},
        {"title":"Dalga 6 - Hendek Baskısı","desc":"Hendek kaplumbağaları taban hattına ağır baskı kuruyor.","reward":[184,47],"groups":[{"type":"trenchTurtle","count":10,"gap":0.62},{"type":"tideHunter","count":18,"gap":0.42}]},
        {"title":"Dalga 7 - Derinlik Koşusu","desc":"Hızlı yüzücüler ağır kabukluların önünü açıyor.","reward":[212,55],"groups":[{"type":"needlefin","count":26,"gap":0.34},{"type":"trenchTurtle","count":8,"gap":0.7}]},
        {"title":"Dalga 8 - Çifte Akıntı","desc":"Üst katman vatozları taban avcılarıyla savunmayı bölüyor.","reward":[244,64],"groups":[{"type":"gliderRay","count":28,"gap":0.34},{"type":"tideHunter","count":20,"gap":0.38}]},
        {"title":"Dalga 9 - Mercan Şifası","desc":"Mercan dokuyucu, kalkanlı sürüyü iyileştiriyor.","reward":[308,78],"groups":[{"type":"coralWeaver","count":1,"gap":1},{"type":"shellwarden","count":3,"gap":0.75},{"type":"brineCrab","count":12,"gap":0.46}]},
        {"title":"Dalga 10 - Anaç Çağrısı","desc":"Anaç nautilus koridorlarda yerel larvalar çağırıyor.","reward":[336,88],"groups":[{"type":"broodNautilus","count":1,"gap":1},{"type":"reefCrawler","count":30,"gap":0.3},{"type":"trenchTurtle","count":12,"gap":0.56}]},
        {"title":"Dalga 11 - Kubbe Ablukası","desc":"Taban kalkanları ve üst katman sürüleri birlikte ilerliyor.","reward":[368,98],"groups":[{"type":"shellwarden","count":5,"gap":0.64},{"type":"gliderRay","count":26,"gap":0.29},{"type":"tideHunter","count":20,"gap":0.34}]},
        {"title":"Dalga 12 - Karanlık Kuluçka","desc":"Nautilus larvaları hızlı avcıların arasına karışıyor.","reward":[410,110],"groups":[{"type":"broodNautilus","count":1,"gap":1},{"type":"needlefin","count":24,"gap":0.32},{"type":"brineCrab","count":14,"gap":0.48}]},
        {"title":"Dalga 13 - Tuz ve Zırh","desc":"Ağır pençeler hendek zırhının arkasına sığınıyor.","reward":[440,121],"groups":[{"type":"brineCrab","count":22,"gap":0.36},{"type":"trenchTurtle","count":18,"gap":0.44},{"type":"shellwarden","count":4,"gap":0.64}]},
        {"title":"Dalga 14 - Mercan Ağı","desc":"Şifacı mercanlar ile anaçlar aynı anda yaklaşıyor.","reward":[482,134],"groups":[{"type":"coralWeaver","count":2,"gap":0.82},{"type":"broodNautilus","count":1,"gap":1},{"type":"gliderRay","count":30,"gap":0.27}]},
        {"title":"Dalga 15 - Hadal Kuşatması","desc":"Hendek kaplumbağaları beş koridoru kuşatıyor.","reward":[542,148],"groups":[{"type":"trenchTurtle","count":24,"gap":0.38},{"type":"reefCrawler","count":36,"gap":0.26},{"type":"shellwarden","count":5,"gap":0.6}]},
        {"title":"Dalga 16 - Beş Akıntı","desc":"Vatozlar ile taban avcıları şifa ağında birleşiyor.","reward":[576,160],"groups":[{"type":"gliderRay","count":36,"gap":0.25},{"type":"needlefin","count":30,"gap":0.27},{"type":"coralWeaver","count":1,"gap":1}]},
        {
          "title": "Dalga 17 - Son Basınç",
          "desc": "Bütün koridorlar son derinlik baskısına açılıyor.",
          "reward": [636,178],
          "groups": [{"type":"reefCrawler","count":42,"gap":0.22},{"type":"trenchTurtle","count":22,"gap":0.34},{"type":"shellwarden","count":6,"gap":0.56},{"type":"brineCrab","count":10,"gap":0.42}]
        },
        {
          "title": "Dalga 18 - Abisal Leviathan",
          "desc": "Tek bir Abisal Leviathan, Mercanaltı kubbesine yükseliyor.",
          "reward": [1020,275],
          "groups": [{"type":"abyssLeviathan","count":1,"gap":1},{"type":"gliderRay","count":40,"gap":0.2},{"type":"needlefin","count":30,"gap":0.24},{"type":"trenchTurtle","count":16,"gap":0.42}]
        }
      ],
      "enemies": {
        "reefCrawler": {"name":"Mercan Gezgini","hp":96,"speed":42,"reward":9,"air":false,"color":"#8cd5c7","radius":12,"cityDamage":1,"role":"Deniz tabanında ilerleyen kabuklu sürü"},
        "tideHunter": {"name":"Gelgit Avcısı","hp":80,"speed":37,"reward":10,"air":false,"color":"#8cd5c7","radius":11,"cityDamage":1,"role":"Derinlik koridorlarında pusu kuran avcı"},
        "trenchTurtle": {"name":"Hendek Kaplumbağası","hp":280,"speed":24,"reward":24,"air":false,"color":"#8cd5c7","radius":19,"cityDamage":3,"role":"Deniz tabanının zırhlı tankı"},
        "shellwarden": {"name":"Kabuk Muhafızı","hp":240,"speed":32,"reward":29,"air":false,"color":"#8cd5c7","radius":16,"cityDamage":3,"shieldCarrier":true,"shieldHp":250,"shieldRadius":110,"role":"Tabanda ilerleyen kalkan taşıyıcı"},
        "needlefin": {"name":"İğnekanat","hp":126,"speed":60,"reward":14,"air":false,"color":"#8cd5c7","radius":13,"cityDamage":1,"role":"Tabana yakın hızla yüzen avcı"},
        "brineCrab": {"name":"Tuzlu Pençe","hp":230,"speed":39,"reward":31,"air":false,"color":"#8cd5c7","radius":17,"cityDamage":3,"special":true,"role":"Ağır kabuklu özel kuşatma yengeci"},
        "gliderRay": {"name":"Akıntı Vatozu","hp":102,"speed":65,"reward":13,"air":true,"color":"#7ce8ef","radius":12,"cityDamage":1,"role":"Üst su katmanından geçen yüzücü; hava hedefleme sınıfı"},
        "coralWeaver": {"name":"Mercan Dokuyucu","hp":275,"speed":30,"reward":38,"air":false,"color":"#8cd5c7","radius":18,"cityDamage":3,"special":true,"healer":true,"regen":9,"role":"Sürüyü iyileştiren taban canlısı"},
        "broodNautilus": {"name":"Anaç Nautilus","hp":330,"speed":29,"reward":42,"air":false,"color":"#8cd5c7","radius":19,"cityDamage":3,"special":true,"summoner":true,"summonInterval":5.2,"summonLimit":7,"rallyRadius":175,"rallyColor":"#64efdc","role":"Yerel larvalar çağıran taban canlısı"},
        "abyssLeviathan": {"name":"Abisal Leviathan","hp":1880,"speed":18,"reward":225,"air":false,"color":"#8cd5c7","radius":37,"cityDamage":3,"boss":true,"role":"Mercanaltı kubbesini tehdit eden tekil derinlik devi"},
        "nautilusLarva": {"name":"Nautilus Larvası","hp":118,"speed":70,"reward":5,"air":false,"color":"#8cd5c7","radius":8,"cityDamage":1,"summoned":true,"role":"Anaç Nautilus tarafından çağrılan hızlı yavru"},
        "trenchElder": {"name":"Kadim Hendek Muhafızı","hp":880,"speed":26,"reward":132,"air":false,"color":"#8cd5c7","radius":30,"cityDamage":3,"boss":true,"shieldCarrier":true,"shieldHp":690,"shieldRadius":126,"role":"Sonsuz savunmanın kalkanlı derinlik devi"},
        "rayMatriarch": {"name":"Kadim Akıntı Vatozu","hp":740,"speed":34,"reward":114,"air":true,"color":"#8cd5c7","radius":27,"cityDamage":3,"boss":true,"role":"Sonsuz savunmanın üst katman avcısı"}
      },
      "specialEnemyTypes": ["brineCrab","coralWeaver","broodNautilus"],
      "infiniteGroups": {"regular":"reefCrawler","armored":"trenchTurtle","flying":"gliderRay","minorBoss":"rayMatriarch","majorBoss":"trenchElder","shield":"shellwarden"},
      "towers": {
        "sniper": {"key":"1","name":"Zıpkın Gözcüsü","cost":{"c":70,"i":0},"range":297.5,"damage":25,"rate":0.95,"color":"#d6e8ff","target":"all","icon":"⌖"},
        "artillery": {"key":"2","name":"Derinlik Torpido Bataryası","cost":{"c":105,"i":0,"s":4},"range":280,"damage":19,"splash":64,"rate":2.325,"color":"#59cddd","target":"ground","icon":"✹"},
        "aegis": {"key":"3","name":"Üst Katman Sonar Savunması","cost":{"c":92,"i":0},"range":190,"damage":20,"rate":0.72,"color":"#69dcff","target":"air","airDamageMultiplier":5,"icon":"▲"},
        "outpost": {"key":"4","name":"Dalgıç Muhafız Karakolu","cost":{"c":88,"i":13},"range":132,"damage":15,"rate":0.55,"color":"#a9d88b","target":"ground","slow":1.3,"icon":"⚔"},
        "ice": {"key":"5","name":"Kriyo Akıntı Hattı","cost":{"c":98,"i":15},"range":177,"damage":5.5,"rate":0.9,"color":"#9feeff","target":"ground","slow":1.15,"slowFactor":0.35,"freezeChance":0.04,"freezeDuration":1.5,"splash":30,"icon":"❄"},
        "chain": {"key":"6","name":"İletken Ark Kulesi","cost":{"c":118,"i":19,"s":5},"range":210.6,"damage":18,"rate":0.64,"color":"#be91ff","target":"all","chain":4,"icon":"ϟ"},
        "flame": {"key":"7","name":"Hidrotermal Jet Kulesi","cost":{"c":102,"i":16},"range":177,"damage":17,"splash":55,"rate":0.4,"color":"#75e8db","target":"ground","burn":2.1,"icon":"♨"},
        "gamma": {"key":"8","name":"Abisal Gama Dizisi","cost":{"c":135,"i":22},"range":196.2,"damage":55,"rate":0.76,"color":"#8cf68d","target":"all","chain":2,"icon":"☢"},
        "resonator": {"key":"9","name":"Sonar Rezonatörü","cost":{"c":112,"i":18,"s":4},"range":238,"damage":8,"rate":0.7,"color":"#f5e681","target":"all","expose":3,"icon":"◉"},
        "cannon": {"key":"0","name":"Hadal Ağır Zıpkını","cost":{"c":155,"i":27},"range":778,"damage":1036,"rate":20 / 1.9,"levelRateReduction":2 / 1.9,"color":"#b1eee9","target":"ground","icon":"▰"}
      }
    },
    mozel: {
      "id": "mozel",
      "name": "Mozel",
      "cityName": "Kurşunkubbe Sığınağı",
      "localResource": "Radyonik Mineral",
      "localResourceVisual": {
        "icon": "☢",
        "color": "#d5f475",
        "label": "RADYONİK MİNERAL",
        "extractorName": "Radyonik Ayrıştırıcı"
      },
      "role": "Harekât 06 · Radyasyon Savunması",
      "startingResources": {
        "credits": 3240,
        "iron": 480,
        "sarmit": 72
      },
      "towerCostOverrides": {},
      "city": {
        "maxHealth": 30,
        "repair": {
          "credits": 60,
          "sarmit": 2,
          "health": 3
        }
      },
      "map": {
        "cellSize": 47,
        "origin": {
          "x": 560,
          "y": 390
        },
        "radius": 26,
        "cityRadius": 5,
        "cameraLimit": {
          "x": 1700,
          "y": 1600
        },
        "gateCells": [
          [
            26,
            0
          ],
          [
            26,
            -26
          ],
          [
            0,
            -26
          ],
          [
            -26,
            0
          ],
          [
            -26,
            26
          ],
          [
            0,
            26
          ]
        ],
        "palette": {
          "sky": "#242b13",
          "ridge": "#45532a",
          "ground": "#141b14",
          "city": "#def5a1",
          "path": "#cbe66a",
          "pathFill": "#42472a",
          "cityFill": "#263d36",
          "groundFill": "#303b2b",
          "blockedFill": "#302b27"
        },
        "tacticalTerrain": {
          "seed": 163.618,
          "scanRadius": 3,
          "weights": {
            "0": 0.885,
            "1": 0.075,
            "2": 0.028,
            "3": 0.009,
            "4": 0.003
          }
        },
        "portalLore": "Radyonik faylar, mutasyon sürülerini sığınağın dış çeperine taşıyan altı geçit açar."
      },
      "environment": {
        "scale": "Radyonik damarlarla yarılmış kayalık koloni dünyası.",
        "orbit": "Yerleşim vardiyaları güvenli sığınaklarda düzenlenir.",
        "atmosphere": "İnsanlar yüzeyde yalnız koruyucu giysilerle sınırlı süre kalabilir.",
        "water": "Kapalı arıtma devreleri sığınağın yaşam suyunu korur.",
        "resource": "Caydırıcılık için çıkarılan radyonik mineral, koloninin ağır bedelidir."
      },
      "route": {
        "testMode": false,
        "initialRoutes": 6,
        "initialRouteCells": 10,
        "initialRouteBuildAttempts": 120,
        "earlySpeedMultiplier": 0.48,
        "branchThresholds": [
          {
            "cells": 70,
            "routes": 3
          },
          {
            "cells": 50,
            "routes": 2
          }
        ],
        "selectionSchedule": {
          "earlyWaveCount": 3,
          "earlyWaveCells": 6,
          "defaultWaveCells": 6,
          "everyThreeWaves": 4,
          "everySixWaves": 5
        },
        "note": "Altı sığınak yaklaşımını savun; kalkanlı isyancılar ile mutasyon sürüleri birlikte ilerler."
      },
      "enemyTuning": {
        "introSpeedByWave": {
          "1": 0.48,
          "2": 0.48,
          "3": 0.42
        },
        "stages": [
          {
            "from": 1,
            "through": 3,
            "health": 0.95,
            "speed": 1,
            "shield": 0.65,
            "upgradePressure": 0.12
          },
          {
            "from": 4,
            "through": 6,
            "health": 1.25,
            "speed": 1.02,
            "shield": 0.7,
            "upgradePressure": 0.2
          },
          {
            "from": 7,
            "through": 9,
            "health": 1.45,
            "speed": 1.12,
            "shield": 0.78,
            "upgradePressure": 0.32
          },
          {
            "from": 10,
            "through": 12,
            "health": 1.65,
            "speed": 1.22,
            "shield": 0.88,
            "upgradePressure": 0.48
          },
          {
            "from": 13,
            "through": 15,
            "health": 1.9,
            "speed": 1.35,
            "shield": 0.98,
            "upgradePressure": 0.63
          },
          {
            "from": 16,
            "through": 18,
            "health": 2.15,
            "speed": 1.48,
            "shield": 1.08,
            "upgradePressure": 0.78
          }
        ]
      },
      "hero": {
        "name": "Ekin Kurşun",
        "callsign": "Sığınak Savunma Komutanı",
        "baseResonance": 3,
        "abilities": {
          "shock": {
            "name": "İyon Darbesi",
            "resonanceCost": 1,
            "baseDamage": 96,
            "damagePerLevel": 24,
            "radius": 96
          },
          "ignition": {
            "name": "Radyonik Rezonans",
            "resonanceCost": 2,
            "radius": 200,
            "baseDuration": 4.2,
            "durationPerLevel": 1.4
          }
        }
      },
      "economy": {
        "baseCredits": 30,
        "creditsPerWave": 5,
        "waveCreditRewardMultiplier": 0.72,
        "sarmitMineOutput": [
          0,
          5,
          10,
          16
        ]
      },
      "riftSummons": {
        "caller": "mutationCaller",
        "regular": "radLarva",
        "rare": "isotopeWarden",
        "rareChance": 0.004
      },
      "campaignActs": [
        {
          "id": "ash",
          "name": "Kül Nöbeti",
          "range": [
            1,
            3
          ],
          "note": "Serpinti güveleri havalanıyor; hava savunmasını hazırla."
        },
        {
          "id": "isotope",
          "name": "İzotop ve Zırh",
          "range": [
            4,
            6
          ],
          "note": "Kurşun sırtlılar sığınağa ağır baskı kuruyor."
        },
        {
          "id": "fallout",
          "name": "Serpinti Avı",
          "range": [
            7,
            9
          ],
          "note": "Spor dokuyucu kalkanlı sürüyü iyileştiriyor."
        },
        {
          "id": "mutation",
          "name": "Mutasyon Kuluçkası",
          "range": [
            10,
            12
          ],
          "note": "Radyonik larvalar hızlı avcıların arasına karışıyor."
        },
        {
          "id": "siege",
          "name": "Sığınak Kuşatması",
          "range": [
            13,
            15
          ],
          "note": "Kurşun sırtlılar altı sığınak yaklaşımını kuşatıyor."
        },
        {
          "id": "deterrence",
          "name": "Caydırıcılığın Bedeli",
          "range": [
            16,
            18
          ],
          "note": "Tek bir Reaktör Kolosu, Kurşunkubbe Sığınağına ilerliyor."
        }
      ],
      "waves": [
        {
          "title": "Dalga 1 - Kül Nöbeti",
          "desc": "Kül yağmacıları altı sığınak yaklaşımını yokluyor.",
          "reward": [
            62,
            16
          ],
          "groups": [
            {
              "type": "radScavenger",
              "count": 18,
              "gap": 0.7
            }
          ]
        },
        {
          "title": "Dalga 2 - Fay Koşusu",
          "desc": "Fay koşucuları kara sürüsünün arasından sızıyor.",
          "reward": [
            80,
            21
          ],
          "groups": [
            {
              "type": "radScavenger",
              "count": 16,
              "gap": 0.48
            },
            {
              "type": "riftRunner",
              "count": 10,
              "gap": 0.56
            }
          ]
        },
        {
          "title": "Dalga 3 - Serpinti Kanatları",
          "desc": "Serpinti güveleri havalanıyor; hava savunmasını hazırla.",
          "reward": [
            100,
            26
          ],
          "groups": [
            {
              "type": "falloutMoth",
              "count": 14,
              "gap": 0.5
            },
            {
              "type": "ashStalker",
              "count": 12,
              "gap": 0.58
            }
          ]
        },
        {
          "title": "Dalga 4 - İzotop Kalkanı",
          "desc": "İzotop muhafızları isyancı saflarını kalkanla koruyor.",
          "reward": [
            122,
            32
          ],
          "groups": [
            {
              "type": "isotopeWarden",
              "count": 2,
              "gap": 0.86
            },
            {
              "type": "radScavenger",
              "count": 20,
              "gap": 0.42
            }
          ]
        },
        {
          "title": "Dalga 5 - Radyonik Pençe",
          "desc": "Radyonik akrepler hızlı mutantlarla yaklaşıyor.",
          "reward": [
            148,
            39
          ],
          "groups": [
            {
              "type": "radScorpion",
              "count": 10,
              "gap": 0.54
            },
            {
              "type": "riftRunner",
              "count": 18,
              "gap": 0.42
            }
          ]
        },
        {
          "title": "Dalga 6 - Kurşun Zırh",
          "desc": "Kurşun sırtlılar sığınağa ağır baskı kuruyor.",
          "reward": [
            184,
            47
          ],
          "groups": [
            {
              "type": "leadback",
              "count": 10,
              "gap": 0.62
            },
            {
              "type": "ashStalker",
              "count": 18,
              "gap": 0.42
            }
          ]
        },
        {
          "title": "Dalga 7 - Çatlak Hücumu",
          "desc": "Hızlı mutantlar ağır mineral kabukluların önünü açıyor.",
          "reward": [
            212,
            55
          ],
          "groups": [
            {
              "type": "riftRunner",
              "count": 26,
              "gap": 0.34
            },
            {
              "type": "leadback",
              "count": 8,
              "gap": 0.7
            }
          ]
        },
        {
          "title": "Dalga 8 - Kül Bulutu",
          "desc": "Uçan güveler ve kara pusucuları savunmayı bölüyor.",
          "reward": [
            244,
            64
          ],
          "groups": [
            {
              "type": "falloutMoth",
              "count": 28,
              "gap": 0.34
            },
            {
              "type": "ashStalker",
              "count": 20,
              "gap": 0.38
            }
          ]
        },
        {
          "title": "Dalga 9 - Spor Şifası",
          "desc": "Spor dokuyucu kalkanlı sürüyü iyileştiriyor.",
          "reward": [
            308,
            78
          ],
          "groups": [
            {
              "type": "sporeMedic",
              "count": 1,
              "gap": 1
            },
            {
              "type": "isotopeWarden",
              "count": 3,
              "gap": 0.75
            },
            {
              "type": "radScorpion",
              "count": 12,
              "gap": 0.46
            }
          ]
        },
        {
          "title": "Dalga 10 - Mutasyon Çağrısı",
          "desc": "Mutasyon çağırıcısı koridorlarda radyonik larvalar çağırıyor.",
          "reward": [
            336,
            88
          ],
          "groups": [
            {
              "type": "mutationCaller",
              "count": 1,
              "gap": 1
            },
            {
              "type": "radScavenger",
              "count": 30,
              "gap": 0.3
            },
            {
              "type": "leadback",
              "count": 12,
              "gap": 0.56
            }
          ]
        },
        {
          "title": "Dalga 11 - Sığınak Ablukası",
          "desc": "Kara kalkanları ile uçan sürüler birlikte ilerliyor.",
          "reward": [
            368,
            98
          ],
          "groups": [
            {
              "type": "isotopeWarden",
              "count": 5,
              "gap": 0.64
            },
            {
              "type": "falloutMoth",
              "count": 26,
              "gap": 0.29
            },
            {
              "type": "ashStalker",
              "count": 20,
              "gap": 0.34
            }
          ]
        },
        {
          "title": "Dalga 12 - Kirli Kuluçka",
          "desc": "Radyonik larvalar hızlı avcıların arasına karışıyor.",
          "reward": [
            410,
            110
          ],
          "groups": [
            {
              "type": "mutationCaller",
              "count": 1,
              "gap": 1
            },
            {
              "type": "riftRunner",
              "count": 24,
              "gap": 0.32
            },
            {
              "type": "radScorpion",
              "count": 14,
              "gap": 0.48
            }
          ]
        },
        {
          "title": "Dalga 13 - Atık ve Zırh",
          "desc": "Akrepler ağır mineral zırhının arkasına sığınıyor.",
          "reward": [
            440,
            121
          ],
          "groups": [
            {
              "type": "radScorpion",
              "count": 22,
              "gap": 0.36
            },
            {
              "type": "leadback",
              "count": 18,
              "gap": 0.44
            },
            {
              "type": "isotopeWarden",
              "count": 4,
              "gap": 0.64
            }
          ]
        },
        {
          "title": "Dalga 14 - Spor Ağı",
          "desc": "Spor dokuyucular ve çağırıcılar aynı anda yaklaşıyor.",
          "reward": [
            482,
            134
          ],
          "groups": [
            {
              "type": "sporeMedic",
              "count": 2,
              "gap": 0.82
            },
            {
              "type": "mutationCaller",
              "count": 1,
              "gap": 1
            },
            {
              "type": "falloutMoth",
              "count": 30,
              "gap": 0.27
            }
          ]
        },
        {
          "title": "Dalga 15 - Altı Cephe Kuşatması",
          "desc": "Kurşun sırtlılar altı sığınak yaklaşımını kuşatıyor.",
          "reward": [
            542,
            148
          ],
          "groups": [
            {
              "type": "leadback",
              "count": 24,
              "gap": 0.38
            },
            {
              "type": "radScavenger",
              "count": 36,
              "gap": 0.26
            },
            {
              "type": "isotopeWarden",
              "count": 5,
              "gap": 0.6
            }
          ]
        },
        {
          "title": "Dalga 16 - Son Serpinti",
          "desc": "Güveler ve fay koşucuları spor şifasında birleşiyor.",
          "reward": [
            576,
            160
          ],
          "groups": [
            {
              "type": "falloutMoth",
              "count": 36,
              "gap": 0.25
            },
            {
              "type": "riftRunner",
              "count": 30,
              "gap": 0.27
            },
            {
              "type": "sporeMedic",
              "count": 1,
              "gap": 1
            }
          ]
        },
        {
          "title": "Dalga 17 - Kurşunkubbe Direnişi",
          "desc": "Altı cephede son saldırı başlıyor.",
          "reward": [
            636,
            178
          ],
          "groups": [
            {
              "type": "radScavenger",
              "count": 42,
              "gap": 0.22
            },
            {
              "type": "leadback",
              "count": 22,
              "gap": 0.34
            },
            {
              "type": "isotopeWarden",
              "count": 6,
              "gap": 0.56
            },
            {
              "type": "radScorpion",
              "count": 10,
              "gap": 0.42
            }
          ]
        },
        {
          "title": "Dalga 18 - Reaktör Kolosu",
          "desc": "Tek bir Reaktör Kolosu, Kurşunkubbe Sığınağına ilerliyor.",
          "reward": [
            1020,
            275
          ],
          "groups": [
            {
              "type": "reactorColossus",
              "count": 1,
              "gap": 1
            },
            {
              "type": "falloutMoth",
              "count": 40,
              "gap": 0.2
            },
            {
              "type": "riftRunner",
              "count": 30,
              "gap": 0.24
            },
            {
              "type": "leadback",
              "count": 16,
              "gap": 0.42
            }
          ]
        }
      ],
      "enemies": {
        "radScavenger": {
          "name": "Kül Yağmacısı",
          "hp": 96,
          "speed": 42,
          "reward": 9,
          "air": false,
          "color": "#b8ce77",
          "radius": 12,
          "cityDamage": 1,
          "role": "Radyasyona uyumlu isyancı keşif birliği"
        },
        "ashStalker": {
          "name": "Kül Pusucusu",
          "hp": 80,
          "speed": 37,
          "reward": 10,
          "air": false,
          "color": "#b8ce77",
          "radius": 11,
          "cityDamage": 1,
          "role": "Kül yarıklarında ilerleyen mutasyon avcısı"
        },
        "leadback": {
          "name": "Kurşun Sırtlı",
          "hp": 280,
          "speed": 24,
          "reward": 24,
          "air": false,
          "color": "#b8ce77",
          "radius": 19,
          "cityDamage": 3,
          "role": "Ağır mineral kabuklu kara tankı"
        },
        "isotopeWarden": {
          "name": "İzotop Muhafızı",
          "hp": 240,
          "speed": 32,
          "reward": 29,
          "air": false,
          "color": "#b8ce77",
          "radius": 16,
          "cityDamage": 3,
          "shieldCarrier": true,
          "shieldHp": 250,
          "shieldRadius": 110,
          "role": "İsyancı saflarını koruyan kara kalkan taşıyıcısı"
        },
        "riftRunner": {
          "name": "Fay Koşucusu",
          "hp": 126,
          "speed": 60,
          "reward": 14,
          "air": false,
          "color": "#b8ce77",
          "radius": 13,
          "cityDamage": 1,
          "role": "Fay hatlarında koşan hızlı mutant"
        },
        "radScorpion": {
          "name": "Radyonik Akrep",
          "hp": 230,
          "speed": 39,
          "reward": 31,
          "air": false,
          "color": "#b8ce77",
          "radius": 17,
          "cityDamage": 3,
          "special": true,
          "role": "Özel kuşatma akrebi"
        },
        "falloutMoth": {
          "name": "Serpinti Güvesi",
          "hp": 102,
          "speed": 65,
          "reward": 13,
          "air": true,
          "color": "#e5d88a",
          "radius": 12,
          "cityDamage": 1,
          "role": "Kül bulutlarının üzerinde uçan kalkan taşımayan güve"
        },
        "sporeMedic": {
          "name": "Spor Dokuyucu",
          "hp": 275,
          "speed": 30,
          "reward": 38,
          "air": false,
          "color": "#b8ce77",
          "radius": 18,
          "cityDamage": 3,
          "special": true,
          "healer": true,
          "regen": 9,
          "role": "Mutasyon sürüsünü iyileştiren kara canlısı"
        },
        "mutationCaller": {
          "name": "Mutasyon Çağırıcısı",
          "hp": 330,
          "speed": 29,
          "reward": 42,
          "air": false,
          "color": "#b8ce77",
          "radius": 19,
          "cityDamage": 3,
          "special": true,
          "summoner": true,
          "summonInterval": 5.2,
          "summonLimit": 7,
          "rallyRadius": 175,
          "rallyColor": "#64efdc",
          "role": "Yerel radyonik larvalar çağıran mutant"
        },
        "reactorColossus": {
          "name": "Reaktör Kolosu",
          "hp": 1880,
          "speed": 18,
          "reward": 225,
          "air": false,
          "color": "#b8ce77",
          "radius": 37,
          "cityDamage": 3,
          "boss": true,
          "role": "Kurşunkubbe Sığınağına ilerleyen tekil final devi"
        },
        "radLarva": {
          "name": "Radyonik Larva",
          "hp": 118,
          "speed": 70,
          "reward": 5,
          "air": false,
          "color": "#b8ce77",
          "radius": 8,
          "cityDamage": 1,
          "summoned": true,
          "role": "Çağırıcıdan doğan hızlı yavru"
        },
        "wasteTitan": {
          "name": "Atık Titanı",
          "hp": 880,
          "speed": 26,
          "reward": 132,
          "air": false,
          "color": "#b8ce77",
          "radius": 30,
          "cityDamage": 3,
          "boss": true,
          "shieldCarrier": true,
          "shieldHp": 690,
          "shieldRadius": 126,
          "role": "Sonsuz savunmanın kalkanlı kara devi"
        },
        "stormMatriarch": {
          "name": "Fırtına Anaç Güvesi",
          "hp": 740,
          "speed": 34,
          "reward": 114,
          "air": true,
          "color": "#e5d88a",
          "radius": 27,
          "cityDamage": 3,
          "boss": true,
          "role": "Sonsuz savunmanın uçan kalkan taşımayan tehdidi"
        }
      },
      "specialEnemyTypes": [
        "radScorpion",
        "sporeMedic",
        "mutationCaller"
      ],
      "infiniteGroups": {
        "regular": "radScavenger",
        "armored": "leadback",
        "flying": "falloutMoth",
        "minorBoss": "stormMatriarch",
        "majorBoss": "wasteTitan",
        "shield": "isotopeWarden"
      },
      "towers": {
        "sniper": {
          "key": "1",
          "name": "Sığınak Keskin Nişancısı",
          "cost": {
            "c": 70,
            "i": 0
          },
          "range": 297.5,
          "damage": 25,
          "rate": 0.95,
          "color": "#d6e8ff",
          "target": "all",
          "icon": "⌖"
        },
        "artillery": {
          "key": "2",
          "name": "Radyonik Havan Bataryası",
          "cost": {
            "c": 105,
            "i": 0,
            "s": 4
          },
          "range": 280,
          "damage": 19,
          "splash": 64,
          "rate": 2.325,
          "color": "#d2df77",
          "target": "ground",
          "icon": "✹"
        },
        "aegis": {
          "key": "3",
          "name": "Serpinti Hava Savunması",
          "cost": {
            "c": 92,
            "i": 0
          },
          "range": 190,
          "damage": 20,
          "rate": 0.72,
          "color": "#69dcff",
          "target": "air",
          "airDamageMultiplier": 5,
          "icon": "▲"
        },
        "outpost": {
          "key": "4",
          "name": "Kurşun Muhafız Karakolu",
          "cost": {
            "c": 88,
            "i": 13
          },
          "range": 132,
          "damage": 15,
          "rate": 0.55,
          "color": "#a9d88b",
          "target": "ground",
          "slow": 1.3,
          "icon": "⚔"
        },
        "ice": {
          "key": "5",
          "name": "Kriyo Yalıtım Hattı",
          "cost": {
            "c": 98,
            "i": 15
          },
          "range": 177,
          "damage": 5.5,
          "rate": 0.9,
          "color": "#9feeff",
          "target": "ground",
          "slow": 1.15,
          "slowFactor": 0.35,
          "freezeChance": 0.04,
          "freezeDuration": 1.5,
          "splash": 30,
          "icon": "❄"
        },
        "chain": {
          "key": "6",
          "name": "İyon Ark Kulesi",
          "cost": {
            "c": 118,
            "i": 19,
            "s": 5
          },
          "range": 210.6,
          "damage": 18,
          "rate": 0.64,
          "color": "#be91ff",
          "target": "all",
          "chain": 4,
          "icon": "ϟ"
        },
        "flame": {
          "key": "7",
          "name": "Plazma Temizleyici",
          "cost": {
            "c": 102,
            "i": 16
          },
          "range": 177,
          "damage": 17,
          "splash": 55,
          "rate": 0.4,
          "color": "#b7e46e",
          "target": "ground",
          "burn": 2.1,
          "icon": "♨"
        },
        "gamma": {
          "key": "8",
          "name": "Radyonik Gama Dizisi",
          "cost": {
            "c": 135,
            "i": 22
          },
          "range": 196.2,
          "damage": 55,
          "rate": 0.76,
          "color": "#8cf68d",
          "target": "all",
          "chain": 2,
          "icon": "☢"
        },
        "resonator": {
          "key": "9",
          "name": "İzotop Rezonatörü",
          "cost": {
            "c": 112,
            "i": 18,
            "s": 4
          },
          "range": 238,
          "damage": 8,
          "rate": 0.7,
          "color": "#f5e681",
          "target": "all",
          "expose": 3,
          "icon": "◉"
        },
        "cannon": {
          "key": "0",
          "name": "Sığınak Ağır Topu",
          "cost": {
            "c": 155,
            "i": 27
          },
          "range": 778,
          "damage": 1036,
          "rate": 20 / 1.9,
          "levelRateReduction": 2 / 1.9,
          "color": "#b1eee9",
          "target": "ground",
          "icon": "▰"
        }
      }
    },
  },
};
