// Prime 131 — Training Calendar: December 2026 (five weeks).
// Lessons live in training-2026-12-w1..w5.js (loaded first); this file links
// them to the calendar and sets each week's unlock date.

(function () {
  defineTrainingMonth({
    id: "2026-12",
    title: "December 2026",
    columns: [
      { id: "wine",       title: "Wine",      lens: "By The Bottle" },
      { id: "spirits",    title: "Other",     lens: "Basic Knowledge" },
      { id: "cocktails",  title: "Cocktails", lens: "Descriptive Language" },
      { id: "appetizers", title: "Appetizers", lens: "Storytelling" },
      { id: "entrees",    title: "Entrées",   lens: "Storytelling" },
      { id: "other",      title: "Other",     lens: "Storytelling" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2026-11-29", items: {
        wine:       { label: "Opus One / Ladoucette Pouilly-Fumé",     moduleId: "tc-2026-12-w1-wine" },
        spirits:    { label: "Cognac",                                 moduleId: "tc-2026-12-w1-cognac" },
        cocktails:  { label: "Gold Fashioned",                         moduleId: "tc-2026-12-w1-cocktail" },
        appetizers: { label: "East Coast Oysters",                     moduleId: "tc-2026-12-w1-oysters" },
        entrees:    { label: "Miso Marinated Cod",                     moduleId: "tc-2026-12-w1-cod" },
        other:      { label: "Uni &ndash; U.S.A. &amp; Japan",         moduleId: "tc-2026-12-w1-uni" }
      } },
      { n: 2, unlocksOn: "2026-12-06", items: {
        wine:       { label: "Caymus / Cakebread Chardonnay",          moduleId: "tc-2026-12-w2-wine" },
        spirits:    { label: "Rums",                                   moduleId: "tc-2026-12-w2-rums" },
        cocktails:  { label: "Scottish Manhattan",                     moduleId: "tc-2026-12-w2-cocktail" },
        appetizers: { label: "Jumbo Lump Mini Crab Cakes",             moduleId: "tc-2026-12-w2-crabcakes" },
        entrees:    { label: "Whole Roasted Lobster",                  moduleId: "tc-2026-12-w2-lobster" },
        other:      { label: "Scottish Salmon",                        moduleId: "tc-2026-12-w2-salmon" }
      } },
      { n: 3, unlocksOn: "2026-12-13", items: {
        wine:       { label: "Heitz &ldquo;Lot C-91&rdquo; / Louis Michel Chablis Vaillons", moduleId: "tc-2026-12-w3-wine" },
        spirits:    { label: "Mezcal",                                 moduleId: "tc-2026-12-w3-mezcal" },
        cocktails:  { label: "Negroni Bianco",                         moduleId: "tc-2026-12-w3-cocktail" },
        appetizers: { label: "Yellowtail Carpaccio",                   moduleId: "tc-2026-12-w3-carpaccio" },
        entrees:    { label: "Grilled Bone-in Short Rib",              moduleId: "tc-2026-12-w3-shortrib" },
        other:      { label: "Black Forest",                           moduleId: "tc-2026-12-w3-blackforest" }
      } },
      { n: 4, unlocksOn: "2026-12-20", items: {
        wine:       { label: "Ducru-Beaucaillou / Drouhin &ldquo;Les Folatières&rdquo;", moduleId: "tc-2026-12-w4-wine" },
        spirits:    { label: "Amari &amp; Aperitifs",                  moduleId: "tc-2026-12-w4-amari" },
        cocktails:  { label: "Gilded Goose",                           moduleId: "tc-2026-12-w4-cocktail" },
        appetizers: { label: "Fire Grilled Shellfish Tower",           moduleId: "tc-2026-12-w4-tower" },
        entrees:    { label: "Salt-Grilled Branzino",                  moduleId: "tc-2026-12-w4-branzino" },
        other:      { label: "Skillet Fudge",                          moduleId: "tc-2026-12-w4-skillet" }
      } },
      { n: 5, unlocksOn: "2026-12-27", items: {
        wine:       { label: "Dom Pérignon / Pol Roger Rosé",          moduleId: "tc-2026-12-w5-wine" },
        spirits:    { label: "Liqueurs &amp; Cordials",                moduleId: "tc-2026-12-w5-liqueurs" },
        cocktails:  { label: "Yuzu Basil Martini",                     moduleId: "tc-2026-12-w5-cocktail" },
        appetizers: { label: "Smoked Clam Chowder",                    moduleId: "tc-2026-12-w5-chowder" },
        entrees:    { label: "Prime 131 Burger",                       moduleId: "tc-2026-12-w5-burger" },
        other:      { label: "Truffle Butter",                         moduleId: "tc-2026-12-w5-truffle" }
      } }
    ]
  }, [].concat(TC_2026_12_W1, TC_2026_12_W2, TC_2026_12_W3, TC_2026_12_W4, TC_2026_12_W5));
})();
