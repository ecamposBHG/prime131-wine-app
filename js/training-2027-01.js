// Prime 131 — Training Calendar: January 2027 (four weeks).
// Lessons live in training-2027-01-w1..w4.js (loaded first); this file links
// them to the calendar and sets each week's unlock date.

(function () {
  defineTrainingMonth({
    id: "2027-01",
    title: "January 2027",
    columns: [
      { id: "wine",       title: "Wine",      lens: "By The Bottle" },
      { id: "spirits",    title: "Other",     lens: "Basic Knowledge" },
      { id: "cocktails",  title: "Cocktails", lens: "Descriptive Language" },
      { id: "appetizers", title: "Appetizers", lens: "Storytelling" },
      { id: "entrees",    title: "Entrées",   lens: "Storytelling" },
      { id: "other",      title: "Other",     lens: "Storytelling" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2027-01-03", items: {
        wine:       { label: "Jadot Gevrey-Chambertin / Drouhin Saint-Véran", moduleId: "tc-2027-01-w1-wine" },
        spirits:    { label: "Bourbon: Small Batch &amp; Everyday",           moduleId: "tc-2027-01-w1-bourbon" },
        cocktails:  { label: "Tequila Twilight",                              moduleId: "tc-2027-01-w1-cocktail" },
        appetizers: { label: "Fried Shishitos",                               moduleId: "tc-2027-01-w1-shishitos" },
        entrees:    { label: "Wagyu Skirt Steak",                             moduleId: "tc-2027-01-w1-skirt" },
        other:      { label: "Hamachi",                                       moduleId: "tc-2027-01-w1-hamachi" }
      } },
      { n: 2, unlocksOn: "2027-01-10", items: {
        wine:       { label: "Flowers Pinot Noir / Sonoma-Cutrer &ldquo;Les Pierres&rdquo;", moduleId: "tc-2027-01-w2-wine" },
        spirits:    { label: "Bourbon: Finished &amp; Single Barrel",         moduleId: "tc-2027-01-w2-bourbon" },
        cocktails:  { label: "Mystic Garden",                                 moduleId: "tc-2027-01-w2-cocktail" },
        appetizers: { label: "Grilled Sourdough Bread",                       moduleId: "tc-2027-01-w2-sourdough" },
        entrees:    { label: "Marinated Chicken",                             moduleId: "tc-2027-01-w2-chicken" },
        other:      { label: "Sorbet Flight",                                 moduleId: "tc-2027-01-w2-sorbet" }
      } },
      { n: 3, unlocksOn: "2027-01-17", items: {
        wine:       { label: "Chimney Rock / Stag&rsquo;s Leap &ldquo;Karia&rdquo;", moduleId: "tc-2027-01-w3-wine" },
        spirits:    { label: "Bourbon: Allocated &amp; Rare",                 moduleId: "tc-2027-01-w3-bourbon" },
        cocktails:  { label: "Jade in the Shade",                             moduleId: "tc-2027-01-w3-cocktail" },
        appetizers: { label: "Prime 131 Roll",                                moduleId: "tc-2027-01-w3-roll" },
        entrees:    { label: "8oz Filet",                                     moduleId: "tc-2027-01-w3-filet" },
        other:      { label: "Hotate",                                        moduleId: "tc-2027-01-w3-hotate" }
      } },
      { n: 4, unlocksOn: "2027-01-24", items: {
        wine:       { label: "Gaja &ldquo;Sito Moresco&rdquo; / Pieropan Soave Classico", moduleId: "tc-2027-01-w4-wine" },
        spirits:    { label: "Rye Whiskey",                                   moduleId: "tc-2027-01-w4-rye" },
        cocktails:  { label: "Sazerac",                                       moduleId: "tc-2027-01-w4-cocktail" },
        appetizers: { label: "Oysters: Pairing It",                           moduleId: "tc-2027-01-w4-oysters" },
        entrees:    { label: "12oz Bone-In Filet",                            moduleId: "tc-2027-01-w4-boneinfilet" },
        other:      { label: "Prime 131 Steak Sauce",                         moduleId: "tc-2027-01-w4-sauce" }
      } }
    ]
  }, [].concat(TC_2027_01_W1, TC_2027_01_W2, TC_2027_01_W3, TC_2027_01_W4));
})();
