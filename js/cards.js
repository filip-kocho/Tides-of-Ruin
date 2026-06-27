const buildingRows = [
  ["F", "Amber Grove", "Common", 6, "Gain accumulated 1 Amber/Round", 4, "Gain accumulated 2 Amber/Round", "1 Amber", "2 Ambers", 8, 4],
  ["F", "Resin Lodge", "Common", 6, "Trade 2 Amber for 2 Pearl/Crystal/Shell OR 3 Amber for 2 Sigils", 4, "Trade 1 Amber for 2 Pearl/Crystal/Shell OR 2 Amber for 2 Sigils", "1 Amber", "2 Amber", 8, 4],
  ["O", "Pearl Factory", "Common", 6, "Gain accumulated 1 Pearl/Round", 4, "Gain accumulated 2 Pearl/Round", "1 Pearl", "2 Pearls", 8, 4],
  ["O", "Tide Pool", "Common", 6, "Trade 2 Pearl for 2 Amber/Crystal/Shell OR 3 Pearl for 2 Sigils", 4, "Trade 1 Pearl for 2 Amber/Crystal/Shell OR 2 Pearl for 2 Sigils", "1 Pearl", "2 Pearl", 8, 4],
  ["M", "Crystal Mine", "Common", 6, "Gain accumulated 1 Crystal/Round", 4, "Gain accumulated 2 Crystal/Round", "1 Crystal", "2 Crystal", 8, 4],
  ["M", "Gemcutter's Hall", "Common", 6, "Trade 2 Crystal for 2 Amber/Pearl/Shell OR 3 Crystal for 2 Sigils", 4, "Trade 1 Crystal for 2 Amber/Pearl/Shell OR 2 Crystal for 2 Sigils", "1 Crystal", "2 Crystal", 8, 4],
  ["S", "Shell Beach", "Common", 6, "Gain accumulated 1 Shell/Round", 4, "Gain accumulated 2 Shell/Round", "1 Shell", "2 Shell", 8, 4],
  ["S", "Driftwood Camp", "Common", 6, "Trade 2 Shell for 2 Amber/Pearl/Crystal OR 3 Shell for 2 Sigils", 4, "Trade 1 Shell for 2 Amber/Pearl/Crystal OR 2 Shell for 2 Sigils", "1 Shell", "2 Shell", 8, 4],
  ["M-F", "Foreman's Camp", "Common", 8, "Pay 2 Amber/Crystal for 1 Relic", 6, "Pay 2 Amber/Crystal/Pearl/Shell for 2 Relics", "2 Amber/Crystal", "1 Relic", 6, 3],
  ["M-F", "Highland Lodge", "Common", 8, "Pay 5 Amber/Crystal for 1 Worker and Crown", 6, "Pay 3 Amber/Crystal for 1 Worker", "2 Amber/Crystal", "Crown", 6, 3],
  ["M-S", "Cliff Harbor", "Uncommon", 8, "Place 1 Shield", 6, "Place 2 Shield", "2 Crystal/Shell", "1 Shield", 6, 3],
  ["M-S", "Saltstone Outpost", "Uncommon", 8, "Place 1 Reservation", 6, "Place 2 Reservations", "2 Crystal/Shell", "1 Reservation", 6, 3],
  ["M-O", "Crystal Abyss", "Rare", 10, "Look 2 upcoming Disasters", 8, "Look 3 upcoming Disasters", "Return 1 Worker", "Look 1 Disaster", 8, 4],
  ["M-O", "Stormreef Bastion", "Rare", 10, "Rebuild for half Sigils", 8, "Rebuild for free", "2 Sigils", "2 Relics", 8, 4],
  ["F-S", "Marsh Settlement", "Rare", 10, "Move Building to terrain containing empty slot", 8, "Move Building to any empty slot and Shielded", "2 Amber/Shell", "1 Shield", 8, 4],
  ["F-S", "Willow Wharf", "Rare", 10, "Take 3 hidden contracts and choose 2", 8, "Take 5 hidden contracts and choose 3", "2 Amber/Shell", "1 Hid. Contract", 8, 4],
  ["F-O", "River Port", "Uncommon", 8, "Take 2 visible contracts", 6, "Take 3 visible/hidden contracts", "2 Amber/Pearl", "1 Vis. Contract", 6, 3],
  ["F-O", "Mangrove Haven", "Uncommon", 8, "Gain 3 Amber/Pearl OR 2 Amber/Crystal/Pearl/Shell. Place 1 Shield", 6, "Gain 5 Amber/Pearl OR 3 Amber/Crystal/Pearl/Shell. Place 2 Shields", "2 Amber/Pearl", "1 Shield", 6, 3],
  ["S-O", "Leviathan Dock", "Rare", 10, "Pay 5 Shell/Pearl for 1 Worker and Crown", 8, "Pay 3 Shell/Pearl for 1 Worker", "2 Shell/Pearl", "Crown", 8, 4],
  ["S-O", "Pearlgate Harbor", "Rare", 10, "Exchange chosen Shell/Pearl for 1 Sigil each", 8, "Exchange chosen Amber/Crystal/Pearl/Shell for 1 Sigil each", "2 Shell/Pearl", "2 Sigils", 8, 4],
  ["M-F-S", "Frontier Crossing", "Uncommon", 10, "Pay 3 Amber/Crystal/Shell for 2 Relics", 8, "Pay 3 Amber/Crystal/Pearl/Shell for 3 Relics", "3 Amber/Crystal/Shell", "2 Relics", 8, 4],
  ["M-F-S", "Pioneer Enclave", "Uncommon", 10, "Build a Building with 3 fewer Sigils, no worker placed", 8, "Build a Building with 5 fewer Sigils, no worker placed", "3 Sigils", "3 Sigils/Relics", 8, 4],
  ["M-F-O", "Explorer's Haven", "Uncommon", 10, "Take 2 visible/hidden contracts from two ports", 8, "Take 4 visible/hidden contracts from different ports", "3 Amber/Crystal/Pearl", "1 Vis./Hid. Contract", 8, 4],
  ["M-F-O", "Crystal Anchorage", "Uncommon", 10, "Pay 3 Amber/Crystal/Pearl for 2 Relics", 8, "Pay 3 Amber/Crystal/Pearl/Shell for 3 Relics", "3 Amber/Crystal/Pearl", "2 Relics", 8, 4],
  ["M-S-O", "Stormwatch Bastion", "Uncommon", 10, "Look 2 upcoming Disasters. Place 2 Shields", 8, "Look 3 upcoming Disasters. Place 3 Shields", "Return 2 Workers", "Look 1 Disaster", 8, 4],
  ["M-S-O", "Sea Cliff Citadel", "Uncommon", 10, "Move 1 unoccupied Tile and Reserve it OR swap 2 tiles", 8, "Move 2 unoccupied Tile and Reserve them OR swap 2 pairs of tiles", "3 Shell/Crystal/Pearl", "2 Sigils", 8, 4],
  ["F-S-O", "Emerald Bay", "Uncommon", 10, "Gain accumulated 1 Amber 1 Shell 1 Pearl", 8, "Gain accumulated 2 Amber 2 Shell 2 Pearl", "3 Amber/Shell/Pearl", "3 Sigil/Relic", 8, 4],
  ["F-S-O", "Tidal Sanctuary", "Uncommon", 10, "Choose 2 destroyed buildings and gain resources equal to half its Sigil cost in that terrain type", 8, "Choose 3 destroyed buildings and gain any resources equal to half its Sigil cost", "3 Sigils", "3 Amber/Crystal/Pearl/Shell", 8, 4],
  ["M-F-S-O", "Eternal Tide Citadel", "Rare", 12, "Gain 4 Amber/Crystal/Pearl/Shell and place Shields on this building and on each of your buildings adjacent to it", 10, "Gain 8 Amber/Crystal/Pearl/Shell and place Shields on this building and on each of your buildings", "4 Amber/Crystal/Pearl/Shell", "5 Amber/Crystal/Pearl/Shell/Sigil/Relic", 10, 5],
  ["M-F-S-O", "Nexus of the Broken World", "Rare", 12, "Copy other building's action. You may spend 1 Sigil to copy a second building's action.", 10, "Copy 3 other building's action.", "4 Amber/Crystal/Pearl/Shell", "5 Amber/Crystal/Pearl/Shell/Sigil/Relic", 10, 5]
];

