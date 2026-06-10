/* ════════════════════════════════════════════════════════════
   Nestling — data layer
   Curated, editorially-written product guide for pregnancy.
   Prices are typical US ranges and indicative only.
   ════════════════════════════════════════════════════════════ */

/* Week → fruit size comparison (classic pregnancy milestones) */
const WEEK_SIZE = {
  4:["🫐","a poppy seed"],5:["🫐","a sesame seed"],6:["🫛","a lentil"],7:["🫐","a blueberry"],
  8:["🫘","a kidney bean"],9:["🍒","a cherry"],10:["🍓","a strawberry"],11:["🫒","a lime"],
  12:["🍋","a lime"],13:["🍋","a lemon"],14:["🍑","a peach"],15:["🍎","an apple"],
  16:["🥑","an avocado"],17:["🍐","a pear"],18:["🫑","a bell pepper"],19:["🍅","a heirloom tomato"],
  20:["🍌","a banana"],21:["🥕","a carrot"],22:["🥒","a spaghetti squash"],23:["🥭","a mango"],
  24:["🌽","an ear of corn"],25:["🥬","a head of cauliflower"],26:["🥬","a head of lettuce"],27:["🥦","a head of broccoli"],
  28:["🍆","an eggplant"],29:["🎃","a butternut squash"],30:["🥥","a large cabbage"],31:["🥥","a coconut"],
  32:["🍍","a pineapple"],33:["🍈","a honeydew melon"],34:["🍈","a cantaloupe"],35:["🍈","a honeydew"],
  36:["🥬","a head of romaine"],37:["🥬","a bunch of chard"],38:["🎃","a small pumpkin"],39:["🍉","a mini watermelon"],
  40:["🍉","a small watermelon"],41:["🍉","a watermelon"],42:["🍉","a watermelon"]
};
function sizeForWeek(w){
  if (w < 4) return ["🌱","a tiny seed"];
  for (let i = w; i >= 4; i--) if (WEEK_SIZE[i]) return WEEK_SIZE[i];
  return ["🌱","a tiny seed"];
}
function trimesterForWeek(w){
  if (w <= 13) return 1;
  if (w <= 27) return 2;
  return 3;
}
const TRI_LABEL = {1:"First trimester",2:"Second trimester",3:"Third trimester"};

/* Categories */
const CATEGORIES = [
  {id:"health",   name:"Health & Supplements", short:"Health", emoji:"💊", color:"#5fe3b3", desc:"Vitamins & wellness"},
  {id:"wear",     name:"Maternity Wear",       short:"Wear",   emoji:"👗", color:"#ff7eb6", desc:"Comfy, growing-bump fits"},
  {id:"body",     name:"Skincare & Body",      short:"Body",   emoji:"🧴", color:"#ffb38a", desc:"Bump & self-care"},
  {id:"sleep",    name:"Sleep & Comfort",      short:"Comfort",emoji:"🛏️", color:"#b79cff", desc:"Rest a little easier"},
  {id:"feeding",  name:"Feeding & Nursing",    short:"Feeding",emoji:"🍼", color:"#ffcf6b", desc:"Bottles, pumps & more"},
  {id:"nursery",  name:"Nursery & Gear",       short:"Gear",   emoji:"🧸", color:"#7fd0ff", desc:"Crib, car seat, stroller"},
  {id:"hospital", name:"Hospital Bag",         short:"Hospital",emoji:"🎒", color:"#ff9a9a", desc:"For the big day"},
  {id:"postpartum",name:"Postpartum Care",     short:"Recovery",emoji:"🌸", color:"#c4a0ff", desc:"Recovery & you"}
];
const CAT_BY_ID = Object.fromEntries(CATEGORIES.map(c=>[c.id,c]));

/* Tag styling helper used by app.js */
const TAG_CLASS = { "Editor's pick":"pick", "Budget":"budget", "Organic":"organic", "Bestseller":"best" };

