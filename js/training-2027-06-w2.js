// Prime 131 — Training Calendar: June 2027, Week 2 lessons.
// Loaded before training-2027-06.js, which links these to the calendar.

const TC_2027_06_W2 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Ridge Geyserville / Summer Dreams */
  const wine = {
    id: "tc-2027-06-w2-wine",
    title: "Ridge “Geyserville” & Summer Dreams: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Ridge “Geyserville”",
        sections: [
          sec("A Field Blend Since 1966",
            "Ridge Vineyards has made Geyserville every vintage since 1966, one of the longest unbroken records in California wine. It comes from the historic Trentadue family ranch in Alexander Valley, where the oldest vines, the “Old Patch,” are more than 130 years old. Eric Baugher is the winemaker.<br><br>It's a traditional field blend: 68% Zinfandel, 20% Carignane, 10% Petite Sirah and 2% Alicante Bouschet, grown mixed together and fermented together, the way 19th-century California growers planted. Ridge is also the estate whose Monte Bello Cabernet placed fifth in the 1976 Judgment of Paris. Blackberry, ripe plum, cedar.<br><br><b>Say it:</b> “It's a California field blend made every year since 1966, from vines over 130 years old: blackberry, ripe plum and cedar.”",
            "18oz American Ribeye, Grilled Bone-in Short Rib, Australian Tomahawk.", "Pairs with")
        ]
      },
      {
        title: "Summer Dreams “Walking on Venice Beach”",
        sections: [
          sec("The Cabernet Guy's White Wine",
            "Summer Dreams is a side project of Jayson Woodbridge, the winemaker behind the cult Napa Cabernet brands Hundred Acre and Fortunate Son, both also on our list. Ashley Holland and Woodbridge make this one together.<br><br>It's Sauvignon Blanc with some Sauvignon Musqué, from one of the oldest Sauvignon Blanc vineyards in California, planted in 1980 on the Sonoma Coast. It's aged in a mix of stainless steel, new French oak barriques and acacia wood, which gives it far more richness and texture than most Sauvignon Blanc. White peach, candied ginger, white flowers.<br><br><b>Say it:</b> “It's from the winemaker behind Hundred Acre, but it's a white: old-vine Sonoma Coast Sauvignon Blanc aged in French oak and acacia wood. It's rich, with white peach and candied ginger.”",
            "Whole Roasted Lobster, Miso Marinated Cod, Scottish Salmon.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How long has Ridge made Geyserville?",
        ["Every vintage since 1966", "Since 2000", "Only in great years", "Since 1900"], 0),
      q("What is the main grape in Geyserville?",
        ["Zinfandel", "Cabernet Sauvignon", "Syrah", "Merlot"], 0),
      q("Who is behind Summer Dreams?",
        ["Jayson Woodbridge", "Robert Mondavi", "Paul Draper", "Heidi Barrett"], 0),
      q("What makes Summer Dreams richer than most Sauvignon Blanc?",
        ["Aging in French oak and acacia wood", "Added sugar", "Blending with Chardonnay", "Aging in plastic"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Garrison Brothers */
  const garrison = {
    id: "tc-2027-06-w2-garrison",
    title: "Garrison Brothers: Texas Bourbon, Corn to Cork",
    category: "Bar",
    chapters: [
      {
        title: "The Maker",
        sections: [
          sec("From Software to Bourbon",
            "Dan Garrison worked in software marketing until Enron's collapse pushed him to change careers. Trips along Kentucky's Bourbon Trail, and mentorship from distillers including the late Elmer T. Lee, led him to open Garrison Brothers in Hye, in the Texas Hill Country, in 2006 with Nancy Garrison. It was the first legal bourbon distillery in Texas since Prohibition. Master Distiller Donnis Todd's team makes the HoneyDew.")
        ]
      },
      {
        title: "How It's Made",
        sections: [
          sec("Corn to Cork",
            "Garrison Brothers is grown, distilled and bottled entirely in Hye. Nothing is sourced from elsewhere. The mash is a wheated bourbon recipe: #1 food-grade corn, soft red winter wheat and two-row malted barley, commonly cited around 74% corn, 15% wheat, 11% barley."),
          sec("Sweet Mash vs. Sour Mash",
            "Most bourbon distilleries use sour mash: some of the previous batch is carried over into the next to control pH more cheaply. Garrison uses a fresh <b>sweet mash</b> for every batch, at real extra cost."),
          sec("Texas Barrels",
            "Barrels age in steel barns with no climate control. The heat swings between day and night push the whiskey in and out of the wood much faster than in a Kentucky rickhouse, so a three-year-minimum bourbon drinks older than its age.")
        ]
      },
      {
        title: "The Two Bottles",
        sections: [
          sec("Small Batch and HoneyDew",
            "<b>Small Batch:</b> 47% ABV, a minimum of three years per barrel in the blend. <b>Tastes:</b> golden apple, honey, baking spice, saddle leather.<br><b>HoneyDew:</b> the same bourbon, aged at least four years, steeped about seven months with oak cubes from spent barrels that were soaked in Burleson's Texas wildflower honey. 40% ABV, so it's gentler and an easier start for guests who find bourbon too hot. It won 99 points and Best Small Batch at the 2020 Sunset International Spirits Competition. <b>Tastes:</b> wildflower honey, elderberry, peach, toasted oak.")
        ]
      }
    ],
    test: [
      q("Where is Garrison Brothers?",
        ["Hye, Texas", "Austin, Texas", "Louisville, Kentucky", "Nashville, Tennessee"], 0),
      q("What does “corn to cork” mean here?",
        ["Grown, distilled and bottled entirely in Hye", "Corn is imported", "Only the bottling is in Texas", "It's aged in cork barrels"], 0),
      q("Which grain replaces rye in Garrison's mash bill?",
        ["Soft red winter wheat", "Oats", "Rice", "Sorghum"], 0),
      q("What does Garrison use instead of sour mash?",
        ["A fresh sweet mash for every batch", "Rye carryover", "Yeast only", "Cooked mash"], 0),
      q("Why does Texas bourbon age faster?",
        ["Heat swings push the whiskey in and out of the wood", "The barrels are smaller", "It's aged underground", "It's distilled twice"], 0),
      q("How is HoneyDew flavored?",
        ["Oak cubes soaked in Texas wildflower honey, steeped in the bourbon", "Honey-flavored syrup", "A honey barrel", "Honeydew melon"], 0),
      q("What is the ABV of HoneyDew?",
        ["40%", "47%", "60%", "35%"], 0),
      q("Who mentored Dan Garrison?",
        ["Distillers including the late Elmer T. Lee", "Jack Daniel", "Jim Beam", "Colin Scott"], 0)
    ]
  };

  /* COCKTAILS · Closing Argument */
  const closing = {
    id: "tc-2027-06-w2-cocktail",
    title: "Closing Argument: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Closing Argument",
        sections: [
          sec("The Build",
            "¾ oz mezcal<br>¾ oz Green Chartreuse<br>¾ oz maraschino liqueur<br>¾ oz fresh lime juice<br><br>Shaken with ice and strained into a chilled coupe. Garnished with a lime twist or a maraschino cherry."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> coupe, garnished<br><b>Aroma:</b> smoke, herbs, lime<br><b>Texture:</b> sharp, silky<br><b>Taste:</b> smoky, herbal, cherry, tart<br><b>Finish:</b> long, herbal, smoky"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a mezcal cocktail with lime.”<br><br><b>Painted:</b> “It's smoky mezcal with herbal Chartreuse, cherry liqueur and lime, equal parts. It's tart, smoky and herbal.”",
            "A guest who likes the Last Word but wants something smokier and more agave-forward.", "Best for"),
          sec("The Story",
            "A mezcal riff on the Last Word, swapping smoke in for gin's botanicals while keeping the same equal-parts herbal and citrus structure.")
        ]
      }
    ],
    test: [
      q("What is the base spirit?",
        ["Mezcal", "Gin", "Bourbon", "Vodka"], 0),
      q("Which herbal liqueur is in it?",
        ["Green Chartreuse", "Aperol", "Campari", "Fernet-Branca"], 0),
      q("Which classic is it a riff on?",
        ["The Last Word", "The Negroni", "The Paper Plane", "The Daiquiri"], 0),
      q("Which guest would you suggest it to?",
        ["Someone who likes the Last Word but wants smokier", "Someone who wants something sweet and creamy", "Someone who wants a light beer", "Someone who wants a bourbon neat"], 0)
    ]
  };

  /* APPETIZERS · Yellowtail Carpaccio: Guest Questions */
  const carpaccio = {
    id: "tc-2027-06-w2-carpaccio",
    title: "Yellowtail Carpaccio: Guest Questions",
    category: "Food",
    chapters: [
      {
        title: "What Is It?",
        sections: [
          sec("The Dish",
            "A cold plate of 5 slices of hamachi (yellowtail) from the Raw Bar, with orange segments, sliced shishito peppers, wakamomo ponzu, ichimi togarashi, cracker arare and micro cilantro. The fish is served raw.",
            "“It's thin-sliced raw yellowtail with orange and shishito peppers, dressed with a citrus ponzu and a little chili.”", "Say it")
        ]
      },
      {
        title: "Questions You'll Get",
        sections: [
          sec("“What's wakamomo ponzu?”",
            "Our house ponzu with orange juice, togarashi, sesame oil, champagne vinegar and baby Japanese peach."),
          sec("“Is it spicy?”",
            "The dish has ichimi togarashi (chili) and sliced shishito peppers. The chili can be left off."),
          sec("“What's arare?”",
            "Cracker arare, a crunchy topping."),
          sec("Allergens",
            "Contains fish, sesame, soy, citrus, vinegar and alcohol, plus chili (removable)."),
          sec("What Wine?",
            "By the glass: Nicolas Feuillatte Rosé Brut or Emmolo Sauvignon Blanc.")
        ]
      }
    ],
    test: [
      q("What fish is in the Yellowtail Carpaccio?",
        ["Hamachi", "Salmon", "Tuna", "Snapper"], 0),
      q("How many slices come on the plate?",
        ["5", "3", "8", "12"], 0),
      q("What can be removed for a guest who doesn't want spice?",
        ["The chili", "The orange", "The ponzu", "The fish"], 0),
      q("What does the wakamomo ponzu include?",
        ["Orange juice and baby Japanese peach", "Cream and truffle", "Mango and lime", "Soy and ginger only"], 0),
      q("Which allergen is in the dish?",
        ["Sesame", "Peanuts", "Dairy", "Tree nuts"], 0),
      q("Which glass pour is listed with it?",
        ["Nicolas Feuillatte Rosé Brut", "Caymus", "Stag's Leap", "Flowers"], 0)
    ]
  };

  /* ENTRÉES · Salt-Grilled Branzino: Selling It */
  const branzino = {
    id: "tc-2027-06-w2-branzino",
    title: "Salt-Grilled Branzino: Selling It",
    category: "Food",
    chapters: [
      {
        title: "The Dish",
        sections: [
          sec("Simple, On Purpose",
            "A whole Mediterranean sea bass, fully deboned, seasoned with salt and pepper and grilled until the skin is crispy and the flesh is moist. It's finished with grilled lemon and a fresh herb salad of chives, parsley, basil, black radish and red radish, dressed in lemon agrumato olive oil.",
            "“It's a whole sea bass, boneless, grilled until the skin is crisp, with grilled lemon and a fresh herb salad.”", "Say it")
        ]
      },
      {
        title: "Selling It",
        sections: [
          sec("Who to Offer It To",
            "A guest who wants fish, but not raw. The bones are already out, so there's nothing to work around."),
          sec("What Wine Works",
            "By the glass: Santa Margherita, Stag's Leap or Benton-Lane. By the bottle, Château Fuissé “Tête de Cuvée” Pouilly-Fuissé is listed with it."),
          sec("Allergens",
            "Contains fish and citrus. The citrus can be removed.")
        ]
      }
    ],
    test: [
      q("How is the branzino prepared?",
        ["Whole, deboned and grilled with the skin crisp", "Fried in batter", "Poached", "Cured raw"], 0),
      q("What's in the herb salad?",
        ["Chives, parsley, basil and radishes", "Arugula and fennel", "Cilantro and mint", "Spinach"], 0),
      q("What is branzino?",
        ["Mediterranean sea bass", "Red snapper", "Halibut", "Trout"], 0),
      q("Which allergen can be removed?",
        ["Citrus", "Fish", "Both", "Neither"], 0),
      q("Which glass pours are paired?",
        ["Santa Margherita, Stag's Leap, Benton-Lane", "Caymus and Flowers", "Emmolo and Telmont", "Markham and Austin Hope"], 0),
      q("Which guest is the best fit?",
        ["Someone who wants a light, cooked fish with no bones", "Someone who wants raw fish", "Someone who wants a big steak", "Someone who wants a vegetarian entrée"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Truffle Butter: Selling It */
  const butter = {
    id: "tc-2027-06-w2-butter",
    title: "Truffle Butter: Selling It",
    category: "Food",
    chapters: [
      {
        title: "Our Three Steak Sauces",
        sections: [
          sec("Choosing One",
            "Our sauces are listed as three: <b>Prime 131 Steak Sauce</b>, <b>Chimichurri</b> and <b>Truffle Butter</b>.<br><br><b>Prime 131 Steak Sauce:</b> house made, with ketchup, sherry vinegar, Worcestershire, molasses, ancho powder, black garlic and yuzu juice. Served at room temperature.<br><b>Chimichurri:</b> parsley, cilantro, capers, red wine vinegar and toasted chili flakes. A condiment for steaks and chicken.<br><b>Truffle Butter:</b> whipped butter with fresh black truffle and a little white truffle oil."),
          sec("Offering It",
            "Offer truffle butter to the guest who likes rich flavors: “Would you like to finish the steak with our house truffle butter? It's made with fresh black truffle, and it melts into a sauce.” Offer chimichurri to the guest who likes an herb sauce, and the steak sauce to the guest who likes a classic.",
            "“It's made in house with fresh black truffle and rolled, then melts over the steak.”", "Say it"),
          sec("Allergens",
            "Truffle Butter contains dairy. The steak sauce contains vinegar, chili, garlic, citrus and fish (anchovy, from the Worcestershire). Chimichurri contains vinegar and chili.")
        ]
      }
    ],
    test: [
      q("Which sauce contains fresh black truffle?",
        ["Truffle Butter", "Chimichurri", "Prime 131 Steak Sauce", "None"], 0),
      q("Which sauce contains capers?",
        ["Chimichurri", "Truffle Butter", "Steak Sauce", "All three"], 0),
      q("Why does the steak sauce contain fish?",
        ["Worcestershire sauce contains anchovy", "It has fish sauce added", "It's made with bonito", "It doesn't"], 0),
      q("Which allergen does Truffle Butter contain?",
        ["Dairy", "Fish", "Gluten", "Sesame"], 0),
      q("How is truffle butter kept before service?",
        ["Rolled and kept cold", "Frozen solid", "At room temperature", "Warm"], 0),
      q("Which sauce is made with parsley, cilantro and capers?",
        ["Chimichurri", "Truffle Butter", "Steak Sauce", "None"], 0)
    ]
  };

  return [wine, garrison, closing, carpaccio, branzino, butter];
})();
