// Prime 131 — Training Calendar: January 2027, Week 4 lessons.
// Loaded before training-2027-01.js, which links these to the calendar.

const TC_2027_01_W4 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Gaja Sito Moresco / Pieropan Soave Classico */
  const wine = {
    id: "tc-2027-01-w4-wine",
    title: "Gaja “Sito Moresco” & Pieropan Soave: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Gaja “Sito Moresco”",
        sections: [
          sec("Italy's Most Influential Family",
            "Giovanni Gaja opened a small Barbaresco restaurant in 1859 and began making wine to go with the food. Five generations later, Angelo Gaja, starting in 1961, changed Italian winemaking: he was the first in Piedmont to use small French oak barriques and to plant Cabernet Sauvignon, Chardonnay and Sauvignon Blanc. His children Gaia, Rossana and Giovanni run it today.<br><br>“Sito Moresco” means “Moresco's site,” after the family who farmed the vineyard before Gaja bought it. It's Gaja's only true red blend: Nebbiolo with Merlot, Cabernet Sauvignon and Barbera. Each variety ferments separately. Small red fruit, violet, plum, black cherry.<br><br><b>Say it:</b> “Gaja has been making wine since 1859, and Angelo Gaja is the man who modernized Piedmont. This is his only blend: Nebbiolo with Merlot, Cabernet and Barbera. It's a way into a legendary name.”",
            "Ribeye, Short Rib, Exotic Wild Mushrooms.", "Pairs with")
        ]
      },
      {
        title: "Pieropan Soave Classico",
        sections: [
          sec("The Doctor Who Left Medicine",
            "Pieropan was founded in 1880 by Leonildo Pieropan, the town doctor of Soave, who left medicine for wine, reportedly because he couldn't stand the sight of blood. The family was the first to bottle single-vineyard Soave Classico crus, a first for the region, and in 2008 became the first certified organic estate in Soave.<br><br>The grapes, Garganega and Trebbiano di Soave, grow on volcanic-soil hillside terraces in the historic “Classico” zone, not the flatter land most big producers use. Brothers Andrea and Dario Pieropan took over in 2017. Yellow peach, dried apricot, almond.<br><br><b>Say it:</b> “It was started by a town doctor in 1880, and this family is why Soave is taken seriously. It's grown on volcanic hillsides and organic since 2008. Yellow peach, apricot and almond.”",
            "Salt-Grilled Branzino, Scottish Salmon, Exotic Wild Mushrooms.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Which grape is the base of Gaja's “Sito Moresco”?",
        ["Nebbiolo", "Sangiovese", "Pinot Noir", "Tempranillo"], 0),
      q("What does “Sito Moresco” mean?",
        ["Moresco's site", "Moorish hill", "Dark vineyard", "The red slope"], 0),
      q("What did Leonildo Pieropan do before making wine?",
        ["He was the town doctor", "He was a baker", "He was a priest", "He was a sailor"], 0),
      q("What was Pieropan's first in the region?",
        ["Single-vineyard Soave Classico bottlings", "A sparkling Soave", "A rosé", "A red Soave"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Rye Whiskey */
  const rye = {
    id: "tc-2027-01-w4-rye",
    title: "Rye Whiskey: Spice and Where It Comes From",
    category: "Bar",
    chapters: [
      {
        title: "What Makes It Rye",
        sections: [
          sec("The Rule and the Taste",
            "American rye whiskey is made from a grain mix that is at least 51% rye and aged in new, charred oak. Rye grain gives the whiskey spice, pepper and a drier, sharper character, where bourbon's corn makes it sweet. That's why rye is the traditional base for the Manhattan and the Sazerac."),
          sec("Same Name, Different Origins",
            "A lot of rye on the market is made in just a few places and then bought, blended or finished by another brand. That's normal. What matters is how each one is made and what it tastes like, so we'll cover each.")
        ]
      },
      {
        title: "The Ryes on Our List",
        sections: [
          sec("Woodford Reserve Rye",
            "The gentlest rye here. A low rye share, 53% rye, 33% corn, 14% malted barley, close to the legal minimum, in a pre-Prohibition style. Made in Woodford County, Kentucky, on the site of the oldest standing distillery in the US. 45.2% ABV. <b>Tastes:</b> black pepper, tobacco, marzipan, molasses."),
          sec("Bulleit Rye",
            "95% rye, 5% malted barley, one of the highest rye shares you can buy. Distilled at MGP Ingredients in Lawrenceburg, Indiana, and launched in 2011. 45% ABV. <b>Tastes:</b> rye spice, mint, vanilla, honey. A bartender's go-to."),
          sec("George Dickel Rye",
            "The same kind of 95% rye, distilled at MGP in Indiana. Dickel then chills it and filters it through sugar maple charcoal, the Lincoln County Process, before it goes into the barrel. That step softens the bite. Aged about 5 years. 45% ABV. <b>Tastes:</b> rye grain, clove, cinnamon, smooth."),
          sec("High West Double Rye",
            "A blend of two ryes: a young 95% rye from MGP, and High West's own older 80% rye, 20% malted rye. The Utah distillery blends them at 92 proof. 94 points from Wine Advocate. <b>Tastes:</b> cinnamon, ginger snap, juniper, mint."),
          sec("WhistlePig 10yr & Piggyback 6yr",
            "Both are 100% rye. The 10-year is WhistlePig's flagship, found in Alberta by master distiller Dave Pickerell, then blended and bottled at the farm in Shoreham, Vermont, at 100 proof (50% ABV): honey, vanilla, dried orchard fruit. The Piggyback 6yr is the bartender's rye, bottled at 96.56 proof (48.28% ABV), a tribute to Pickerell, who was born in 1956: rye spice, pepper, citrus."),
          sec("Blackland",
            "From Fort Worth, Texas. A blend of a 4-year-old rye sourced from a Minnesota distillery and Blackland's own young rye. 41.5% ABV. <b>Tastes:</b> cracked pepper, vanilla, leather, with a long allspice and cherry finish. Allocated."),
          sec("SirDavis",
            "A different recipe: 51% rye and 49% malted barley, no corn at all, inspired by Scotch and Japanese whisky and designed by Dr. Bill Lumsden of Glenmorangie and Ardbeg. Distilled in Indiana and finished in Pedro Ximénez sherry casks in Texas. 44% ABV. Named for Beyoncé's great-grandfather Davis Hogue. <b>Tastes:</b> orange zest, toffee, malted biscuit."),
          sec("Thomas H. Handy Sazerac",
            "From the Buffalo Trace Antique Collection. Roughly 51% rye, aged about 6 years, bottled uncut and unfiltered at barrel proof, the youngest of the collection. Named for the New Orleans bartender credited with switching the Sazerac cocktail from cognac to rye. <b>Tastes:</b> cinnamon, clove, orange peel. Allocated.")
        ]
      }
    ],
    test: [
      q("What is the minimum rye share in American rye whiskey?",
        ["51%", "20%", "75%", "100%"], 0),
      q("How does rye taste compared to bourbon?",
        ["Spicier and drier", "Sweeter", "Smokier", "Fruitier"], 0),
      q("Which rye uses a charcoal-mellowing step before barreling?",
        ["George Dickel", "Bulleit", "Woodford Reserve", "Blackland"], 0),
      q("What is different about SirDavis's mash bill?",
        ["No corn: 51% rye and 49% malted barley", "100% corn", "It uses oats", "Only wheat"], 0),
      q("Which rye is a 100% rye bartender's rye bottled at 96.56 proof?",
        ["WhistlePig Piggyback 6yr", "Bulleit Rye", "High West Double Rye", "Blackland"], 0),
      q("Where is Blackland made?",
        ["Fort Worth, Texas", "Louisville, Kentucky", "Salt Lake City", "Vermont"], 0),
      q("Which rye is the gentlest here, with a low 53% rye share in a pre-Prohibition style?",
        ["Woodford Reserve Rye", "Bulleit Rye", "WhistlePig 10yr", "George Dickel"], 0),
      q("Who is Thomas H. Handy Sazerac named for?",
        ["A New Orleans bartender", "A Kentucky farmer", "A Vermont founder", "A Texas moonshiner"], 0)
    ]
  };

  /* COCKTAILS · Sazerac */
  const sazerac = {
    id: "tc-2027-01-w4-cocktail",
    title: "Sazerac: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Sazerac",
        sections: [
          sec("The Build",
            "2 oz rye whiskey<br>¼ oz simple syrup<br>3 dashes Peychaud's bitters<br><br>A chilled rocks glass is rinsed with absinthe and the excess is discarded. The rye, syrup and bitters are stirred with ice and strained into the glass, with no ice. A lemon peel is expressed over the top, then discarded, not left in the glass."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> amber, clear, ice-free<br><b>Aroma:</b> anise, lemon oil, spice<br><b>Texture:</b> silky, concentrated, cold<br><b>Taste:</b> rye spice, herbal, bitters, a touch of sweet<br><b>Finish:</b> long, dry, anise"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's an old whiskey drink from New Orleans.”<br><br><b>Painted:</b> “It's the classic New Orleans cocktail: rye whiskey, a little sugar and Peychaud's bitters, stirred cold into a glass rinsed with absinthe. It smells like anise and lemon, and it's spicy, dry and serious.”",
            "A guest who wants a serious, old-school, spirit-forward drink.", "Best for"),
          sec("The New Orleans Story",
            "The Sazerac is one of the oldest American cocktails, born in 19th-century New Orleans. It was originally made with cognac, then switched to rye after a phylloxera outbreak devastated French vineyards and cognac became scarce. Thomas H. Handy, a New Orleans bartender and liquor salesman who acquired the Sazerac brand, is credited with the change to rye. Peychaud's bitters were created by Antoine Peychaud, a New Orleans apothecary. In 2008 Louisiana made the Sazerac New Orleans' official cocktail.")
        ]
      }
    ],
    test: [
      q("What spirit is in the Sazerac today?",
        ["Rye whiskey", "Bourbon", "Gin", "Rum"], 0),
      q("What coats the glass?",
        ["Absinthe", "Sugar", "Salt", "Vermouth"], 0),
      q("What happens to the lemon peel?",
        ["It's expressed over the drink and discarded", "It's left in the glass", "It's muddled", "It's flamed and dropped in"], 0),
      q("What was the Sazerac originally made with?",
        ["Cognac", "Gin", "Tequila", "Vodka"], 0)
    ]
  };

  /* APPETIZERS · Oysters: Pairing It */
  const oysterPairing = {
    id: "tc-2027-01-w4-oysters",
    title: "East Coast Oysters: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "Why Certain Wines Work",
        sections: [
          sec("The Rule of Oysters",
            "Oysters are salty, briny and delicate. Wines that work are <b>high in acidity</b>, <b>crisp</b> and <b>mineral</b>, and usually unoaked. Bubbles work too: they cleanse the palate between oysters. Heavy, oaky or sweet wines overwhelm them.<br><br>We serve oysters two ways: chilled with shallot ponzu and fresh wasabi, or roasted with a creamy, spicy fresno-coconut sauce and toasted panko. Both want something fresh and bright."),
        ]
      },
      {
        title: "By the Glass",
        sections: [
          sec("Ruffino Prosecco",
            "100% Glera from Veneto, Italy. Light and crisp: green apple, pear, citrus, white flower. It's an easy way to start the meal, and it's built for the raw bar."),
          sec("Emmolo Sauvignon Blanc",
            "From the Wagner family that makes Caymus, winemaker Jenny Wagner. Emmolo is her mother's family name: Sicilian immigrants who ran a grapevine nursery in St. Helena. 100% Sauvignon Blanc: citrus zest, white peach, fresh herb, wet stone. Bright acidity, nothing heavy.")
        ]
      },
      {
        title: "By the Bottle",
        sections: [
          sec("Ladoucette Pouilly-Fumé",
            "Flinty, citrusy Sauvignon Blanc from the Loire. The flint minerality echoes the oyster's sea-water note."),
          sec("Louis Michel Chablis “Vaillons”",
            "A bone-dry, unoaked Chablis, made only in stainless steel, with white peach, orange zest and a flinty edge. The classic oyster wine."),
          sec("Dom Pérignon & Champagne",
            "Dom Pérignon has white flowers, citrus and toasted brioche, and is on our oyster pairing list. So are Delamotte, Henriot Blanc de Blancs, Lallier Série R, Charles Heidsieck Brut Réserve and André Clouet. For a celebration, bubbles with oysters is the classic move.",
            "“Crisp and mineral is the key. Try a Chablis or a Champagne, or the Prosecco by the glass.”", "Say it")
        ]
      }
    ],
    test: [
      q("What do oysters need in a wine?",
        ["High acidity, crisp and mineral", "Big oak and vanilla", "Sweetness", "Heavy tannins"], 0),
      q("Which glass pour is a Prosecco for the raw bar?",
        ["Ruffino", "Emmolo", "Stag's Leap", "Cambria"], 0),
      q("What is Emmolo?",
        ["A Sauvignon Blanc from the Wagner family", "A Chardonnay from Sonoma", "A Champagne", "A rosé"], 0),
      q("What is special about Louis Michel's Chablis?",
        ["It's made only in stainless steel, with no oak", "It's aged in new oak", "It's sweet", "It's sparkling"], 0),
      q("Why do bubbles work with oysters?",
        ["They cleanse the palate between oysters", "They add sweetness", "They add oak", "They add tannin"], 0),
      q("What are the two ways we serve oysters?",
        ["Chilled and roasted", "Fried and smoked", "Steamed and grilled", "Raw only"], 0)
    ]
  };

  /* ENTRÉES · 12oz Bone-In Filet */
  const boneInFilet = {
    id: "tc-2027-01-w4-boneinfilet",
    title: "The 12oz Bone-In Filet: Tender, With Bone",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("Why Keep the Bone?",
            "The bone-in filet is the tenderloin cut with a bone attached. Cooking beef on the bone is a long tradition: the bone is said to add flavor and help keep the meat juicy, and it makes for a dramatic plate. It's the most tender cut with a little more character than the 8 oz.<br><br>At 12 oz it's the larger of our two Classics filets.",
            "“It's the most tender cut, cooked on the bone for extra flavor and a bigger presentation.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Live Fire, Wagyu Fat",
            "The 12 oz bone-in filet is seasoned with salt and pepper and cooked on the wood fire grill to the guest's temperature. The guest picks the wood: post oak, pecan or bourbon wood. It's brushed with rendered A5 wagyu fat right before serving and comes with garlic confit on the side.<br><br>Prime is the USDA's highest grade, awarded for tenderness, juiciness and flavor.",
            "Oberon, Madame de Beaucaillou.", "Pairs with"),
          sec("Say It at the Table",
            "“It's our tenderloin on the bone, 12 ounces, cooked over live wood. You choose post oak, pecan or bourbon wood. It's finished with A5 wagyu fat and comes with soft garlic confit.”")
        ]
      }
    ],
    test: [
      q("How big is the bone-in filet?",
        ["12 oz", "8 oz", "16 oz", "32 oz"], 0),
      q("Which muscle is it from?",
        ["The tenderloin", "The rib", "The sirloin", "The brisket"], 0),
      q("What does the guest choose?",
        ["The wood: post oak, pecan or bourbon wood", "The cut of bone", "The sauce only", "The plate"], 0),
      q("What is brushed on before serving?",
        ["Rendered A5 wagyu fat", "Clarified butter", "Soy glaze", "Olive oil"], 0),
      q("What comes on the side?",
        ["Garlic confit", "Béarnaise", "Fries", "Pickles"], 0),
      q("Which section of the steak list is it in?",
        ["Classics", "Wagyu", "Australian", "Sides"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Prime 131 Steak Sauce */
  const steakSauce = {
    id: "tc-2027-01-w4-sauce",
    title: "Prime 131 Steak Sauce: A House Take on a Classic",
    category: "Food",
    chapters: [
      {
        title: "The Story of Steak Sauce",
        sections: [
          sec("From Worcester to the Steakhouse",
            "Steak sauce has roots in Worcestershire sauce, which two chemists in Worcester, England, John Lea and William Perrins, bottled in 1837. It's made from fermented, tangy ingredients, including anchovy and tamarind. American steak sauce grew out of the same idea: something dark, sweet, sour and savory to go with beef.<br><br>Ours is made in house.",
            "“Steak sauce started with Worcestershire from England. Ours is a house version, made here.”", "Say it")
        ]
      },
      {
        title: "What's in Ours",
        sections: [
          sec("The Ingredients",
            "Ketchup, sherry vinegar, Worcestershire sauce, molasses, black pepper, salt, saba vinegar, ancho powder, black garlic and yuzu juice. Served at room temperature.<br><br><b>Saba vinegar:</b> grapes and red wine vinegar, sweet-sour. <b>Ancho powder:</b> dried poblano peppers, mild and fruity. <b>Black garlic:</b> garlic aged until it turns black, sweet and mellow. <b>Yuzu:</b> Japanese citrus, for a floral edge.<br><br>Our Worcestershire is made in house too: vinegar, water, molasses, sugar, salt, anchovy, celery seed, garlic and tamarind."),
          sec("Allergens",
            "Contains fish (anchovy in the Worcestershire), garlic, chili, vinegar and citrus. Always check before serving a guest with a fish allergy.",
            "Any steak on the menu.", "Pairs with"),
          sec("Say It at the Table",
            "“It's our house steak sauce, with a Japanese twist: sweet molasses and black garlic, tangy vinegars, a little ancho chili and yuzu.”")
        ]
      }
    ],
    test: [
      q("What is the root of steak sauce?",
        ["Worcestershire sauce", "Barbecue sauce", "Soy sauce", "Tartar sauce"], 0),
      q("What is black garlic?",
        ["Garlic aged until it turns black and sweet", "Burnt garlic", "A kind of onion", "A garlic powder"], 0),
      q("Which allergen is in the Worcestershire?",
        ["Fish (anchovy)", "Peanuts", "Shellfish", "Dairy"], 0),
      q("What Japanese citrus is in the sauce?",
        ["Yuzu", "Mandarin", "Lime", "Grapefruit"], 0),
      q("What is ancho powder?",
        ["Dried poblano peppers", "Dried habanero", "Smoked paprika", "Chili oil"], 0),
      q("How is it served?",
        ["At room temperature", "Hot", "Frozen", "Warmed in butter"], 0)
    ]
  };

  return [wine, rye, sazerac, oysterPairing, boneInFilet, steakSauce];
})();