/* ── Product database ──
   tri: trimesters when this becomes most relevant (also when to start shopping)
   why: short personalized reason shown on the card
   pros: detail bullets
   safety: optional caution note (esp. supplements/skincare)
   buy: search query used for the "Find it" link
*/
const PRODUCTS = [
  // ── HEALTH & SUPPLEMENTS ──
  {id:"prenatal", cat:"health", emoji:"💊", name:"Prenatal Vitamin with Folate & DHA", brand:"e.g. Ritual / Nature Made", price:"$25–40", rating:4.8, reviews:"32k", tri:[1,2,3], tags:["Editor's pick","Bestseller"],
   why:"The #1 must-have from day one — folate supports your baby's early neural development.",
   pros:["Methylated folate (folate, not just folic acid) for better absorption","Includes DHA & choline for brain development","Iron + vitamin D to support your changing needs","Gentle, often delayed-release to reduce nausea"],
   safety:"Start ideally before or as soon as you learn you're pregnant. Confirm the dose with your provider — needs vary."},
  {id:"dha", cat:"health", emoji:"🐟", name:"Prenatal DHA / Omega-3", brand:"e.g. Nordic Naturals", price:"$18–30", rating:4.7, reviews:"14k", tri:[2,3], tags:["Bestseller"],
   why:"If your prenatal is light on DHA, this supports baby's brain & eye development in trimesters 2–3.",
   pros:["Purified, mercury-tested fish oil","Supports fetal brain & vision development","Lemon-flavored softgels to limit aftertaste"],
   safety:"Choose a brand that's third-party tested for mercury and heavy metals."},
  {id:"magnesium", cat:"health", emoji:"✨", name:"Magnesium Glycinate", brand:"e.g. Pure Encapsulations", price:"$15–28", rating:4.6, reviews:"9k", tri:[2,3], tags:["Editor's pick"],
   why:"Many parents reach for this in later weeks for leg cramps and restless sleep.",
   pros:["Gentle, well-absorbed glycinate form","Often used for nighttime leg cramps","May support relaxation & sleep"],
   safety:"Magnesium supplements aren't right for everyone — clear it with your provider first."},
  {id:"ginger", cat:"health", emoji:"🫚", name:"Ginger Anti-Nausea Lollipops", brand:"e.g. Preggie Pops", price:"$8–14", rating:4.5, reviews:"21k", tri:[1], tags:["Budget","Bestseller"],
   why:"A go-to for first-trimester morning sickness — drug-free and easy to keep in your bag.",
   pros:["Real ginger & B6 in some varieties","Drug-free nausea relief","Travel-friendly individually wrapped pops"],
   safety:"For persistent vomiting, talk to your provider about safe medication options."},
  {id:"electrolyte", cat:"health", emoji:"🥤", name:"Pregnancy-Safe Electrolyte Mix", brand:"e.g. LMNT / Needed", price:"$20–45", rating:4.5, reviews:"6k", tri:[1,2,3], tags:[],
   why:"Hydration matters more now — handy when nausea makes plain water hard to keep down.",
   pros:["Replenishes sodium & potassium","Helpful with morning sickness fluid loss","Low- or no-sugar options"],
   safety:"Watch sodium levels if you have high blood pressure — ask your provider."},

  // ── MATERNITY WEAR ──
  {id:"leggings", cat:"wear", emoji:"🩳", name:"Over-the-Bump Maternity Leggings", brand:"e.g. Blanqi / Ingrid+Isabel", price:"$40–70", rating:4.8, reviews:"18k", tri:[2,3], tags:["Editor's pick","Bestseller"],
   why:"The piece you'll live in from the second trimester — supportive without digging in.",
   pros:["Full over-bump panel grows with you","Compression supports lower back & belly","Wears well postpartum too"],
   safety:""},
  {id:"nursingbra", cat:"wear", emoji:"👙", name:"Wireless Nursing & Maternity Bra", brand:"e.g. Kindred Bravely", price:"$30–48", rating:4.7, reviews:"24k", tri:[2,3], tags:["Bestseller"],
   why:"Your size will keep changing — a stretchy wireless bra adapts and works for nursing later.",
   pros:["Wireless, stretches across sizes","Drop-down clips for nursing","Soft enough to sleep in"],
   safety:""},
  {id:"bellyband", cat:"wear", emoji:"🎀", name:"Belly Support Band", brand:"e.g. Belly Bandit", price:"$28–45", rating:4.5, reviews:"11k", tri:[2,3], tags:[],
   why:"Eases lower-back and pelvic pressure as your bump gets heavier later on.",
   pros:["Lifts and supports a growing bump","Relieves round-ligament & back aches","Wears discreetly under clothes"],
   safety:"Use for support during activity, not all day — check fit guidance."},
  {id:"jeans", cat:"wear", emoji:"👖", name:"Maternity Jeans (Over-Bump)", brand:"e.g. PinkBlush / Old Navy", price:"$35–70", rating:4.4, reviews:"7k", tri:[2,3], tags:["Budget"],
   why:"One pair of go-anywhere jeans that actually fit makes getting dressed simple.",
   pros:["Stretch panel grows with bump","Looks like regular jeans","Budget options widely available"],
   safety:""},
  {id:"dress", cat:"wear", emoji:"👗", name:"Wrap Maternity/Nursing Dress", brand:"e.g. Seraphine", price:"$45–90", rating:4.6, reviews:"5k", tri:[2,3], tags:["Editor's pick"],
   why:"One pretty, easy dress covers showers, work, and photos — and unwraps for nursing.",
   pros:["Flattering wrap silhouette","Doubles as a nursing dress","Dress up or down"],
   safety:""},

  // ── SKINCARE & BODY ──
  {id:"bellyoil", cat:"body", emoji:"🫗", name:"Belly Oil / Stretch-Mark Balm", brand:"e.g. Bio-Oil / Earth Mama", price:"$12–30", rating:4.5, reviews:"40k", tri:[2,3], tags:["Bestseller","Budget"],
   why:"As your bump grows, a daily oil keeps tight, itchy skin comfortable and supple.",
   pros:["Eases the itch of stretching skin","Plant oils like jojoba & rosehip","A calming daily bump ritual"],
   safety:"No cream can guarantee preventing stretch marks (those are genetic), but it helps comfort."},
  {id:"nipplebalm", cat:"body", emoji:"🧈", name:"Lanolin / Nipple Balm", brand:"e.g. Lansinoh / Earth Mama", price:"$8–15", rating:4.7, reviews:"28k", tri:[3], tags:["Budget","Bestseller"],
   why:"Pack it for late pregnancy — a lifesaver in the early breastfeeding days.",
   pros:["Soothes sore, cracked skin","Safe for baby — no need to wipe off","Organic, lanolin-free options exist"],
   safety:"Choose lanolin-free if you have a wool allergy."},
  {id:"sunscreen", cat:"body", emoji:"☀️", name:"Mineral Sunscreen SPF 30+", brand:"e.g. EltaMD", price:"$25–40", rating:4.6, reviews:"15k", tri:[1,2,3], tags:["Editor's pick"],
   why:"Pregnancy can bring melasma (the 'mask of pregnancy') — daily mineral SPF helps protect skin.",
   pros:["Zinc/titanium mineral filters","Helps limit pregnancy-related dark spots","Lightweight, non-greasy"],
   safety:"Mineral (zinc/titanium) formulas are widely preferred during pregnancy."},
  {id:"pregsafe_serum", cat:"body", emoji:"💧", name:"Azelaic Acid / Vitamin-C Serum", brand:"e.g. The Ordinary / Paula's Choice", price:"$10–35", rating:4.4, reviews:"9k", tri:[1,2,3], tags:["Budget"],
   why:"A pregnancy-friendly swap for retinol to keep skin clear and even-toned.",
   pros:["Azelaic acid is a gentle, well-tolerated option","Helps with hormonal breakouts & tone","Affordable entry point"],
   safety:"Avoid retinoids, high-dose salicylic acid & hydroquinone in pregnancy — confirm any actives with your provider."},

  // ── SLEEP & COMFORT ──
  {id:"pregpillow", cat:"sleep", emoji:"🛏️", name:"Full-Length Pregnancy Pillow", brand:"e.g. Snoozer / Frida Mom", price:"$40–90", rating:4.8, reviews:"50k", tri:[2,3], tags:["Editor's pick","Bestseller"],
   why:"Side-sleeping gets uncomfortable fast — a body pillow supports your bump, back, and hips.",
   pros:["Supports back, belly & between knees","Encourages recommended side-sleeping","C- or U-shapes for full-body support"],
   safety:"From ~20 weeks, side-sleeping is generally recommended — this makes it comfier."},
  {id:"wedge", cat:"sleep", emoji:"🔻", name:"Pregnancy Wedge Pillow", brand:"e.g. Hiccapop", price:"$18–30", rating:4.5, reviews:"12k", tri:[2,3], tags:["Budget"],
   why:"A compact, travel-friendly alternative to a full body pillow for targeted bump support.",
   pros:["Small & portable","Supports bump or back","Budget-friendly"],
   safety:""},
  {id:"compression", cat:"sleep", emoji:"🧦", name:"Maternity Compression Socks", brand:"e.g. Comrad / BeVisible", price:"$15–35", rating:4.6, reviews:"8k", tri:[2,3], tags:["Budget"],
   why:"Helps with the swollen, achy legs and feet that often arrive in later pregnancy and travel.",
   pros:["Eases swelling & tired legs","Great for flights & long days","Graduated 15–20 mmHg compression"],
   safety:"If you have circulation conditions, ask your provider about the right compression level."},

  // ── FEEDING & NURSING ──
  {id:"breastpump", cat:"feeding", emoji:"🍼", name:"Electric / Wearable Breast Pump", brand:"e.g. Spectra / Elvie / Medela", price:"$150–500", rating:4.6, reviews:"22k", tri:[3], tags:["Editor's pick"],
   why:"Worth researching before baby arrives — many US insurance plans cover one for free.",
   pros:["Hospital-grade suction options","Wearable, hands-free designs available","Often covered by insurance — check yours"],
   safety:"Check your insurance's covered models before buying out of pocket."},
  {id:"bottles", cat:"feeding", emoji:"🍼", name:"Anti-Colic Baby Bottles (Starter Set)", brand:"e.g. Dr. Brown's / Comotomo", price:"$25–45", rating:4.7, reviews:"35k", tri:[3], tags:["Bestseller"],
   why:"Have a small starter set ready — anti-colic vents help reduce gas and fussiness.",
   pros:["Vent system reduces air intake","Mix of sizes for newborn → older","Easy to clean, dishwasher-safe"],
   safety:"Babies have preferences — buy a small set first before stocking up on one brand."},
  {id:"nursingpillow", cat:"feeding", emoji:"🤱", name:"Nursing Support Pillow", brand:"e.g. Boppy / My Brest Friend", price:"$30–55", rating:4.6, reviews:"19k", tri:[3], tags:["Bestseller"],
   why:"Saves your arms, back, and neck during those long early feeding sessions.",
   pros:["Brings baby to a comfortable height","Supports back during feeds","Doubles for tummy time later"],
   safety:"Use only for supervised feeding/propping — never for sleep."},
  {id:"burpcloths", cat:"feeding", emoji:"🧺", name:"Muslin Burp Cloths (Multipack)", brand:"e.g. Aden + Anais", price:"$15–28", rating:4.7, reviews:"26k", tri:[3], tags:["Budget","Bestseller"],
   why:"You can never have too many — soft, absorbent, and endlessly useful.",
   pros:["Super absorbent muslin","Softens with every wash","Multipurpose: burp, swaddle, cover"],
   safety:""},

  // ── NURSERY & GEAR ──
  {id:"carseat", cat:"nursery", emoji:"🚗", name:"Infant Car Seat", brand:"e.g. Chicco KeyFit / Nuna Pipa", price:"$180–400", rating:4.8, reviews:"30k", tri:[3], tags:["Editor's pick","Bestseller"],
   why:"The one item you legally need before leaving the hospital — install it ahead of time.",
   pros:["High safety-test ratings","Click-in base for easy transfers","Check expiration & fit in your car"],
   safety:"Never buy a used car seat with unknown history. Have the install checked by a certified tech."},
  {id:"stroller", cat:"nursery", emoji:"🛒", name:"Travel-System Stroller", brand:"e.g. UPPAbaby / Graco", price:"$200–900", rating:4.7, reviews:"16k", tri:[3], tags:["Editor's pick"],
   why:"Big-ticket item — research now so it pairs with your chosen car seat.",
   pros:["Car-seat compatible travel systems","Reclines for newborns","Folds for trunk & transit"],
   safety:"Confirm your car seat is compatible (or has an adapter) before buying."},
  {id:"crib", cat:"nursery", emoji:"🛏️", name:"Convertible Crib", brand:"e.g. Babyletto / DaVinci", price:"$150–500", rating:4.7, reviews:"14k", tri:[2,3], tags:["Bestseller"],
   why:"Set it up in the second trimester while you still have the energy to nest.",
   pros:["Converts to toddler/daybed later","GREENGUARD-certified options","Meets current safety standards"],
   safety:"Use a firm, correctly-sized mattress and follow safe-sleep guidance (no soft bedding)."},
  {id:"monitor", cat:"nursery", emoji:"📹", name:"Baby Monitor", brand:"e.g. Nanit / Infant Optics", price:"$60–300", rating:4.5, reviews:"20k", tri:[3], tags:[],
   why:"Peace of mind for naps and nights — pick video or audio based on your home.",
   pros:["Video, audio & breathing-track options","Night vision & two-way talk","Wi-Fi or local-only models"],
   safety:"Keep all cords well out of the crib to avoid strangulation hazards."},
  {id:"changingpad", cat:"nursery", emoji:"🧷", name:"Contoured Changing Pad", brand:"e.g. Keekaroo / Summer", price:"$25–130", rating:4.6, reviews:"9k", tri:[3], tags:[],
   why:"A wipeable, contoured pad makes the dozens of daily changes easier and safer.",
   pros:["Contoured sides for security","Wipe-clean or washable cover","Pairs with a safety strap"],
   safety:"Always use the safety strap and never leave baby unattended."},

  // ── HOSPITAL BAG ──
  {id:"hospital_robe", cat:"hospital", emoji:"🥼", name:"Labor & Delivery Gown / Robe", brand:"e.g. Baby Be Mine", price:"$30–55", rating:4.6, reviews:"7k", tri:[3], tags:["Editor's pick"],
   why:"Pack by ~36 weeks — your own soft gown beats hospital ones and helps with skin-to-skin.",
   pros:["Snaps for monitoring & epidural access","Front opening for skin-to-skin & nursing","Comfier than hospital gowns"],
   safety:""},
  {id:"mesh_undies", cat:"hospital", emoji:"🩲", name:"Postpartum Mesh Underwear", brand:"e.g. Frida Mom", price:"$15–25", rating:4.7, reviews:"18k", tri:[3], tags:["Budget","Bestseller"],
   why:"Trust the parents who've been there — pack these for recovery comfort after birth.",
   pros:["Soft, stretchy & disposable","Holds pads & ice packs comfortably","Won't cling to sore areas"],
   safety:""},
  {id:"toiletry", cat:"hospital", emoji:"🧳", name:"Hospital Bag Toiletry Set", brand:"Various", price:"$20–40", rating:4.4, reviews:"4k", tri:[3], tags:["Budget"],
   why:"Travel-size comforts (lip balm, hair ties, toothbrush) make a long hospital stay nicer.",
   pros:["TSA-size essentials, ready to grab","Lip balm for dry delivery-room air","Hair ties, dry shampoo, toothbrush"],
   safety:""},

  // ── POSTPARTUM CARE ──
  {id:"peri_bottle", cat:"postpartum", emoji:"💦", name:"Upside-Down Peri Bottle", brand:"e.g. Frida Mom", price:"$12–18", rating:4.8, reviews:"23k", tri:[3], tags:["Budget","Editor's pick"],
   why:"A small thing that makes a huge difference for postpartum recovery — pack it early.",
   pros:["Angled nozzle for easy cleansing","Soothes the perineal area","Far better than a standard bottle"],
   safety:""},
  {id:"sitz", cat:"postpartum", emoji:"🌸", name:"Sitz Bath / Herbal Soak", brand:"e.g. Earth Mama", price:"$12–22", rating:4.6, reviews:"8k", tri:[3], tags:["Organic"],
   why:"Soothing herbal soaks help the body heal in the tender first weeks after birth.",
   pros:["Calming herbal blend","Eases postpartum soreness","Pairs with a sitz tub or padsicles"],
   safety:"Wait for your provider's go-ahead before soaking, especially after a C-section."},
  {id:"postpartum_pads", cat:"postpartum", emoji:"🩹", name:"Postpartum Pads / Padsicles", brand:"e.g. Frida Mom", price:"$10–20", rating:4.7, reviews:"15k", tri:[3], tags:["Budget","Bestseller"],
   why:"Cooling, instant-relief pads for the early days — stock a supply before your due date.",
   pros:["Cooling instant-relief options","Extra-long postpartum coverage","Some are pre-soaked & ready"],
   safety:""},
  {id:"belly_wrap", cat:"postpartum", emoji:"🎗️", name:"Postpartum Belly Wrap", brand:"e.g. Belly Bandit", price:"$30–60", rating:4.3, reviews:"9k", tri:[3], tags:[],
   why:"Gentle abdominal support some parents find comforting in early recovery.",
   pros:["Light core & back support","Adjustable as you heal","Wears under clothes"],
   safety:"Optional, not essential. Get clearance after a C-section before using."}
];

