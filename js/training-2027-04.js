// Prime 131 — Training Calendar: April 2027 (5 weeks).
// Lessons live in training-2027-04-w1..w5.js (loaded first); this file links
// them to the calendar and sets each week's unlock date.

(function () {
  defineTrainingMonth({
    id: "2027-04",
    title: "April 2027",
    columns: [
      { id: "wine",       title: "Wine",      lens: "By The Bottle" },
      { id: "spirits",    title: "Other",     lens: "Basic Knowledge" },
      { id: "cocktails",  title: "Cocktails", lens: "Descriptive Language" },
      { id: "appetizers", title: "Appetizers", lens: "Storytelling" },
      { id: "entrees",    title: "Entrées",   lens: "Storytelling" },
      { id: "other",      title: "Other",     lens: "Storytelling" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2027-03-28", items: {
        wine:       { label: "Jordan / Cambria \u201cKatherine's Vineyard\u201d", moduleId: "tc-2027-04-w1-wine" },
        spirits:    { label: "Patr\u00f3n: The Full Line", moduleId: "tc-2027-04-w1-patron" },
        cocktails:  { label: "Gin Martini", moduleId: "tc-2027-04-w1-cocktail" },
        appetizers: { label: "Fire-Roasted Beets", moduleId: "tc-2027-04-w1-beets" },
        entrees:    { label: "Grilled Asparagus", moduleId: "tc-2027-04-w1-asparagus" },
        other:      { label: "Ebi", moduleId: "tc-2027-04-w1-ebi" }
      } },
      { n: 2, unlocksOn: "2027-04-04", items: {
        wine:       { label: "Hundred Acre \u201cArk Vineyard\u201d / Calera", moduleId: "tc-2027-04-w2-wine" },
        spirits:    { label: "Premium Tequila: Don Julio, Clase Azul, C\u00f3digo", moduleId: "tc-2027-04-w2-premium" },
        cocktails:  { label: "Tom Collins", moduleId: "tc-2027-04-w2-cocktail" },
        appetizers: { label: "Bone Marrow: Pairing It", moduleId: "tc-2027-04-w2-marrow" },
        entrees:    { label: "Australian NY Strip: The Cut", moduleId: "tc-2027-04-w2-ausstrip" },
        other:      { label: "Unagi", moduleId: "tc-2027-04-w2-unagi" }
      } },
      { n: 3, unlocksOn: "2027-04-11", items: {
        wine:       { label: "Sadie \u201cColumella\u201d / Capensis", moduleId: "tc-2027-04-w3-wine" },
        spirits:    { label: "Sake", moduleId: "tc-2027-04-w3-sake" },
        cocktails:  { label: "Moscow Mule", moduleId: "tc-2027-04-w3-cocktail" },
        appetizers: { label: "Negi Toro Roll", moduleId: "tc-2027-04-w3-negitoro" },
        entrees:    { label: "French Fries", moduleId: "tc-2027-04-w3-fries" },
        other:      { label: "Akami", moduleId: "tc-2027-04-w3-akami" }
      } },
      { n: 4, unlocksOn: "2027-04-18", items: {
        wine:       { label: "Masi \u201cCostasera\u201d / Gambino \u201cIl Masso\u201d", moduleId: "tc-2027-04-w4-wine" },
        spirits:    { label: "Champagne &amp; Sparkling", moduleId: "tc-2027-04-w4-sparkling" },
        cocktails:  { label: "Last Word", moduleId: "tc-2027-04-w4-cocktail" },
        appetizers: { label: "Grilled Naan", moduleId: "tc-2027-04-w4-naan" },
        entrees:    { label: "Miso Cod: Guest Questions", moduleId: "tc-2027-04-w4-miso" },
        other:      { label: "Tamagoyaki", moduleId: "tc-2027-04-w4-tamago" }
      } },
      { n: 5, unlocksOn: "2027-04-25", items: {
        wine:       { label: "Enrico VI / Rieslingfreak", moduleId: "tc-2027-04-w5-wine" },
        spirits:    { label: "Port &amp; Dessert Wines", moduleId: "tc-2027-04-w5-port" },
        cocktails:  { label: "Mint Julep", moduleId: "tc-2027-04-w5-cocktail" },
        appetizers: { label: "Crab Cakes: Selling It", moduleId: "tc-2027-04-w5-crab" },
        entrees:    { label: "Prime Board (Monday Steak Night)", moduleId: "tc-2027-04-w5-primeboard" },
        other:      { label: "Chutoro", moduleId: "tc-2027-04-w5-chutoro" }
      } }
    ]
  }, [].concat(TC_2027_04_W1, TC_2027_04_W2, TC_2027_04_W3, TC_2027_04_W4, TC_2027_04_W5));
})();
