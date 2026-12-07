// Prime 131 — Training Calendar: March 2027, Week 3 lessons.
// Loaded before training-2027-03.js, which links these to the calendar.

const TC_2027_03_W3 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Joseph Phelps / Duckhorn Sauvignon Blanc */
  const wine = {
    id: "tc-2027-03-w3-wine",
    title: "Joseph Phelps & Duckhorn Sauvignon Blanc: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Joseph Phelps",
        sections: [
          sec("From Colorado Contractor to Napa Pioneer",
            "Joseph Phelps was a building contractor from Colorado. In the early 1970s he turned his construction skills to building wineries in Napa, and then his own. In 1974 the estate made Insignia, widely considered the first modern American proprietary red blend, a category that's now common across Napa.<br><br>This is a Napa Valley Cabernet Sauvignon from estate and grower vineyards, made in the same classic, structured style that built Insignia. Blackcurrant, black cherry, cedar.<br><br><b>Say it:</b> “Joseph Phelps was a Colorado contractor who came to build wineries and ended up making Napa's first modern red blend, Insignia, in 1974. This is the benchmark Napa Cabernet from the same house: blackcurrant, cherry and cedar.”",
            "18oz American Ribeye, Short Rib, Australian Tomahawk.", "Pairs with")
        ]
      },
      {
        title: "Duckhorn Sauvignon Blanc",
        sections: [
          sec("A Napa Family Name Since 1976",
            "Dan and Margaret Duckhorn founded Duckhorn in 1976, and it's still one of the defining family names in Napa. The winery has made Sauvignon Blanc continuously since 1982.<br><br>This North Coast bottling blends Sauvignon Blanc with Sémillon, and it's fermented and aged in both stainless steel and French oak. The Sémillon gives it a silky, slightly richer texture than the usual lean, all-citrus Sauvignon Blanc. Fruit comes from top sites in Napa, Sonoma and Mendocino. Pineapple, guava, lemon verbena.<br><br><b>Say it:</b> “Duckhorn has made Sauvignon Blanc since 1982. It's blended with a bit of Sémillon and a touch of oak, so it's silkier than most. Pineapple, guava and lemon verbena.”",
            "Jumbo Lump Mini Crab Cakes, Miso Cod, Scottish Salmon.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What was Joseph Phelps before wine?",
        ["A building contractor from Colorado", "A banker", "A chef", "A farmer in France"], 0),
      q("What is Insignia?",
        ["The first modern American proprietary red blend", "A Chardonnay", "A sparkling wine", "A rosé"], 0),
      q("Since when has Duckhorn made Sauvignon Blanc?",
        ["1982", "1976", "2000", "1950"], 0),
      q("What grape is blended with the Duckhorn Sauvignon Blanc for silkiness?",
        ["Sémillon", "Chardonnay", "Riesling", "Viognier"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Tequila: Blanco */
  const blanco = {
    id: "tc-2027-03-w3-blanco",
    title: "Tequila: Blanco",
    category: "Bar",
    chapters: [
      {
        title: "What Blanco Means",
        sections: [
          sec("Unaged Agave",
            "Tequila is made from Blue Weber agave. The plant's heart, the piña, is cooked, crushed, fermented and distilled. <b>Blanco</b> is unaged, or rested only briefly, so it shows the pure taste of the agave: fresh, citrusy and peppery. Differences come from how the agave is cooked, how it's crushed, and the yeast. Five on our list:")
        ]
      },
      {
        title: "Blancos on Our List",
        sections: [
          sec("Don Julio Blanco",
            "Highland Blue Weber agave from the volcanic soils around Atotonilco el Alto, cooked and double distilled, then rested only 30 days. No oak at all. The short, squat bottle was a deliberate choice by founder Don Julio González so it wouldn't block conversation across a dinner table. 40% ABV. <b>Tastes:</b> citrus, fresh agave, light pepper, grapefruit."),
          sec("Casamigos Blanco",
            "100% Blue Weber from the Jalisco highlands, aged 7 to 9 years before harvest. The piñas roast in brick ovens for 72 hours, far longer than the industry norm, then ferment slowly for 80 hours. Rested 2 months in stainless steel. Casamigos means “house of friends”: George Clooney, Rande Gerber and Mike Meldman made it for themselves in Los Cabos before friends convinced them to sell it. 40% ABV. <b>Tastes:</b> citrus, sweet agave, vanilla, grapefruit."),
          sec("Espolòn Blanco",
            "Hand-harvested Blue Weber from the Los Altos highlands, made at Casa San Nicolás. Founded by the late master distiller Cirilo Oropeza. The skeleton label honors José Guadalupe Posada, the 19th-century Mexican printmaker famous for his satirical skeleton illustrations. 40% ABV. <b>Tastes:</b> citrus, black pepper, sweet agave, herbal."),
          sec("Ocho Plata",
            "Every Ocho release carries a specific harvest year and single-estate field name, like a wine vineyard designation. Made by Carlos Camarena with stone-oven cooking, roller-mill extraction, wild-yeast fermentation and copper pot stills. 40% ABV. <b>Tastes:</b> sweet agave, chamomile, toasted almond, tropical pineapple."),
          sec("Lalo",
            "Named for founder Eduardo “Lalo” González's father, also called Lalo. Single-estate Blue Weber agave, hand-harvested at 6 to 7 years from family land in the Jalisco highlands, steam-oven cooked, fermented with Champagne yeast and twice distilled in copper pot stills. It's the brand's only expression. 40% ABV. <b>Tastes:</b> fresh agave, citrus, mineral, gentle pepper.")
        ]
      }
    ],
    test: [
      q("What agave is tequila made from?",
        ["Blue Weber", "Maguey", "Sisal", "Century plant only"], 0),
      q("What does blanco mean?",
        ["Unaged or briefly rested", "Aged one year", "Aged three years", "Flavored"], 0),
      q("How long does Casamigos roast its agave?",
        ["72 hours", "8 hours", "24 hours", "A week"], 0),
      q("What does Casamigos mean?",
        ["House of friends", "Blue sky", "Good friends", "Three amigos"], 0),
      q("Which blanco names each release for a harvest year and field?",
        ["Ocho Plata", "Espolòn", "Lalo", "Don Julio"], 0),
      q("Who is honored on the Espolòn label?",
        ["José Guadalupe Posada", "Frida Kahlo", "Diego Rivera", "Don Julio González"], 0),
      q("Why is the Don Julio bottle short?",
        ["So it doesn't block conversation at the table", "To save shelf space", "To fit a bag", "For cheaper shipping"], 0),
      q("What yeast does Lalo use?",
        ["Champagne yeast", "Wild yeast", "Bread yeast", "Beer yeast"], 0)
    ]
  };

  /* COCKTAILS · Whiskey Sour */
  const sour = {
    id: "tc-2027-03-w3-cocktail",
    title: "Whiskey Sour: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Whiskey Sour",
        sections: [
          sec("The Build",
            "2 oz bourbon<br>¾ oz fresh lemon juice<br>¾ oz simple syrup<br>½ oz egg white (optional)<br><br>With egg white, it's dry shaken without ice first, then shaken again with ice. Strained over fresh ice into a rocks glass. Brandied cherry and lemon twist."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> golden, foamy<br><b>Aroma:</b> lemon, vanilla, oak<br><b>Texture:</b> silky, frothy<br><b>Taste:</b> tart, sweet, balanced<br><b>Finish:</b> smooth, bright, oaky"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's whiskey and lemon.”<br><br><b>Painted:</b> “It's a classic: bourbon, fresh lemon and a little sugar, shaken until silky. With the egg white, it has a soft foam on top. It's balanced, tart and smooth.”",
            "A guest who wants something classic and balanced, not too boozy-forward.", "Best for"),
          sec("The Sour Family",
            "Sours are one of the oldest cocktail families, dating to the mid-1800s. They all follow the same formula: a spirit, something sour and something sweet. The Margarita, the Sidecar and the Daiquiri are all sours.")
        ]
      }
    ],
    test: [
      q("What is the base of a Whiskey Sour?",
        ["Bourbon", "Rye only", "Scotch", "Irish whiskey"], 0),
      q("What does egg white add?",
        ["A silky texture and foam", "Sweetness", "Smoke", "Bitterness"], 0),
      q("What is a dry shake?",
        ["Shaking without ice", "Shaking with a dry glass", "Not shaking", "Shaking with sugar"], 0),
      q("What is the formula for a sour?",
        ["Spirit, sour and sweet", "Spirit, bitters and water", "Spirit and soda", "Spirit and vermouth"], 0)
    ]
  };

  /* APPETIZERS · Tuna Tartare: Selling It */
  const tartare = {
    id: "tc-2027-03-w3-tartare",
    title: "Tuna Tartare: Selling It",
    category: "Food",
    chapters: [
      {
        title: "What to Say",
        sections: [
          sec("The Pitch",
            "Tartare is raw fish diced small and dressed. Ours is yellowfin tuna with chives and olive oil, set on a ring of avocado purée, with a sesame garlic soy dressing and taro chips on the side.<br><br>The surprise is the wakamomo, young peach in syrup. It adds a soft sweetness to the savory tuna.",
            "“It's diced raw tuna on avocado purée with a yuzu soy dressing and a little sweet young peach. You scoop it with crunchy taro chips.”", "Say it")
        ]
      },
      {
        title: "The Plate",
        sections: [
          sec("The Pieces",
            "Diced yellowfin tuna with olive oil, chives, salt and pepper, piped avocado purée (avocado, yuzu juice, olive oil, black pepper), julienned red radish, wakamomo, and sesame garlic soy dressing (garlic, mirin, sesame oil, soy, yuzu juice, rice vinegar). Taro chips on the side."),
          sec("Allergens",
            "Contains fish, soy, sesame, garlic, alcohol and vinegar. For a gluten allergy, substitute ponzu sauce.")
        ]
      },
      {
        title: "Pairing It",
        sections: [
          sec("Glass and Bottle",
            "By the glass: Nicolas Feuillatte Rosé Brut. By the bottle, the list pairs it with Ladoucette Pouilly-Fumé, Emmolo, Miraval, Domaine de la Chezatte Sancerre Rosé, Pol Roger Rosé, Ruffino Prosecco and Graham Beck Brut Rosé.",
            "“Something crisp or a rosé keeps the tuna fresh. The Champagne rosé is lovely with it.”", "Say it")
        ]
      }
    ],
    test: [
      q("Which tuna is in the tartare?",
        ["Yellowfin", "Bluefin", "Albacore", "Skipjack"], 0),
      q("What is wakamomo?",
        ["Young peach in syrup", "A seaweed", "A radish", "A plum sauce"], 0),
      q("What do you scoop it with?",
        ["Taro chips", "Toast", "Rice crackers", "Wonton chips"], 0),
      q("What gluten-free substitution can be made?",
        ["Ponzu sauce", "Soy sauce", "Teriyaki", "Eel sauce"], 0),
      q("Which glass pour is listed with it?",
        ["Nicolas Feuillatte Rosé Brut", "Stag's Leap", "Oberon", "Caymus"], 0),
      q("What is in the avocado purée?",
        ["Avocado, yuzu juice, olive oil, black pepper", "Avocado and mayo", "Avocado and cream", "Avocado only"], 0)
    ]
  };

  /* ENTRÉES · Spinach Gratin */
  const gratin = {
    id: "tc-2027-03-w3-gratin",
    title: "Spinach Gratin: A Classic Steakhouse Side",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Why “Gratin”",
            "Gratin is a French cooking term for a dish finished with a browned, crisp top. The word is tied to the French for scraping, because the crusty bits are the best part. Creamed spinach has been a steakhouse side for generations. Ours has the same idea: spinach, a parmesan top and garlic herb breadcrumbs for crunch.",
            "“It's our spinach gratin, with parmesan and crunchy garlic herb breadcrumbs. It's rich and savory, the classic steakhouse side.”", "Say it")
        ]
      },
      {
        title: "At the Table",
        sections: [
          sec("What to Know",
            "It's on the Sides list with parmesan and garlic herb breadcrumbs. The breadcrumbs contain gluten, and the dish has dairy. Check with the kitchen for any allergy.",
            "Any steak. It's a good match for Filet and Wagyu.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is on top of the gratin?",
        ["Parmesan and garlic herb breadcrumbs", "Cheddar and bacon", "Truffle", "Pickled shallots"], 0),
      q("What does gratin mean in cooking?",
        ["A dish finished with a browned, crisp top", "A raw salad", "A soup", "A stew"], 0),
      q("Which section of the menu is it?",
        ["Sides", "Starters", "Desserts", "Raw Bar"], 0),
      q("Which allergen is in the breadcrumbs?",
        ["Gluten", "Shellfish", "Nuts", "Soy"], 0),
      q("What vegetable is the base?",
        ["Spinach", "Broccolini", "Asparagus", "Mushrooms"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Basque Cheesecake: Pairing It */
  const basque = {
    id: "tc-2027-03-w3-basque",
    title: "Basque Cheesecake: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "The Dessert",
        sections: [
          sec("Dessert, Plated",
            "Basque cheesecake comes from the Basque Country in Spain, and it's known for a deeply browned top and a creamy center. Ours is plated with strawberry coulis, raspberry croustillant (a crunchy layer), olive oil snow, fresh blueberries, raspberries and blackberries, chocolate curls and a touch of gold powder.<br><br>Contains dairy and eggs."),
          sec("The Rule of Dessert Wine",
            "A dessert wine should be at least as sweet as the dessert. If the wine is less sweet, it tastes thin and sour next to the food. The berries and coulis also add acidity, so a sweet wine with its own bright acidity works well.")
        ]
      },
      {
        title: "Our Dessert Wines",
        sections: [
          sec("Kracher “Beerenauslese Cuvée”",
            "Chardonnay and Welschriesling from Burgenland, Austria. Fog from Lake Neusiedl encourages noble rot, the same thing that makes Sauternes. Dried apricot, honey, orange peel. Rich, with enough acidity to handle the berries. Our list suggests it with the citrus dessert, and it's gorgeous on its own."),
          sec("Sandeman 20-Year-Old Tawny Port",
            "A blend of Tawny Ports aged between 15 and 40 years, balanced to taste like a consistent 20-year-old. Sandeman was founded in 1790 in Vila Nova de Gaia. Dried fig, toasted almond, caramel, toffee. Silky and rich, the classic way to close a meal. Nutty and caramel notes suit the creamy cheesecake."),
          sec("Warre's “Warrior Reserve” Port",
            "From Warre's, generally considered the oldest Port house still operating, with trade back to the 1670s. A Reserve Ruby style: blackberry, plum, dark chocolate. Bigger and more fruit-forward than the Tawny, so it suits the berries and chocolate curls."),
          sec("Say It at the Table",
            "“If you want a glass with the cheesecake, I'd try the Kracher for something bright with apricot, or the Tawny Port for something nutty. The Warre's is the one for the berries and chocolate.”")
        ]
      }
    ],
    test: [
      q("Where does Basque cheesecake come from?",
        ["The Basque Country", "Italy", "New York", "Greece"], 0),
      q("What is olive oil snow?",
        ["A frozen, powdery olive oil garnish on the plate", "A syrup", "A cheese", "Whipped cream"], 0),
      q("What is the rule for pairing dessert wine?",
        ["The wine should be at least as sweet as the dessert", "The wine should be dry", "The wine should be red", "The wine should be sparkling"], 0),
      q("What makes Kracher sweet?",
        ["Noble rot", "Added sugar", "Frozen grapes", "Honey"], 0),
      q("How old are the Ports in Sandeman 20?",
        ["Between 15 and 40 years", "Exactly 20 years", "5 years", "50 years"], 0),
      q("Which Port is bigger and fruit-forward?",
        ["Warre's Warrior Reserve", "Sandeman 20 Tawny", "Kracher", "They're the same"], 0)
    ]
  };

  return [wine, blanco, sour, tartare, gratin, basque];
})();