function cardId(name) {
  return name
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

function terrainParts(code) {
  return code.split("-");
}

function normalizedRarity(rarity) {
  return rarity.toLowerCase();
}

function actionType(text) {
  const lower = text.toLowerCase();
  if (lower.includes("accumulated")) return "accumulate";
  if (lower.includes("trade") || lower.includes("exchange")) return "convert";
  if (lower.includes("relic")) return "resource_to_relic";
  if (lower.includes("worker")) return "recruit_worker";
  if (lower.includes("shield")) return "shield";
  if (lower.includes("reservation") || lower.includes("reserve")) return "reserve";
  if (lower.includes("disaster")) return "oracle";
  if (lower.includes("rebuild") || lower.includes("destroyed")) return "rebuild";
  if (lower.includes("move building")) return "relocate_building";
  if (lower.includes("contract")) return "contract";
  if (lower.includes("fewer sigils")) return "build_discount";
  if (lower.includes("tile") || lower.includes("swap")) return "terraform";
  if (lower.includes("copy")) return "copy";
  if (lower.includes("gain")) return "gain";
  return "special";
}

function parseSimpleReward(text) {
  if (!text || text.includes("/") || text.includes("Any") || text.includes("Crown") || text.includes("Shield") || text.includes("Worker") || text.includes("Contract") || text.includes("Disaster") || text.includes("Reservation")) {
    return null;
  }
  const reward = {};
  const matches = text.matchAll(/(\d+)\s+(Amber|Crystal|Pearl|Shell|Sigils?|Relics?)/gi);
  for (const match of matches) {
    const key = match[2].toLowerCase().replace(/s$/, "");
    reward[key === "sigil" ? "sigils" : key === "relic" ? "relics" : key] = Number(match[1]);
  }
  return Object.keys(reward).length ? reward : null;
}

function buildCard(row) {
  const [terrain, name, rarity, sigilCost, actionText, relicCost, upgradedActionText, ownershipText, upgradedOwnershipText, upgradeRenown, survivingRenown] = row;
  const adjustedSigilCost = ({ 6: 4, 8: 5, 10: 6, 12: 7 })[sigilCost] || sigilCost;
  const adjustedRelicCost = ({ 4: 2, 6: 3, 8: 4, 10: 5 })[relicCost] || relicCost;
  const ownerReward = parseSimpleReward(ownershipText);
  return {
    id: cardId(name),
    name,
    terrain,
    terrainParts: terrainParts(terrain),
    rarity: normalizedRarity(rarity),
    cost: { sigils: adjustedSigilCost },
    buildCost: { sigils: adjustedSigilCost },
    upgradeCost: { relics: adjustedRelicCost },
    action: {
      type: actionType(actionText),
      text: actionText
    },
    upgradedAction: {
      type: actionType(upgradedActionText),
      text: upgradedActionText
    },
    ownership: {
      text: ownershipText,
      reward: ownerReward
    },
    upgradedOwnership: {
      text: upgradedOwnershipText,
      reward: parseSimpleReward(upgradedOwnershipText)
    },
    upgradeRenown,
    survivingRenown,
    actionDescription: actionText,
    upgradedActionDescription: upgradedActionText,
    ownerReward: ownerReward || {},
    vp: survivingRenown,
    upgradedVp: survivingRenown
  };
}

window.BUILDING_CATALOG = buildingRows.map(buildCard);

const buildingActionRows = [
  ["B01", [{ type: "accumulate", resources: ["amber"], base: 1, upgradedBase: 2, icon: "X\u{1F7E0}", upgradedIcon: "X\u{1F7E0}" }], { base: { amber: 1 }, upgraded: { amber: 2 } }],
  ["B02", [{ type: "tradeChoice", from: "amber", amount: 2, upgradedAmount: 1, choices: ["pearl", "crystal", "shell"], toAmount: 2, icon: "2\u{1F7E0}\u27942\u26AA/\u{1F48E}/\u{1F41A}", upgradedIcon: "1\u{1F7E0}\u27942\u26AA/\u{1F48E}/\u{1F41A}" }, { type: "tradeFixed", from: "amber", amount: 3, upgradedAmount: 2, to: "sigils", toAmount: 2, icon: "3\u{1F7E0}\u27942\u{1F300}", upgradedIcon: "2\u{1F7E0}\u27942\u{1F300}" }], { base: { amber: 1 }, upgraded: { amber: 2 } }],
  ["B03", [{ type: "accumulate", resources: ["pearl"], base: 1, upgradedBase: 2, icon: "X\u26AA", upgradedIcon: "X\u26AA" }], { base: { pearl: 1 }, upgraded: { pearl: 2 } }],
  ["B04", [{ type: "tradeChoice", from: "pearl", amount: 2, upgradedAmount: 1, choices: ["amber", "crystal", "shell"], toAmount: 2, icon: "2\u26AA\u27942\u{1F7E0}/\u{1F48E}/\u{1F41A}", upgradedIcon: "1\u26AA\u27942\u{1F7E0}/\u{1F48E}/\u{1F41A}" }, { type: "tradeFixed", from: "pearl", amount: 3, upgradedAmount: 2, to: "sigils", toAmount: 2, icon: "3\u26AA\u27942\u{1F300}", upgradedIcon: "2\u26AA\u27942\u{1F300}" }], { base: { pearl: 1 }, upgraded: { pearl: 2 } }],
  ["B05", [{ type: "accumulate", resources: ["crystal"], base: 1, upgradedBase: 2, icon: "X\u{1F48E}", upgradedIcon: "X\u{1F48E}" }], { base: { crystal: 1 }, upgraded: { crystal: 2 } }],
  ["B06", [{ type: "tradeChoice", from: "crystal", amount: 2, upgradedAmount: 1, choices: ["amber", "pearl", "shell"], toAmount: 2, icon: "2\u{1F48E}\u27942\u{1F7E0}/\u26AA/\u{1F41A}", upgradedIcon: "1\u{1F48E}\u27942\u{1F7E0}/\u26AA/\u{1F41A}" }, { type: "tradeFixed", from: "crystal", amount: 3, upgradedAmount: 2, to: "sigils", toAmount: 2, icon: "3\u{1F48E}\u27942\u{1F300}", upgradedIcon: "2\u{1F48E}\u27942\u{1F300}" }], { base: { crystal: 1 }, upgraded: { crystal: 2 } }],
  ["B07", [{ type: "accumulate", resources: ["shell"], base: 1, upgradedBase: 2, icon: "X\u{1F41A}", upgradedIcon: "X\u{1F41A}" }], { base: { shell: 1 }, upgraded: { shell: 2 } }],
  ["B08", [{ type: "tradeChoice", from: "shell", amount: 2, upgradedAmount: 1, choices: ["amber", "pearl", "crystal"], toAmount: 2, icon: "2\u{1F41A}\u27942\u{1F7E0}/\u26AA/\u{1F48E}", upgradedIcon: "1\u{1F41A}\u27942\u{1F7E0}/\u26AA/\u{1F48E}" }, { type: "tradeFixed", from: "shell", amount: 3, upgradedAmount: 2, to: "sigils", toAmount: 2, icon: "3\u{1F41A}\u27942\u{1F300}", upgradedIcon: "2\u{1F41A}\u27942\u{1F300}" }], { base: { shell: 1 }, upgraded: { shell: 2 } }],
  ["B09", [{ type: "payPoolGain", pool: ["amber", "crystal"], amount: 2, gain: { relics: 1 }, icon: "2\u{1F7E0}/\u{1F48E}\u2794\u{1F9FF}" }], { baseChoose: ["amber", "crystal"], baseChooseCount: 2, upgraded: { relics: 1 } }],
  ["B10", [{ type: "recruit", pool: ["amber", "crystal"], amount: 5, upgradedAmount: 3, crown: true, upgradedCrown: false, icon: "5\u{1F7E0}/\u{1F48E}\u2794\u{1F464}\u{1F451}", upgradedIcon: "3\u{1F7E0}/\u{1F48E}\u2794\u{1F464}" }], { baseChoose: ["amber", "crystal"], baseChooseCount: 2, upgradedCrown: true }],
  ["B11", [{ type: "shield", count: 1, upgradedCount: 2, icon: "\u{1F6E1}\uFE0F", upgradedIcon: "2\u{1F6E1}\uFE0F" }], { baseChoose: ["crystal", "shell"], baseChooseCount: 2, upgradedShield: 1 }],
  ["B12", [{ type: "reserve", count: 1, upgradedCount: 2, icon: "\u{1F512}", upgradedIcon: "2\u{1F512}" }], { baseChoose: ["crystal", "shell"], baseChooseCount: 2, upgradedReserve: 1 }],
  ["B13", [{ type: "lookDisaster", count: 2, upgradedCount: 3, icon: "2\u26A0\uFE0F", upgradedIcon: "3\u26A0\uFE0F" }], { baseReturnWorker: true, upgradedLook: 1 }],
  ["B14", [{ type: "rebuild", discount: "half", upgradedDiscount: "free", icon: "\u27F2\u{1F4A5}:\u{1F6E0}\u00BD\u{1F300}", upgradedIcon: "\u27F2\u{1F4A5}:\u{1F6E0}\u2205\u{1F300}" }], { base: { sigils: 2 }, upgraded: { relics: 2 } }],
  ["B15", [{ type: "relocate", shield: false, upgradedShield: true, icon: "\u{1F6E0}\u2B08\u23E3=\u23E3", upgradedIcon: "\u{1F6E1}\u{1F6E0}\u2B08\u23E3" }], { baseChoose: ["amber", "shell"], baseChooseCount: 2, upgradedShield: 1 }],
  ["B16", [{ type: "hiddenContracts", draw: 3, keep: 2, upgradedDraw: 5, upgradedKeep: 3, icon: "3\u2753\u{1F4DC}\u25B72\u{1F4DC}", upgradedIcon: "5\u2753\u{1F4DC}\u25B73\u{1F4DC}" }], { baseChoose: ["amber", "shell"], baseChooseCount: 2, upgradedHiddenContract: 1 }],
  ["B17", [{ type: "visibleContracts", keep: 2, upgradedKeep: 3, icon: "2\u{1F4DC}", upgradedIcon: "3\u{1F4DC}/\u2753\u{1F4DC}" }], { baseChoose: ["amber", "pearl"], baseChooseCount: 2, upgradedVisibleContract: 1 }],
  ["B18", [{ type: "gainChoiceShield", pool: ["amber", "pearl"], count: 3, upgradedCount: 5, shieldCount: 1, upgradedShieldCount: 2, icon: "3\u{1F7E0}/\u26AA \u{1F6E1}\uFE0F", upgradedIcon: "5\u{1F7E0}/\u26AA 2\u{1F6E1}\uFE0F" }, { type: "gainChoiceShield", pool: ["amber", "crystal", "pearl", "shell"], count: 2, upgradedCount: 3, shieldCount: 1, upgradedShieldCount: 2, icon: "2\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A} \u{1F6E1}", upgradedIcon: "3\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A} 2\u{1F6E1}" }], { baseChoose: ["amber", "pearl"], baseChooseCount: 2, upgradedShield: 1 }],
  ["B19", [{ type: "recruit", pool: ["shell", "pearl"], amount: 5, upgradedAmount: 3, crown: true, upgradedCrown: false, icon: "5\u{1F41A}/\u26AA\u2794\u{1F464}\u{1F451}", upgradedIcon: "3\u{1F41A}/\u26AA\u2794\u{1F464}" }], { baseChoose: ["shell", "pearl"], baseChooseCount: 2, upgradedCrown: true }],
  ["B20", [{ type: "payPoolGain", pool: ["shell", "pearl"], upgradedPool: ["amber", "crystal", "pearl", "shell"], amount: 1, anyAmount: true, gainPer: { sigils: 1 }, upgradedAnyAmount: true, upgradedGainPer: { sigils: 1 }, icon: "\u2940\u{1F41A}/\u26AA\u2794\u{1F300}", upgradedIcon: "\u2940\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A}\u2794\u{1F300}" }], { baseChoose: ["shell", "pearl"], baseChooseCount: 2, upgraded: { sigils: 2 } }],
  ["B21", [{ type: "payPoolGain", pool: ["amber", "crystal", "shell"], amount: 3, gain: { relics: 2 }, upgradedPool: ["amber", "crystal", "pearl", "shell"], upgradedAmount: 3, upgradedGain: { relics: 3 }, icon: "3\u{1F7E0}/\u{1F48E}/\u{1F41A}\u27942\u{1F9FF}", upgradedIcon: "3\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A}\u27943\u{1F9FF}" }], { baseChoose: ["amber", "crystal", "shell"], baseChooseCount: 3, upgraded: { relics: 2 } }],
  ["B22", [{ type: "discountBuild", discount: 3, upgradedDiscount: 5, icon: "\u{1F6E0}[-3\u{1F300}]\u29B8\u{1F464}", upgradedIcon: "\u{1F6E0}[-5\u{1F300}]\u29B8\u{1F464}" }], { base: { sigils: 3 }, upgradedChoose: ["sigils", "relics"], upgradedChooseCount: 3 }],
  ["B23", [{ type: "mixedContracts", count: 2, upgradedCount: 4, icon: "2\u2260\u{1FAB6}\u{1F30A}\u2693\u{1F3AF}", upgradedIcon: "4\u2260\u{1FAB6}\u{1F30A}\u2693\u{1F3AF}" }], { baseChoose: ["amber", "crystal", "pearl"], baseChooseCount: 3, upgradedVisibleContract: 1 }],
  ["B24", [{ type: "payPoolGain", pool: ["amber", "crystal", "pearl"], amount: 3, gain: { relics: 2 }, upgradedPool: ["amber", "crystal", "pearl", "shell"], upgradedAmount: 3, upgradedGain: { relics: 3 }, icon: "3\u{1F7E0}/\u{1F48E}/\u26AA\u27942\u{1F9FF}", upgradedIcon: "3\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A}\u27943\u{1F9FF}" }], { baseChoose: ["amber", "crystal", "pearl"], baseChooseCount: 3, upgraded: { relics: 2 } }],
  ["B25", [{ type: "lookDisasterShield", count: 2, shieldCount: 2, upgradedCount: 3, upgradedShieldCount: 3, icon: "2\u26A0\uFE0F 2\u{1F6E1}\uFE0F", upgradedIcon: "3\u26A0\uFE0F 3\u{1F6E1}\uFE0F" }], { baseReturnWorkerCount: 2, upgradedLook: 1 }],
  ["B26", [{ type: "tileMove", count: 1, upgradedCount: 2, icon: "\u2B08\u23E3\u2190\u{1F512}", upgradedIcon: "\u2B082\u23E3\u2190\u{1F512}" }, { type: "tileSwap", count: 1, upgradedCount: 2, icon: "\u23E3\u21C4\u23E3", upgradedIcon: "2\u23E3\u21C42\u23E3" }], { baseChoose: ["shell", "crystal", "pearl"], baseChooseCount: 3, upgraded: { sigils: 2 } }],
  ["B27", [{ type: "accumulate", resources: ["amber", "shell", "pearl"], base: 1, upgradedBase: 2, icon: "X\u{1F7E0} X\u{1F41A} X\u26AA", upgradedIcon: "X\u{1F7E0} X\u{1F41A} X\u26AA" }], { baseChoose: ["amber", "shell", "pearl"], baseChooseCount: 3, upgradedChoose: ["sigils", "relics"], upgradedChooseCount: 3 }],
  ["B28", [{ type: "salvageDestroyed", count: 2, upgradedCount: 3, icon: "2\u{1F4A5}:\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A}=\u00BD\u{1F300}", upgradedIcon: "3\u{1F4A5}:\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A}=\u00BD\u{1F300}" }], { base: { sigils: 3 }, upgradedChoose: ["amber", "crystal", "pearl", "shell"], upgradedChooseCount: 3 }],
  ["B29", [{ type: "gainChoiceShield", pool: ["amber", "crystal", "pearl", "shell"], count: 4, upgradedCount: 8, shieldMode: "adjacent", upgradedShieldMode: "allOwned", icon: "4\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A}\u2190\u{1F6E1}\u2794\u{1F6E0}\u2014\u{1F6E0}", upgradedIcon: "8\u{1F7E0}/\u{1F48E}/\u26AA/\u{1F41A}\u2190\u{1F6E1}\u2794\u{1F6E0}" }], { baseChoose: ["amber", "crystal", "pearl", "shell"], baseChooseCount: 4, upgradedChoose: ["amber", "crystal", "pearl", "shell", "sigils", "relics"], upgradedChooseCount: 5 }],
  ["B30", [{ type: "copyBuilding", count: 1, upgradedCount: 3, icon: "\u2398\u{1F6E0}(\u{1F300}\u2794+\u2398)", upgradedIcon: "3\u2398\u{1F6E0}" }], { baseChoose: ["amber", "crystal", "pearl", "shell"], baseChooseCount: 4, upgradedChoose: ["amber", "crystal", "pearl", "shell", "sigils", "relics"], upgradedChooseCount: 5 }]
];

function cloneAbility(value) {
  if (!value || typeof value !== "object") return value;
  return JSON.parse(JSON.stringify(value));
}

function attachBuildingAbilities(card, index) {
  const code = `B${String(index + 1).padStart(2, "0")}`;
  const row = buildingActionRows.find(([id]) => id === code);
  if (!row) return { ...card, code, abilities: [], ownerBonus: {} };
  const [, abilities, ownerBonus] = row;
  return {
    ...card,
    code,
    abilities: abilities.map(cloneAbility),
    ownerBonus: cloneAbility(ownerBonus)
  };
}

window.BUILDING_CATALOG = window.BUILDING_CATALOG.map(attachBuildingAbilities);

const contractRows = {
  legacy: [
    ["L01", "Guild Registry", "For each Building with cost more than 5 Sigils", "Gain 2 Renown, max 12"],
    ["L02", "Old Foundations", "For each single terrain Building you have surviving", "Gain 3 Renown, max 12"],
    ["L03", "Noble Works", "For each two or three terrain Building you have surviving", "Gain 2 Renown, max 10"],
    ["L04", "Middle Earth", "For each surviving Building on middle ring changeable tiles", "Gain 2 Renown, max 10"],
    ["L05", "Inner Claims", "For each surviving Building on inner ring changeable tiles", "Gain 3 Renown, max 12"],
    ["L06", "Outer Claims", "For each surviving Building on outer ring changeable tiles", "Gain 3 Renown, max 12"],
    ["L07", "Tide Patron", "For each completed Tide contract", "Gain 2 Renown, max 12"],
    ["L08", "Anchor Patron", "For each Anchor in play", "Gain 2 Renown, max 12"],
    ["L09", "Plot Patron", "For each Plot played", "Gain 1 Renown, max 10"],
    ["L10", "Legacy Patron", "For each other Legacy scored", "Gain 2 Renown, max 10"],
    ["L11", "Upgraded Works", "For each upgraded building", "Gain 3 Renown, max 15"],
    ["L12", "Standing Works", "For each surviving building", "Gain 2 Renown, max 12"],
    ["L13", "Broken Works", "For each destroyed building you own", "Gain 2 Renown, max 10"],
    ["L14", "Forest Lineage", "For each Forest in your building terrains", "Gain 1 Renown, max 10"],
    ["L15", "Mountain Lineage", "For each Mountain in your building terrains", "Gain 1 Renown, max 10"],
    ["L16", "Shore Lineage", "For each Shore in your building terrains", "Gain 1 Renown, max 10"],
    ["L17", "Ocean Lineage", "For each Ocean in your building terrains", "Gain 1 Renown, max 10"],
    ["L18", "Hybrid Charter", "For each multi-terrain building", "Gain 2 Renown, max 12"],
    ["L19", "Rare Ground", "For each 3+ terrain building", "Gain 4 Renown, max 12"],
    ["L20", "Broken World Claim", "For each 4-terrain building", "Gain 6 Renown, max 18"],
    ["L21", "North Deed", "For each building in North sector", "Gain 2 Renown, max 8"],
    ["L22", "West Deed", "For each building in West sector", "Gain 2 Renown, max 8"],
    ["L23", "South Deed", "For each building in South sector", "Gain 2 Renown, max 8"],
    ["L24", "East Deed", "For each building in East sector", "Gain 2 Renown, max 8"],
    ["L25", "Worker Host", "For each worker you have at game end", "Gain 2 Renown, max 12"],
    ["L26", "Reserved Claims", "For each reservation you have at game end", "Gain 3 Renown, max 12"],
    ["L27", "Shield Record", "For each shielded building at game end", "Gain 3 Renown, max 12"],
    ["L28", "Balanced Stores", "For each full set of Amber/Pearl/Crystal/Shell", "Gain 3 Renown, max 12"],
    ["L29", "Port Archive", "For each Tide, Plot, or Anchor card in play", "Gain 1 Renown, max 12"],
    ["L30", "Island Chronicle", "For each terrain type represented in your buildings", "Gain 3 Renown, max 12"],
    ["L31", "Amber Census", "Before conversion, for each 3 Amber", "Gain 1 Renown, max 10"],
    ["L32", "Crystal Census", "Before conversion, for each 3 Crystal", "Gain 1 Renown, max 10"],
    ["L33", "Pearl Census", "Before conversion, for each 3 Pearl", "Gain 1 Renown, max 10"],
    ["L34", "Shell Census", "Before conversion, for each 3 Shell", "Gain 1 Renown, max 10"],
    ["L35", "Amberglass Ledger", "Before conversion, for each Amber/Crystal pair", "Gain 1 Renown, max 10"],
    ["L36", "Sunpearl Ledger", "Before conversion, for each Amber/Pearl pair", "Gain 1 Renown, max 10"],
    ["L37", "Embershell Ledger", "Before conversion, for each Amber/Shell pair", "Gain 1 Renown, max 10"],
    ["L38", "Moonstone Ledger", "Before conversion, for each Crystal/Pearl pair", "Gain 1 Renown, max 10"],
    ["L39", "Deepglass Ledger", "Before conversion, for each Crystal/Shell pair", "Gain 1 Renown, max 10"],
    ["L40", "Tidewhorl Ledger", "Before conversion, for each Pearl/Shell pair", "Gain 1 Renown, max 10"]
  ],
  tides: [
    ["T01", "Amber Shipment", "3 Amber", "Gain 3 Sigils and 1 Renown"],
    ["T02", "Pearl Shipment", "3 Pearl", "Gain 3 Sigils and 1 Renown"],
    ["T03", "Crystal Shipment", "3 Crystal", "Gain 3 Sigils and 1 Renown"],
    ["T04", "Shell Shipment", "3 Shell", "Gain 3 Sigils and 1 Renown"],
    ["T05", "Amber Cache", "5 Amber", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T06", "Pearl Cache", "5 Pearl", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T07", "Crystal Cache", "5 Crystal", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T08", "Shell Cache", "5 Shell", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T09", "Mixed Cargo", "1 Amber 1 Pearl 1 Crystal 1 Shell", "Gain 5 Sigils and 2 Renown"],
    ["T10", "Full Manifest", "2 Amber 2 Pearl 2 Crystal 2 Shell", "Gain 5 Relics and 5 Sigils and 2 Renown"],
    ["T11", "Forest Tithe", "2 Amber 1 Shell", "Gain 4 Sigils and 1 Renown"],
    ["T12", "Mountain Tithe", "2 Crystal 1 Amber", "Gain 4 Sigils and 1 Renown"],
    ["T13", "Ocean Tithe", "2 Pearl 1 Shell", "Gain 4 Sigils and 1 Renown"],
    ["T14", "Shore Tithe", "2 Shell 1 Pearl", "Gain 4 Sigils and 1 Renown"],
    ["T15", "Relic Bargain", "6 Amber/Crystal/Pearl/Shell", "Gain 3 Relics and 4 Sigils and 2 Renown"],
    ["T16", "Sigil Bargain", "4 Amber/Crystal/Pearl/Shell", "Gain 5 Sigils and 2 Renown"],
    ["T17", "Tide Offering", "2 Pearl 2 Shell", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T18", "Grove Offering", "2 Amber 2 Shell", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T19", "Mine Offering", "2 Crystal 2 Amber", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T20", "Harbor Offering", "2 Pearl 2 Crystal", "Gain 2 Relics and 3 Sigils and 2 Renown"],
    ["T21", "Common Freight", "2 same resources", "Gain 3 Sigils and 1 Renown"],
    ["T22", "Heavy Freight", "4 same resources", "Gain 2 Relics and 4 Sigils and 1 Renown"],
    ["T23", "Rare Freight", "3 different resources", "Gain 4 Sigils and 1 Renown"],
    ["T24", "Crown Tribute", "2 Amber/Crystal/Pearl/Shell while holding Crown", "Gain 2 Relics and 2 Sigils and 1 Renown"],
    ["T25", "Builder Payment", "Build this round", "Gain 3 Sigils and 1 Renown"],
    ["T26", "Upgrade Payment", "Upgrade this round", "Gain 2 Relics and 3 Sigils and 1 Renown"],
    ["T27", "Shielded Passage", "Have 1 shielded building", "Gain 5 Sigils and 1 Renown"],
    ["T28", "Salvage Cargo", "Have 1 destroyed building", "Gain 1 Relic and 3 Sigils and 1 Renown"],
    ["T29", "Small Tribute", "1 Amber/Crystal/Pearl/Shell", "Gain 2 Sigils and 1 Renown"],
    ["T30", "Grand Tribute", "8 Amber/Crystal/Pearl/Shell", "Gain 4 Relics and 5 Sigils and 2 Renown"],
    ["T31", "Signed Wake", "1 played contract", "Gain 1 Relic and 2 Sigils and 1 Renown"],
    ["T32", "Twin Accord", "2 played contracts", "Gain 2 Relics and 4 Sigils and 2 Renown"],
    ["T33", "Grand Accord", "3 played contracts", "Gain 3 Relics and 6 Sigils and 3 Renown"],
    ["T34", "Shield Levy", "1 shield", "Gain 2 Relics and 1 Sigil and 1 Renown"],
    ["T35", "Ward Levy", "2 shields", "Gain 4 Relics and 2 Sigils and 2 Renown"],
    ["T36", "Bulwark Levy", "3 shields", "Gain 6 Relics and 3 Sigils and 3 Renown"],
    ["T37", "Reserved Tithe", "1 reservation", "Gain 1 Relic and 1 Sigil and 1 Renown"],
    ["T38", "Claimed Tithe", "2 reservations", "Gain 2 Relics and 2 Sigils and 2 Renown"],
    ["T39", "Rubble Writ", "2 destroyed buildings", "Gain 3 Relics and 3 Sigils and 2 Renown"],
    ["T40", "Ruin Charter", "4 destroyed buildings", "Gain 5 Relics and 5 Sigils and 3 Renown"]
  ],
  anchors: [
    ["A01", "Amber Charter", "2 Sigils", "Each round you gain Amber, gain +1 Amber"],
    ["A02", "Pearl Charter", "2 Sigils", "Each round you gain Pearl, gain +1 Pearl"],
    ["A03", "Crystal Charter", "2 Sigils", "Each round you gain Crystal, gain +1 Crystal"],
    ["A04", "Shell Charter", "2 Sigils", "Each round you gain Shell, gain +1 Shell"],
    ["A05", "Builder Seal", "3 Sigils", "When you build, costs -1 Sigil"],
    ["A06", "Relic Seal", "3 Sigils", "When you upgrade, costs -1 Relic"],
    ["A07", "Safe Masonry", "1 Relic 1 Sigil", "When you build, that building gains shield"],
    ["A08", "Storm Ledger", "1 Relic 1 Sigil", "After disaster, gain 1 Sigil"],
    ["A09", "Salvage Rights", "2 Sigils", "When your building is destroyed, gain +1 Sigil"],
    ["A10", "Deep Salvage", "1 Relic", "When your upgraded building is destroyed, gain +1 Relic"],
    ["A11", "Crown Harbor", "3 Sigils", "When you take Crown, gain 1 Amber/Crystal/Pearl/Shell"],
    ["A12", "Watchtower Pact", "1 Relic 1 Sigil", "When you Look, also gain 1 Sigil"],
    ["A13", "Contract Clerk", "2 Sigils", "When you complete a contract, gain +1 Sigil"],
    ["A14", "Tide Clerk", "3 Sigils", "Tide rewards gain +1 Sigil"],
    ["A15", "Plot Whisperer", "2 Sigils", "Plot cards cost -1 resource"],
    ["A16", "Anchor Clerk", "1 Relic 1 Sigil", "Anchor cards cost -1 Sigil"],
    ["A17", "Legacy Scribe", "3 Sigils", "When you take a Legacy, gain 1 Sigil"],
    ["A18", "Market Eye", "2 Sigils", "After you redraw a market, gain 1 Sigil"],
    ["A19", "Reserve Charter", "2 Sigils", "You may keep 1 reservation between rounds"],
    ["A20", "Harbor Discount", "2 Relics 2 Sigils", "Once per round, claim a contract without spending a worker later"],
    ["A21", "Worker Bell", "2 Relics 2 Sigils", "After you place your last worker, gain 1 Amber/Crystal/Pearl/Shell"],
    ["A22", "Island Map", "2 Relics 2 Sigils", "At start of each round, Look at top disaster"],
    ["A23", "Stone Ward", "1 Relic", "After Rockslide resolves, gain 1 Crystal or 1 Amber"],
    ["A24", "Tide Ward", "1 Relic", "After Flood resolves, gain 1 Pearl or 1 Shell"],
    ["A25", "Shared Tools", "3 Sigils", "When another player builds on a terrain you have, gain 1 Sigil"],
    ["A26", "Hidden Dock", "1 Relic 1 Sigil", "Once per round, draw 1 hidden Tide and keep OR discard for 1 Sigil"],
    ["A27", "Old Compass", "1 Relic 1 Sigil", "Once per round, draw 1 hidden Plot and keep OR discard for 1 Sigil"],
    ["A28", "Guild Banner", "2 Relics 2 Sigils", "Owner bonuses from your buildings give +1 Sigil"],
    ["A29", "Relic Shrine", "2 Relics", "End of each round, if you have no Relics, gain 3 Relics"],
    ["A30", "Island Charter", "2 Relics 2 Sigils", "Once per round, reduce a Building or Upgrade cost by 1 Sigil or Relic"],
    ["A31", "Amber Tollhouse", "1 Renown", "When you spend 3 or more Amber, gain 1 Sigil"],
    ["A32", "Crystal Tollhouse", "1 Renown", "When you spend 3 or more Crystal, gain 1 Sigil"],
    ["A33", "Pearl Tollhouse", "1 Renown", "When you spend 3 or more Pearl, gain 1 Sigil"],
    ["A34", "Shell Tollhouse", "1 Renown", "When you spend 3 or more Shell, gain 1 Sigil"],
    ["A35", "Sigil Foundry", "2 Renown", "When you spend 3 or more Sigils, gain 1 Relic"],
    ["A36", "Relic Reliquary", "4 Renown", "When you spend 3 or more Relics, gain 1 Renown"],
    ["A37", "Matched Stores", "3 Renown", "When you spend 3 or more same resources, gain 2 Sigils"],
    ["A38", "Mixed Stores", "3 Renown", "When you spend 3 or more different resources, gain 2 Sigils"],
    ["A39", "High Toll", "5 Renown", "When you spend any Sigil or Relic, gain 1 Renown"],
    ["A40", "World Tithe", "10 Renown", "When you spend any resource, gain 1 Renown"]
  ],
  plots: [
    ["P01", "Quiet Theft", "2 Amber/Crystal", "Take up to 5 resources from target player. Worker:-2 Renown"],
    ["P02", "Forced Trade", "2 Pearl/Shell", "Swap up to 10 resources with target player. Worker:-2 Renown"],
    ["P03", "Broken Cart", "1 Shell", "Target player loses 4 Sigils; you gain 2 Sigils. Worker:-2 Renown"],
    ["P04", "False Map", "1 Amber", "Remove all target Reservations; gain 2 Sigils for each removed Reservation. Worker:-2 Renown"],
    ["P05", "Dock Delay", "1 Pearl", "Target cannot take Contracts this round; you gain 3 Sigils. Worker:-2 Renown"],
    ["P06", "Loose Stone", "1 Crystal", "Remove all shields from target buildings; gain 1 Sigil per removed shield. Worker:-2 Renown"],
    ["P07", "Secret Passage", "2 Crystal/Pearl", "Move all target workers to empty valid actions; gain 1 Sigil per moved worker. Worker:-3 Renown"],
    ["P08", "Bribe Guard", "3 Amber/Crystal/Pearl/Shell", "Use an action occupied by target as if empty; gain its owner bonus yourself if any. Worker:-2 Renown"],
    ["P09", "Toll Gate", "2 Amber/Pearl", "Target loses up to 3 Relics; you gain that many Relics. Worker:-3 Renown"],
    ["P10", "Stolen Letter", "2 Crystal/Shell", "See target hand and take one card. Worker:-3 Renown"],
    ["P11", "Tool Tax", "1 Amber", "Target pays you 1 Sigil for each surviving building they own, max 5 Sigils. Worker:-2 Renown"],
    ["P12", "Borrowed Relic", "2 Amber/Crystal/Pearl/Shell", "Use up to 3 target Relics as yours for one payment; gain 1 Sigil per borrowed Relic. Worker:-2 Renown"],
    ["P13", "Port Blockade", "1 Pearl", "Target pays extra 3 Sigils for port actions this round; extra Sigils go to you. Worker:-2 Renown"],
    ["P14", "Crown Challenge", "2 Amber/Crystal/Pearl/Shell", "Steal the Crown and steal up to 4 Sigils OR 2 Relics. Worker:-3 Renown"],
    ["P15", "Sabotage", "1 Crystal", "Remove 1 shield from target building. If none, target loses 4 Sigils and you gain 2 Sigils. Worker:-3 Renown"],
    ["P16", "Spyglass", "1 Pearl", "See target hand and take one random card. Worker:-3 Renown"],
    ["P17", "Warning Bell", "1 Shell", "Move up to 3 shields from target buildings to your buildings. Worker:-3 Renown"],
    ["P18", "Closed Gate", "2 same resources", "Target cannot Build/Upgrade this round; you gain 3 Sigils. Worker:-4 Renown"],
    ["P19", "Reserve Grab", "1 Amber", "Move all target Reservations to empty changeable tiles and make them yours. Worker:-2 Renown"],
    ["P20", "Unstable Ground", "1 Crystal", "Remove all target Reservations; gain 2 Sigils for each removed Reservation. Worker:-2 Renown"],
    ["P21", "Tide Toll", "1 Pearl", "Target discards all non-Legacy cards from hand or pays you 6 Sigils. Worker:-3 Renown"],
    ["P22", "Poisoned Gift", "1 Amber/Crystal/Pearl/Shell", "Give target 2 resources; steal 4 Sigils or 1 Relic from them. Worker:-2 Renown"],
    ["P23", "Blackmail", "2 different resources", "Target gives you 5 resources OR you gain 10 Sigils. Worker:-3 Renown"],
    ["P24", "Hidden Labor", "1 Shell", "Borrow up to 3 target available workers this round; gain 1 Sigil per borrowed worker. Worker:-4 Renown"],
    ["P25", "Cut the Line", "3 Amber/Crystal/Pearl/Shell", "Target skips their next turn this round; you gain 4 Sigils. Worker:-4 Renown"],
    ["P26", "Counteroffer", "Free", "Cancel a Plot targeting you; plotter loses 2 Renown. Worker:+2 Renown"],
    ["P27", "Emergency Ferry", "1 Pearl", "Return up to 3 target workers from board; target gains 3 Sigils each, you gain 1 Relic. Worker:-3 Renown"],
    ["P28", "Salvage Raid", "1 Crystal", "Target with destroyed building loses up to 5 Sigils; you gain that much Sigils. Worker:-2 Renown"],
    ["P29", "Whisper Network", "1 Amber", "See target hand; take 1 card unless they pay you 6 Sigils. Worker:-3 Renown"],
    ["P30", "Broken Oath", "3 same resources", "Deactivate up to 3 target Anchor cards unless they pay 2 Relics for each. Worker:-4 Renown"],
    ["P31", "Amber Counteroffer", "1 Amber", "Cancel a Plot targeting you; plotter loses 1 Renown. Worker:+1 Renown"],
    ["P32", "Crystal Counteroffer", "1 Crystal", "Cancel a Plot targeting you; plotter loses 1 Renown. Worker:+1 Renown"],
    ["P33", "Pearl Counteroffer", "1 Pearl", "Cancel a Plot targeting you; plotter loses 1 Renown. Worker:+1 Renown"],
    ["P34", "Shell Counteroffer", "1 Shell", "Cancel a Plot targeting you; plotter loses 1 Renown. Worker:+1 Renown"],
    ["P35", "Inner Lock", "1 Amber/Crystal/Pearl/Shell", "Target cannot use inner ring actions this round; you gain 2 Sigils. Worker:-2 Renown"],
    ["P36", "Middle Lock", "1 Amber/Crystal/Pearl/Shell", "Target cannot use middle ring actions this round; you gain 2 Sigils. Worker:-2 Renown"],
    ["P37", "Outer Lock", "1 Amber/Crystal/Pearl/Shell", "Target cannot use outer ring actions this round; you gain 2 Sigils. Worker:-2 Renown"],
    ["P38", "Forest Fracture", "3 Amber/Crystal", "Destroy target unshielded Forest/Mountain building; gain salvage resources from its terrain. Worker:-5 Renown"],
    ["P39", "Shore Fracture", "3 Pearl/Shell", "Destroy target unshielded Shore/Ocean building; gain salvage resources from its terrain. Worker:-5 Renown"],
    ["P40", "Hostile Merger", "Free", "Target gives you 3 Sigils, or you deactivate 1 of their active Anchors. Worker:-2 Renown"]
  ]
};

function legacyMax(scoring = "") {
  const match = String(scoring).match(/,\s*max\s*(\d+)/i);
  return match ? Number(match[1]) : null;
}

function stripLegacyMax(scoring = "") {
  return String(scoring).replace(/,\s*max\s*\d+/i, "").trim();
}

function tideImmediateRenown(reward = "") {
  const match = String(reward).match(/\band\s*(\d+)\s*Renown\b/i);
  return match ? Number(match[1]) : 0;
}

function stripTideRenown(reward = "") {
  return String(reward).replace(/\s+and\s+\d+\s+Renown\b/i, "").trim();
}

function plotRenownDelta(effect = "") {
  const match = String(effect).match(/Worker:\s*([+-]?)(\d+)\s*Renown/i);
  if (!match) return null;
  const sign = match[1] === "+" ? 1 : -1;
  return sign * Number(match[2]);
}

function stripPlotRenown(effect = "") {
  return String(effect).replace(/\s*\.?\s*Worker:\s*[+-]?\d+\s*Renown\s*/i, "").trim();
}

window.CONTRACTS_CATALOG = {
  legacy: contractRows.legacy.map(([id, name, condition, scoring]) => ({ id, name, condition, scoring: stripLegacyMax(scoring), maxRenown: legacyMax(scoring) })),
  tides: contractRows.tides.map(([id, name, deliver, reward]) => ({ id, name, deliver, reward: stripTideRenown(reward), immediateRenown: tideImmediateRenown(reward) })),
  anchors: contractRows.anchors.map(([id, name, cost, effect]) => ({ id, name, cost, effect })),
  plots: contractRows.plots.map(([id, name, cost, effect]) => ({ id, name, cost, effect: stripPlotRenown(effect), plotRenownDelta: plotRenownDelta(effect) ?? -1 }))
};
