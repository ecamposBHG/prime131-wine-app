// Prime 131 — Service Enhancement (data).
//
// One skill per week, taught as a short audio lesson plus a slide deck:
//   Learning > Service Enhancement > a week's lesson
//
// Weeks unlock by the device's calendar date and stay unlocked afterward,
// the same rule as the Training Calendar. There are no tests and no progress
// tracking here. A week with `lesson: null` is on the calendar but its
// content hasn't been added yet, so it shows "Coming soon" once it opens.
//
// To add a week's lesson:
//   1. Put the audio in audio/ (mono AAC .m4a at 64 kbps keeps it small).
//   2. Export the deck as slide-01.jpg, slide-02.jpg... (1600px wide) into
//      images/service-enhancement/<monthId>-w<N>/.
//   3. Fill in that week's `lesson` below, with one `alt` line per slide.
// To add a month: push another object onto SERVICE_ENHANCEMENT the same way.
// The render code is in app.js, under "Service Enhancement".

const SERVICE_ENHANCEMENT = [
  {
    id: "2026-11",
    title: "November 2026",
    weeks: [
      {
        n: 1,
        unlocksOn: "2026-11-01",
        lesson: {
          title: "The Storytelling Server",
          audio: {
            src: "audio/2026-11-w1-menu-storytelling.m4a",
            seconds: 296
          },
          slides: {
            dir: "images/service-enhancement/2026-11-w1/",
            alt: [
              "Title slide: The Art of the Upsell, Storytelling in Service. A playbook for the modern conversational guide. A bartender pours a drink into a coupe glass.",
              "Business, like life, is all about how you make people feel. The era of the passive order taker is over. This playbook moves servers from reciting menus to authentic storytelling that drives revenue, lifts the guest experience and increases tips without feeling pushy.",
              "The Order Taker versus the Selling Server, compared on mindset, language and outcome. The order taker waits for requests and asks closed yes or no questions. The selling server guides the guest, uses sensory hooks and open invitations, and shapes preferences toward higher-margin items.",
              "The Neurobiology of a Story. Reciting plain facts activates one brain zone, language processing. Hearing a story engages up to seven brain regions, including image processing and emotion, so the experience stays in memory longer.",
              "Overcoming Sales Resistance, from friction to hospitality. Traditional upselling feels contrived. Storytelling frames recommendations as helpful guidance. Behind-the-scenes details give guests a story to share, turning diners into advocates.",
              "The Three Pillars of a Menu Story: Origin and Access (the where), Development and Craft (the how), and Menu Position and Heritage (the why). Pull one detail from these pillars for every signature dish or beverage.",
              "Pillar 1, Origin and Access. Move beyond labels like local or homemade. Name specific locations, single-source farms and limited availability. Example: replace we use local beef with the specific farm and marbling specification. Photo of a marbled beef cut on a wooden board.",
              "Pillar 2, Development and Craft. Describe how a dish was conceived or the technical labor behind it. Inspiration is the chef's journey or memory. Technique is methods like wood-fire grilling or slow smoking. Time is the hours spent braising, resting or fermenting.",
              "Pillar 3, Heritage and Brand. Express how an item relates to the restaurant's identity through culinary roots, exclusivity and a signature twist. The goal is to show the guest this experience cannot easily be replicated at home.",
              "Programming the Premium Mindset, the first contact. Beverage anchoring: lead with the highest-margin items, signature mocktails and premium cocktails first. The hook, line and sinker: use vivid sensory hooks that paint a picture before steering choices.",
              "Selling With the Senses. Standard menu text compared with a sensory translation, such as the velvety mouthfeel of butter-poached lobster finished with the bright pop of hand-torn basil. Engaging the senses builds anticipation.",
              "The Guided Tour and Grouping Technique. Eliminate yes or no traps by asking what is catching their eye for the table to start. The museum exhibit: walk guests through the menu, noting highlights and backstories. Grouping: bundle complementary items as a curated pair.",
              "Proactive Service as a Sales Tool. Visual cue: a glass at one quarter full is the cue to offer round two, 5 to 7 minutes before mains arrive. The 2-minute rule: check in two minutes after food is delivered and ask what else you can bring.",
              "The Dessert Seed and the Personalized Goodbye. At the plate clear, plant a by-the-way seed about dessert and walk away. At the check drop, turn the goodbye into an invitation to return, using guest notes.",
              "The Ultimate Impact of Storytelling, a 40 percent increase in tips. The guest wins a memorable, personalized experience, the restaurant wins loyalty and bigger checks, and the server wins higher earnings. Stop taking orders. Curate the experience."
            ]
          }
        }
      },
      {
        n: 2,
        unlocksOn: "2026-11-08",
        lesson: {
          title: "Sensory Dish Language",
          audio: {
            src: "audio/2026-11-w2-sensory-dish-language.m4a",
            seconds: 304
          },
          slides: {
            dir: "images/service-enhancement/2026-11-w2/",
            alt: [
              "Title slide: Sensory Dish Language, The 10-Second Masterclass. Moving beyond yes and it's amazing. Servers influence food choice. A well-crafted description helps guests picture a dish, choose with confidence, and sets accurate expectations to prevent disappointment. Treat your descriptions as hospitality.",
              "The Four Stages of Guest Connection. One, Discover: draw on your past wins, what you said when a guest loved a dish, to build the team word bank. Two, Dream: picture the ideal ten seconds that makes the guest say I'll have that. Three, Design: build descriptions rooted in truth, avoid empty hype, and let the guest feel what the dish is like in their mouth. Four, Deliver: commit to specific phrases, execute them during service, and measure the guest's response.",
              "The 10-second formula: Texture plus Preparation plus One Vivid Detail equals the 10-Second Description. Texture is mouthfeel and sets physical expectations, such as buttery-tender, crisp, silky, flaky. Preparation is the method that ties how it is cooked to the physical effect, such as seared hard over charcoal for a deep crust. Vivid Detail is the anchor, the single sensory image the guest will remember, such as miso butter melting over the top.",
              "Responding to the guest who asks what the ribeye is like. The flat answer, yes it comes with a sauce, gives the guest nothing. Reading the menu, grilled ribeye with miso butter, is redundant because the guest could have read it. The sensory approach: it's seared hard over charcoal, so the outside gets a deep crust and the inside stays buttery-tender. The miso butter melts over the top, so every bite is rich, savory, and a little sweet. Rich, accurate, and highly actionable.",
              "Guardrails and pitfalls. Do: start with the absolute truth of the dish, keep it to one or two sentences, check allergen information with the kitchen and never guess, and use your own natural words and favorite dishes. Do not: pile on adjectives, use empty hype like world's best or generic praise like amazing, sound overly rehearsed or robotic, or over-promise beyond what the kitchen delivers.",
              "The Pre-Shift Commitment. Choose one dish this week and build your precise phrase using the 10-second formula. Quick assessment checklist: does it have a specific texture word, does it include a preparation detail tied to an effect, is there one vivid memorable image, and does it completely avoid reading the menu, empty hype and a bare yes or no. Measure the guest's response and revisit at the next pre-shift."
            ]
          }
        }
      },
      {
        n: 3,
        unlocksOn: "2026-11-15",
        lesson: {
          title: "Perceived Value",
          audio: {
            src: "audio/2026-11-w3-perceived-value.m4a",
            seconds: 344
          },
          slides: {
            dir: "images/service-enhancement/2026-11-w3/",
            alt: [
              "Title slide: Perceived Value. Putting it all together. Week 3 FOH Training. Prime 131, curated by Eli Campos.",
              "Value is a feeling, not a number. Value equals food plus experience plus feeling, divided by price. Food, experience and feeling are the server's domain, what we control. Price is the fixed anchor, what we don't. Two guests can pay the exact same amount for the same dish; one says worth every penny, the other says overpriced. The difference is what they knew, noticed and felt along the way. Guest reviews reveal the gap: they often miss the value we already provide. We cannot change the price, but we have total control over illuminating the effort, sourcing and care behind it.",
              "How guests calculate value in real time. An iceberg: the visible experience is what arrives at the table, and the invisible effort sits below the waterline. Guests only judge what they can see; if nobody tells them, it doesn't count. The example: there are only about 17,000 heads of this type of cattle at any given time, the rarest type of steak in the world. Four forces shape the calculation. Expectations: a $38 entrée demands higher engagement than a $16 one; meet the bar and the price is fair, fall short and it's a rip-off. Emotion over math: feeling cared for and celebrated outweighs objective math. Anchoring: mid-tier prices feel reasonable next to premium items, and good presentation elevates the anchor. The halo effect: friendly service, timing, ambiance and a smooth check color the memory of the food.",
              "The Architecture of Perceived Value, four pillars. Pillar 1, Narrative (Story): inform. Share one short, true fact about sourcing or prep; meaning is worth paying for. Example: the steak comes from a family farm in Snake River Valley. Pillar 2, Sensory (Description): evoke. Describe texture and one vivid detail, never just read the menu. Example: cooked over woodfire with a little garlic butter. Pillar 3, Curation (Suggestions): guide. Offer specific good, better, best pairings and avoid generic questions like want an app. Example: the crab cakes are the first thing people tell us about. Pillar 4, Adaptation (Service): read the room. Toast the celebration, be invisible for the business meeting, protect the budget for the cost-conscious. If they don't want the story, skip it.",
              "Engineering the perfect interaction. A sample answer with three parts highlighted: It's one of our best sellers. It's a cross between A5 Wagyu and American Angus, which gives it more marbling and a buttery texture. It's cooked over wood fire, so you get a crisp, charred crust and a juicy center. A lot of people pair it with the Caymus Napa cab we have by the glass. Would you like to try it that way? Marker 1, Story and Trust: establishes the hidden effort and justifies the premium. Marker 2, Sensory Detail: evokes the physical taste and texture before the plate arrives. Marker 3, Curation: elevates the single item into a complete, considered experience. High impact, zero friction, under 30 seconds, feels like hosting, not selling.",
              "Practice and Execution. One, Build Your Repertoire: select your top 3 signature items and write out exactly one 1-sentence story and one sensory detail for each. Two, Pre-Shift Roleplay: pair up and practice answering what do you recommend, focusing strictly on natural delivery, never a robotic script. Three, Daily Star Feature: highlight one menu item per shift; every server ensures guests know its story; measure success by rising add-on rates and guest mentions. Guests buy understanding, care, and a good memory. When we share what makes our food special, the price feels like a fair trade."
            ]
          }
        }
      },
      {
        n: 4,
        unlocksOn: "2026-11-22",
        lesson: {
          title: "Setting the Pace",
          audio: {
            src: "audio/2026-11-w4-dead-time.m4a",
            seconds: 318
          },
          slides: {
            dir: "images/service-enhancement/2026-11-w4/",
            alt: [
              "Title slide: Setting the Pace, Holiday service training for front of house. Pace is the rhythm of the guest's meal: each stage flows into the next with no waiting in between, and the guest never feels rushed. Our job is to remove dead time, not to rush guests. Control the experience. Make every minute count.",
              "The mindset: think one step ahead. Step 1, right now: what does this table need immediately? Step 2, next 5 minutes: what will they need shortly? Step 3, prevention: what can I do now to prevent a delay later? Guests should never feel they are waiting on you, and never feel you are waiting for them to leave.",
              "The pacing map across six stages of the meal, each with a trap and a move. Greeting: the trap is telling them to take their time; the move is to start drinks. Deciding: the trap is waiting for an undecided guest; the move is to help them narrow it down. Ordering: the trap is holding the order; the move is to enter it in the POS immediately. Between courses: the trap is dirty plates sitting; the move is to clear and reset as soon as possible. After entrées: the trap is dropping dessert menus and walking away; the move is to help them pick one right then and there. Check: the trap is waiting for a flag; the move is to tell them, as dessert and coffee wind down, that the check will be ready if they need nothing else. The trap is waiting. The move is the next thing the table needs, done before they ask.",
              "Own the first five minutes: guide the order. Guests aren't ready: start drinks, saying I'll get drinks started for everyone and be right back to take your order. One guest is ready, others aren't: take the ready order now and ask what's catching your eye. Torn between two dishes: guide them, richer is the ribeye, leaner is the filet. Slow to decide: buy time with an appetizer, such as getting the oysters started for the table. Ready to order: don't stop for anything else first; take the order, confirm temps and enter it in the POS immediately. Golden rule: slow ordering is almost always a lack of guidance. Never tell a guest to take your time. You set the pace.",
              "Efficient is not rushed: read the room, then say it right. Ready to move the table forward when menus are closed, they are looking around for you, drinks are empty or plates finished, or they ask about the next course. Wants more time when they are deep in conversation, still enjoying food or a bottle, celebrating a special occasion, or relaxed and not looking around. Instead of take your time, say I'll get drinks started and be right back. Instead of let me know when you're ready, say I'll check back in a moment to help you finalize. Instead of are you ready yet, say can I help narrow it down. Instead of are you finished, say may I clear these for you. Instead of here's your check, say whenever you're ready, I've got everything taken care of.",
              "Non-negotiables: five rules for the floor. One, never leave a table without a next step. Two, never hold an order in your head; enter it in the POS immediately. Three, never cross your section empty-handed; carry plates, glasses or a request. Four, never wait to be asked; refill, clear and offer the check before the guest has to flag you. Five, never confuse busy with productive; every trip should move a table forward. Pre-flight check at every table: drinks on the way, orders in, table clear of empties, and guests know what's next. Set the tempo. Control the experience. Make every minute count."
            ]
          }
        }
      }
    ]
  },
  {
    id: "2026-12",
    title: "December 2026",
    // Week dates match the December Training Calendar (five weeks).
    weeks: [
      {
        n: 1,
        unlocksOn: "2026-11-29",
        lesson: {
          title: "Responsible Service",
          audio: {
            src: "audio/2026-12-w1-responsible-drink-service.m4a",
            seconds: 336
          },
          slides: {
            dir: "images/service-enhancement/2026-12-w1/",
            alt: [
              "Title slide: Responsible Service, The December Playbook. Protecting the guest, the permit, and your livelihood. FOH training module, Vol. 12, required reading.",
              "The environmental threat and the action and consequence. December threats: office parties with open tabs and fast drinking, pre-gaming and arriving already intoxicated, rounds and shots, college break with under-21s and fake IDs, and slammed sections. Busy is not an excuse; the law judges each drink at the exact moment it is served. Consequences: sale to a minor (section 106.03) is a Class A misdemeanor, up to a $4,000 fine and one year in jail. Furnishing to a minor (106.06) is a Class A misdemeanor even if a parent passes the drink. Sale to an intoxicated person (101.63) is a misdemeanor plus restaurant permit risk. The Dram Shop Act (2.02) means civil liability for injuries and damages. Safe harbor status protects the restaurant's permit from TABC action, but it does not protect you; you can still be arrested.",
              "Card everyone who looks under 30. They looked 30 is not a legal defense. Four steps. One, Feel: take it out of the wallet and check for raised edges, peeling or wrong thickness. Two, Look: match photo, height and eyes to the guest and verify security features. Three, Ask: ask a casual, verifiable question such as zip code, middle name or star sign. Four, Give back or get help: return it and thank them, or keep it and get a manager without accusing. Watch out for vertical Texas IDs, which mean issued under 21, so scrutinize the date of birth; out-of-state college IDs, especially if the guest seems nervous; the table order, where one adult orders for a mixed-age group; and left it in the car, where the answer is no ID, no alcohol, and offer a mocktail instead.",
              "Green, Yellow, Red. Green is normal service: relaxed, talkative, normal speech and movement. Serve normally, keep counting drinks, and offer water with every round. Yellow is the warning zone: louder, overly friendly, swearing, ordering doubles or shots, slower reactions; risk multipliers are an empty stomach, small size and fast pace. Slow the pace, notify the manager or bartender using Toast notes or quiet codes, suggest food and water, and do not take the next round blindly. Red is the danger zone: slurred speech, stumbling, spilling, glassy eyes, sloppy or aggressive behavior, losing track of conversation. No more alcohol, and alert the manager immediately to start the cut-off protocol.",
              "Slowing them down hospitably: pacing is hospitality, not policing. Six moves. Lead with food: suggest bread or appetizers to slow absorption. Water every round: drop fresh water unprompted and refill often. Delay the visit: clear plates or check food before asking about drinks. Lower-ABV options: suggest wine, beer or mocktails over liquor. Skip the upsell: no doubles, large bottles or shot rounds. Bring the host in: quietly alert the person paying to help pace the group. Sample lines: While you think about that next drink, can I bring something out for the table to share? And: Let me grab you some water first. I'll check back on that cocktail in a few minutes.",
              "The cut-off protocol. The manager makes the final call, any team member stops service immediately, and you never pour one more. One, Hard stop: don't ring or serve, and alert the bar. Two, Manager huddle: detail the table, the guest and the exact observed behaviors. Three, The conversation: the manager speaks privately and calmly, with no blaming, and brings a witness. Four, Save face: offer water, coffee or food on the house. Five, Safe transit: call an Uber, Lyft or taxi; if they insist on driving, call the police; safety over feelings. Six, Document: log the time, descriptions, behaviors, transit method and witnesses.",
              "High-risk scenarios and the required response playbook. The office party: the host orders shots for yellow guests; bring the host in quietly, hold shots for yellows and offer food. Home for break, a 19-year-old: parents try to toast their son; refuse kindly, offer a mocktail and monitor for table-passing under section 106.06. Forgot ID: it's in the car, come on, it's Christmas; be friendly but firm, no ID, no alcohol, no exceptions. The pre-gamer: arrives loud and glassy-eyed and orders a double; recognize arrival at yellow or red, bring water, hold the order and get a manager. The entitled regular: pushes back on the cut-off or flexes spend; stay calm, use we language, offer coffee and ignore relationship pressure.",
              "The December checklist. Verify my TABC certification is current; it expires every two years. ID anyone who looks under 30 using the four-step FLAG check. Continually rate tables green, yellow or red and communicate status to the team via Toast notes or quiet codes. Prioritize safety over guest feelings. Every guest leaves happy. Every guest gets home safe."
            ]
          }
        }
      },
      {
        n: 2,
        unlocksOn: "2026-12-06",
        lesson: {
          title: "Ownership of the Room",
          audio: {
            src: "audio/2026-12-w2-ownership-of-the-room.m4a",
            seconds: 248
          },
          slides: {
            dir: "images/service-enhancement/2026-12-w2/",
            alt: [
              "Title slide: Own the Room. A masterclass in seamless hospitality. Three black circles under a flowing gold line.",
              "The org chart versus the experience. On the org chart, tables are divided into dashed sections that dictate internal workflow; they are invisible boundaries, meaningless to the diner. In the experience, there are no sections. Guests do not see sections. They have never seen a section. Guests notice exactly one thing: whether their glass is empty, or whether someone is paying attention to them.",
              "That's not my job. If you have heard this on a floor, you have heard the problem out loud. The moment someone says this, the guest is already waiting. An empty glass at a table that is not yours is still an empty glass. A guest does not care whose section it is in. They care that nobody came.",
              "The Three Moves. Fill it: passing a table that is not yours with an empty glass? Fill it. Do not hunt for their server or walk past hoping someone else notices. Clear it: finished plates sitting idle while a server takes an order across the room? Clear them, and prep for the next course without making the guest wait. Step in: a guest catches your eye while their server is busy? Acknowledge, act on it, and hand it off cleanly. Never leave a guest standing in the gap between two sections.",
              "The Paradox of Ownership. See it: the need, anywhere in the room. Own it: yours the second you notice it. Do it: right then, no scorekeeping. The credit question: if I help another table, whose tip is it? The standard: helping another table is the job, not a favor. Owning the room is not extra work; it is the exact mechanism that makes the work lighter. When nobody keeps score, nobody drowns alone.",
              "The whole dining room to everyone on the floor. Guests do not see sections. They see whether someone showed up. A room where anyone helps feels warmer than a room where everyone guards their own tables. Warm rooms bring people back."
            ]
          }
        }
      },
      {
        n: 3,
        unlocksOn: "2026-12-13",
        lesson: {
          title: "The Last 15 Minutes",
          audio: {
            src: "audio/2026-12-w3-last-15-minutes.m4a",
            seconds: 296
          },
          slides: {
            dir: "images/service-enhancement/2026-12-w3/",
            alt: [
              "Title slide: Closing Service Strong. The Last 15 Minutes. The final steps of service determine whether a guest returns. The last 15 minutes can undo a perfect meal.",
              "The Psychological Shift. Three pressures close in on a seated guest: the need to relieve the babysitter, retrieving the car before the garage closes, and fatigue setting in after a long evening. As the meal ends, the guest's cognitive load shifts from enjoyment to logistics. A slow close introduces friction at the exact moment their lasting memory is formed.",
              "The Vulnerability Gap. A chart of the guest experience over time rises through welcome, apps, mains and dessert to a perfect meal peak: great food, beautiful room, attentive pacing. Then it drops sharply in the last 15 minutes: waiting for the check, table clutter, staff inattention. The overall memory of an experience is anchored by its ending. Good food cannot rescue a bad exit.",
              "Redefining the Close. The trap is dead time: the table sits cluttered with empty glasses and plates, staff disengages mentally after dessert is cleared, and service officially ends the moment the check is presented. The standard is the defined close: continuous pre-bussing so the table remains pristine, staff executes exact, rehearsed end-of-meal steps, and hospitality is fiercely maintained until physical departure.",
              "Executing the Final 15, in three stages. Active Clearing: pre-bussing continues through the very end of the meal, and the table is never cluttered while guests wait. Frictionless Payment: staff knows exactly what to do once the meal winds down, and payment processing is swift, attentive and invisible. The Extended Farewell: the experience is not over when the food is done; hospitality is actively maintained until the guest leaves the building.",
              "Service ends when the guest has left the parking lot. Lesson complete: a great meal earns the guest's return only if the ending matches it. Close the table with the same care as the welcome."
            ]
          }
        }
      },
      {
        n: 4,
        unlocksOn: "2026-12-20",
        lesson: {
          title: "The Power of Curiosity",
          audio: {
            src: "audio/2026-12-w4-power-of-curiosity.m4a",
            seconds: 249
          },
          slides: {
            dir: "images/service-enhancement/2026-12-w4/",
            alt: [
              "Title slide: The Power of Curiosity in Recommendations. A single thin orange circle beneath the title.",
              "True hospitality is rooted in human connection. A Venn diagram of Hospitality and Curiosity overlapping in Human Connection. One of the main drivers of hospitality is human connection. The first aspect of human connection is curiosity.",
              "A recommendation without a question is just a guess about a stranger. The default move: the guest asks for a recommendation and the server says the chicken is a guest favorite, which shatters on the unseen guest. If you skip the questions, you will inevitably recommend the chicken to a guest who does not eat meat. In that moment, the server is embarrassed, and the guest realizes nobody was paying attention to them.",
              "Two approaches to service yield completely different experiences. The Sales Pitch starts with the bestseller, is based on guessing, treats the guest as a stranger, and the guest feels unseen. True Hospitality starts with a question, is based on curiosity, treats the guest as an individual, and the guest feels known.",
              "Ask one curious question before every recommendation. Learn what they enjoy before you tell them what to order. Four sample questions: What kind of food do you usually enjoy? What flavors do you like? Do you eat meat? Are you vegetarian? Outcome: these questions turn a generic suggestion into something chosen specifically for the person in front of you.",
              "Curiosity is remembering there is a human being on the other side of every exchange. Curiosity makes a guest feel known. Ask before you recommend."
            ]
          }
        }
      },
      {
        n: 5,
        unlocksOn: "2026-12-27",
        lesson: {
          title: "The Hospitality Lexicon",
          audio: {
            src: "audio/2026-12-w5-hospitality-lexicon.m4a",
            seconds: 316
          },
          slides: {
            dir: "images/service-enhancement/2026-12-w5/",
            alt: [
              "Title slide: The Hospitality Lexicon, a masterclass in deliberate language. Hospitality is not just what you do. It is how the guest feels while you are doing it. The words a server reaches for on autopilot quietly shape the entire experience. This lesson trains a single, transformative skill: replacing reflexive phrases with deliberate language, chosen on purpose, every time.",
              "The Empathy Shift: erasing the negative. Tactic A: instead of the reflexive No problem, say My pleasure. No and problem are two negative words sitting next to each other, quietly planting the idea that the guest's request could have been a burden. My pleasure shifts the dynamic: helping them is something you actively enjoy. Tactic B: instead of the reflexive Sorry for the wait, say Thank you for your patience. An apology points directly at a failure. Naming the guest as patient works on them psychologically; people tend to live up to the label you give them, and a guest you thank for being patient instantly becomes more patient.",
              "The Atmosphere Shift: protecting the escape. A scale tipping from Labor toward Leisure. Instead of the reflexive Are you still working on that, say Are you still enjoying that, or can I get it out of the way for you? Guests dine out to escape. Nothing about dinner should ever sound like a task. Working implies an ongoing chore, while enjoying reinforces the experience they came for. The plate is cleared in the exact same physical manner, but the psychological impact on the table is vastly different. The guest hears relaxation, not labor.",
              "The Authority Shift: specificity over passivity. One, guiding the choice: instead of the reflexive Can I get you another drink, a yes-or-no question that is too easy to answer with no, offer a specific recommendation. Name the wine and say exactly why it fits the dishes currently on the table, for example a bottle of Cabernet to share that pairs beautifully with two entrees. A real recommendation gives the guest a reason to say yes. Two, painting the picture: instead of the reflexive It's really good, provide a sensory description of method, texture and flavor, for example a short rib braised for eight hours that is fall-apart tender with a rich, savory red wine sauce. Specific words paint a picture, and a picture is what helps a guest decide.",
              "The Hospitality Lexicon Matrix, a table of reflexive phrase, deliberate swap, psychological shift and guest perception. No problem becomes My pleasure: burden to joy, I am welcome. Sorry for the wait becomes Thank you for your patience: failure to positive label, I am appreciated. Still working on that becomes Still enjoying that: labor to leisure, this is an experience. Another drink becomes a specific pairing recommendation: passive to active curation, my server is an expert. It's really good becomes a sensory description of texture and flavor: vague to vivid, I have the details to decide.",
              "These swaps cost absolutely nothing. They require the exact same amount of breath as the old, reflexive phrases. What changes entirely is what the guest hears. The true skill of hospitality is choosing your words as deliberately as you choose everything else in service."
            ]
          }
        }
      }
    ]
  }
];