/* Essentials checklist — what to gather by stage */
const CHECKLIST = {
  1: [
    {e:"💊", t:"Start a prenatal vitamin"},
    {e:"📅", t:"Book your first prenatal appointment"},
    {e:"🚭", t:"Swap to pregnancy-safe skincare & swaps"},
    {e:"🫚", t:"Stock anti-nausea snacks (ginger, crackers)"},
    {e:"📖", t:"Pick a pregnancy book or app you trust"},
    {e:"🥤", t:"Get a big water bottle for hydration"}
  ],
  2: [
    {e:"👖", t:"Buy 1–2 pairs of maternity bottoms"},
    {e:"👙", t:"Get a stretchy wireless/nursing bra"},
    {e:"🛏️", t:"Order a pregnancy pillow"},
    {e:"🫗", t:"Start a daily belly oil/balm routine"},
    {e:"🛒", t:"Research strollers & car seats"},
    {e:"🛏️", t:"Choose & set up the crib"},
    {e:"📸", t:"Book maternity photos (optional)"}
  ],
  3: [
    {e:"🚗", t:"Install the infant car seat"},
    {e:"🍼", t:"Order bottles & breast pump (check insurance)"},
    {e:"🎒", t:"Pack your hospital bag (~36 weeks)"},
    {e:"🩲", t:"Stock postpartum recovery supplies"},
    {e:"🧺", t:"Wash newborn clothes & set up changing area"},
    {e:"🧈", t:"Get nipple balm & nursing pillow"},
    {e:"📋", t:"Finalize your birth preferences"},
    {e:"🧸", t:"Set up the bassinet/sleep space"}
  ]
};
