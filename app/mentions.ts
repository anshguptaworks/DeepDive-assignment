const sources = ["Reddit", "Instagram", "X", "YouTube"] as const;
const topics = ["Flavor", "Shipping", "Packaging", "Pricing", "Support"] as const;
const sentiments = ["Positive", "Neutral", "Negative"] as const;

export { sources, topics, sentiments };

type Sample = [
  date: string, author: string, source: typeof sources[number],
  topic: typeof topics[number], sentiment: typeof sentiments[number], text: string,
];

// Northline Coffee, these handles, and all posts are fictional.
const samples: Sample[] = [
  ["2026-12-18", "mapleandmugs", "Reddit", "Flavor", "Positive", "Two weeks into the Northline House Blend. I keep getting a dark chocolate note in my morning pour-over, even after the bag has been open a while."],
  ["2026-12-18", "brewbyria", "Instagram", "Shipping", "Negative", "The Northline tracking page has said label created since Monday. This was supposed to be a gift for Saturday."],
  ["2026-12-17", "filterfridays", "X", "Packaging", "Negative", "Love the coffee, but the zipper on my Northline bag split on day two. Into a jar it goes."],
  ["2026-12-17", "grindnotes", "YouTube", "Flavor", "Neutral", "Has anyone tried the Northline decaf as espresso? My filter cups are fine, but I haven't dialed in a shot yet."],
  ["2026-12-16", "morningswitheli", "Instagram", "Flavor", "Positive", "Northline's seasonal blend makes a great iced latte. The orange note still comes through with oat milk."],
  ["2026-12-16", "kettlelog", "Reddit", "Pricing", "Negative", "Once I add delivery, the Northline sampler costs more per cup than buying a full bag from my local roaster."],
  ["2026-12-15", "anikaonair", "X", "Support", "Positive", "I put the wrong apartment number on my Northline order. Support corrected it before dispatch and emailed me the updated label."],
  ["2026-12-15", "shotcounter", "YouTube", "Flavor", "Negative", "The Northline espresso blend tasted much smokier than the tasting notes suggested. Fine with milk, too bitter for me straight."],
  ["2026-12-14", "sundaypours", "Instagram", "Packaging", "Positive", "The roast date is printed right on the front of the Northline bag. Wish more brands made that easy to spot."],
  ["2026-12-14", "kevinwithakettle", "Reddit", "Shipping", "Positive", "Ordered Northline Sunday night and had the bag by Tuesday. Roast date was Saturday."],
  ["2026-12-13", "cupofjune", "X", "Flavor", "Positive", "Back to the Northline light roast after a month of darker coffee. That peach finish is exactly what I missed."],
  ["2026-12-13", "homebrewdiary", "YouTube", "Pricing", "Neutral", "Is the Northline subscription discount applied to the first delivery too? The checkout total looks the same to me."],
  ["2026-12-12", "caffeinearchive", "Reddit", "Shipping", "Negative", "Northline sent my order in two parcels. Only one tracking number showed up in the confirmation, so I thought half my order was missing."],
  ["2026-12-12", "beanswithben", "Instagram", "Flavor", "Positive", "Made Northline House Blend in a moka pot this morning. Warm, nutty, and barely any bitterness."],
  ["2026-12-11", "deskbreakbrew", "X", "Support", "Negative", "It's been three days since I asked Northline how to skip my subscription shipment. The next charge is tomorrow."],
  ["2026-12-11", "danpours", "YouTube", "Packaging", "Neutral", "Does anyone know if the Northline refill pouch is recyclable locally? I can't tell from the symbol on the back."],
  ["2026-12-10", "frankiebrews", "Reddit", "Flavor", "Positive", "For anyone struggling with Northline's Ethiopia, grinding a little coarser made the blueberry note much clearer for me."],
  ["2026-12-10", "smallbatchlea", "Instagram", "Shipping", "Positive", "My Northline gift order arrived on the day I picked. The note I typed at checkout was tucked inside."],
  ["2026-12-09", "joelandjava", "X", "Pricing", "Positive", "The Northline three-bag bundle worked out cheaper than buying them separately. Split it with two coworkers."],
  ["2026-12-09", "weekdaycoffee", "YouTube", "Flavor", "Negative", "My last two bags of Northline Colombia tasted flatter than the first one, even with the same recipe."],
  ["2026-12-08", "paperfilterclub", "Reddit", "Packaging", "Negative", "One of the Northline bags came with a tiny tear by the valve. The shipping box smelled amazing, at least."],
  ["2026-12-08", "nadiabrews", "Instagram", "Support", "Positive", "Northline sent me a simple cold brew recipe after I asked in DMs. The ratio actually worked in my little jar."],
  ["2026-12-07", "roastcalendar", "X", "Shipping", "Neutral", "Anyone know which days Northline dispatches subscriptions? Trying to time the next one before I go away."],
  ["2026-12-07", "countertopritual", "YouTube", "Flavor", "Positive", "The Northline decaf held up surprisingly well in a blind tasting. I picked it as the sweeter cup."],
  ["2026-12-06", "midnightgrinder", "Reddit", "Pricing", "Negative", "The smaller Northline bags are handy for trying new beans, but the price jump per gram is hard to justify."],
  ["2026-12-06", "lattewithliv", "Instagram", "Packaging", "Positive", "Northline's sampler bags fit upright in my drawer, and I can tell the blends apart without pulling each one out."],
  ["2026-12-05", "citycupmilo", "X", "Shipping", "Negative", "Northline's checkout estimated two days. The parcel took six and I never got an update after dispatch."],
  ["2026-12-05", "shotbyshot", "YouTube", "Support", "Positive", "Northline replaced the whole-bean order after they accidentally sent ground coffee. Took one email."],
  ["2026-12-04", "viennapourover", "Reddit", "Flavor", "Neutral", "Northline's winter blend seems sweeter as it cools. Curious what water temperature other people are using."],
  ["2026-12-04", "beansandbooks", "Instagram", "Shipping", "Negative", "Couldn't pick a pickup point for my Northline delivery. It ended up sitting outside the building all afternoon."],
];

export const mentions = samples.map(([date, author, source, topic, sentiment, text]) => ({
  date, author, source, topic, sentiment, text,
}));
