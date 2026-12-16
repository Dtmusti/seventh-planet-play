// Shared static icons for construction menus and upgrade cards.
(() => {
  const colors = Object.freeze({
    sniper:"#24e7ef",artillery:"#ff9a38",aegis:"#59c8ff",outpost:"#39ec70",
    ice:"#69f0f3",chain:"#be71ff",flame:"#ff694d",gamma:"#a7ef35",
    resonator:"#f6d64c",cannon:"#c9d3df",ironMine:"#d39860",
    sarmitMine:"#d77bff",bank:"#f1c44e",lab:"#56e5f5",depot:"#ffa442",
    repair:"#44e77b",market:"#f4c84f",vitaExtractor:"#50e598",
    zidenitePit:"#80eb55",biospherePurifier:"#4de2e9",
    oceanSeparator:"#55e4df",radionicMine:"#c8ed44"
  });
  const towers = Object.freeze(["sniper","artillery","aegis","outpost","ice","chain","flame","gamma","resonator","cannon"]);
  const local = Object.freeze({sarm:"sarmitMine",syame:"vitaExtractor",zidenh:"zidenitePit",mihsal:"biospherePurifier",alis:"oceanSeparator",mozel:"radionicMine"});
  function icon(id, planet) {
    const resolved = id === "sarmitMine" ? (local[planet] || id) : id;
    if (!Object.hasOwn(colors, resolved)) return "";
    return `<img class="structure-icon${towers.includes(resolved) ? " structure-icon-tower" : ""}" src="assets/icons/${resolved}.png" alt="" aria-hidden="true" width="30" height="30" style="color:${colors[resolved]}">`;
  }
  const researchTowers = Object.freeze({sniperRounds:"sniper",cryoLattice:"ice"});
  function upgradeTowers(item, kind) {
    if (!item) return [];
    if (kind === "research") return researchTowers[item.id] ? [researchTowers[item.id]] : [];
    if (kind === "perk" && towers.includes(item.id)) return [item.id];
    const mod = item.mod || {};
    if (towers.includes(mod.type)) return [mod.type];
    if ("guardHealth" in mod || "guardDamage" in mod) return ["outpost"];
    if (["towerDamage","towerRange","towerRate","shield","crit"].some(key => key in mod)
      || (kind === "perk" && ["range","allDamage","allRate","allShield"].includes(item.id))) return [...towers];
    return [];
  }
  const bannerBuildings = Object.freeze({
    logisticsStandard: "bank", forgeStandard: "ironMine", localStandard: "sarmitMine"
  });
  function bannerBadge(id) {
    const dome = id === "bulwarkStandard";
    if (!dome && id !== "commandStandard") return "";
    const color = dome ? "#54eaff" : "#d09aff";
    const shape = dome
      ? '<path d="M5 39a23 23 0 0 1 46 0Z" fill="#145677"/><path d="M14 39V28h7v11m3 0V22l4-5 4 5v17m4 0V28h6v11" fill="#09223f"/><path d="M10 44h36M15 26q4-6 10-7" stroke="white"/>'
      : '<path d="M14 45V10m1 3c12-8 16 7 30 0v20c-14 7-18-8-30 0Z" fill="#632fa6"/><path d="m29 17 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="white" stroke="none"/><path d="M8 46h13"/>';
    return `<svg class="structure-icon" viewBox="0 0 56 56" style="color:${color}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${shape}</svg>`;
  }
  function upgradeArt(item, kind, planet = typeof PLANET === "undefined" ? undefined : PLANET.id) {
    const bannerId = kind === "banner" && item?.id;
    const badge = bannerBadge(bannerId);
    if (badge) return `<span class="upgrade-art" aria-hidden="true">${badge}</span>`;
    const ids = Object.hasOwn(bannerBuildings, bannerId) ? [bannerBuildings[bannerId]] : upgradeTowers(item, kind);
    if (!ids.length) return "";
    return `<span class="upgrade-art${ids.length > 1 ? " upgrade-art-network" : ""}" aria-hidden="true">${ids.map(id => icon(id, planet)).join("")}</span>`;
  }
  window.StructureIcons = Object.freeze({icon, upgradeTowers, upgradeArt, towers});
})();
