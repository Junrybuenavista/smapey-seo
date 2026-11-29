// Kept out of the client content module so the server page can count the names
// for its title and description. The count is never typed by hand.
//
// Every name is a generic idea, not a known caterer's brand. Readers are told to
// check DTI and IPOPHL before using one, because generic names get registered.
//
// Groups follow how Philippine caterers actually sell: weddings and debuts,
// family handaan, party trays and bilao by Messenger order, office packed
// meals, and the specialty (usually lechon) people book you for - not the
// American "gourmet / rustic / modern" split a generic listicle uses.

export interface NameIdea { name: string; note?: string }
export interface NameGroup { id: string; title: string; heading: string; intro: string; names: NameIdea[] }

export const NAME_GROUPS: NameGroup[] = [
  {
    id: "classic",
    title: "Classic and elegant",
    heading: "Classic and elegant catering names",
    intro: "For weddings, debuts and corporate functions, where the client judges you before they taste anything. Clean words, no puns, and a name that looks right on a printed menu card.",
    names: [
      { name: "Grand Table Catering" },
      { name: "The Banquet House" },
      { name: "Linen & Ladle Catering" },
      { name: "Fine Fare Catering" },
      { name: "Crystal Tray Catering" },
      { name: "The Long Table Co." },
      { name: "Velvet Spoon Catering" },
      { name: "Heirloom Catering" },
      { name: "Chafing Dish & Co.", note: "the buffet warmer every handaan has" },
      { name: "Ivory Buffet & Events" },
      { name: "Table Twelve Events" },
      { name: "Elegant Spread Catering" },
    ],
  },
  {
    id: "filipino",
    title: "Filipino and Taglish",
    heading: "Filipino and Taglish catering names",
    intro: "Filipino has better words for a catered meal than English does. A Tagalog, Kapampangan, Ilocano or Bisaya name says you cook for Filipino celebrations, and it is far less likely to be registered already.",
    names: [
      { name: "Handaan Catering Services", note: "handaan is the feast prepared for a celebration" },
      { name: "Salu-Salo Kitchen", note: "salu-salo is a meal shared by family and friends" },
      { name: "Piging Catering", note: "piging means banquet" },
      { name: "Hapag Events Catering", note: "hapag is the dining table" },
      { name: "Hain at Handa Catering", note: "to serve and to prepare" },
      { name: "Pistahan Catering", note: "pistahan is a fiesta celebration" },
      { name: "Sandok at Kaldero", note: "the ladle and the pot" },
      { name: "Sabay-Sabay Catering", note: "all together" },
      { name: "Tipon-Tipon Food Services", note: "tipon-tipon is a get-together" },
      { name: "Handog Catering", note: "handog means an offering or gift" },
      { name: "Lutong Handaan", note: "party-style cooking" },
      { name: "Manyaman Catering", note: "Kapampangan for delicious" },
      { name: "Naimas Catering", note: "Ilocano for delicious" },
      { name: "Lami Catering", note: "Bisaya for delicious" },
    ],
  },
  {
    id: "party",
    title: "Parties and family events",
    heading: "Catering names for birthdays, binyag and family parties",
    intro: "For birthdays, christenings, reunions and debuts in a garage, a clubhouse or a function room. The client is a family, so the name can be warm rather than formal.",
    names: [
      { name: "Masayang Handaan Catering", note: "a happy feast" },
      { name: "Celebration Kitchen" },
      { name: "Big Day Catering" },
      { name: "Fiesta Table Catering" },
      { name: "Handaan sa Bahay", note: "a party feast at home" },
      { name: "Tuloy ang Handaan", note: "the party goes on" },
      { name: "Reunion Kitchen" },
      { name: "Debut & Dine Catering" },
      { name: "Little Feasts Catering", note: "for kids' parties" },
      { name: "Barkada Buffet", note: "barkada is your group of friends" },
      { name: "Family Feast Catering" },
      { name: "Happy Tummy Party Catering" },
    ],
  },
  {
    id: "trays",
    title: "Party trays, bilao and packed meals",
    heading: "Party tray, bilao and packed meal business names",
    intro: "For home-based caterers who sell trays and bilao by order on Facebook and Messenger, or packed meals by the box. Put the format in the name, because that is what people search for.",
    names: [
      { name: "Bilao Bites", note: "bilao is the round woven tray for pancit and kakanin" },
      { name: "Pancit sa Bilao Co." },
      { name: "Food Tray Hub" },
      { name: "Packed & Ready Meals" },
      { name: "Baon Kitchen", note: "baon is packed food you bring along" },
      { name: "Baon Express Packed Meals" },
      { name: "Lunch Box Brigade" },
      { name: "Bilao ni Ate", note: "ate is what you call an older sister" },
      { name: "Party Trays by Tita", note: "tita means aunt" },
      { name: "Tray Masters Kitchen" },
      { name: "Kakanin Corner Bilao", note: "kakanin are rice cakes" },
      { name: "Ulam Trays PH", note: "ulam is the dish eaten with rice" },
    ],
  },
  {
    id: "corporate",
    title: "Office and corporate",
    heading: "Corporate and office catering names",
    intro: "For packed lunches, seminars and company parties. The person booking you is filling in a purchase request, so the name should sound like a supplier that issues a proper invoice.",
    names: [
      { name: "Boardroom Bites" },
      { name: "Office Feast Catering" },
      { name: "Prime Plate Food Services" },
      { name: "Meeting Menu Catering" },
      { name: "Workday Meals Co." },
      { name: "Seminar Plates Catering" },
      { name: "Corporate Kitchen PH" },
      { name: "Desk to Dine Catering" },
      { name: "Lunch Hour Food Services" },
      { name: "Executive Spread Catering" },
    ],
  },
  {
    id: "specialty",
    title: "Lechon, grill and regional",
    heading: "Lechon, grill and regional specialty catering names",
    intro: "When one dish or one province's cooking is the reason people book you, put it in the name. It does the selling before the menu does.",
    names: [
      { name: "Litson Haus", note: "litson is another spelling of lechon" },
      { name: "Crispy Balat Lechon", note: "balat is the skin" },
      { name: "Lechonan sa Baryo", note: "the lechon place in the village" },
      { name: "Ihaw Fiesta Catering", note: "ihaw means to grill" },
      { name: "Inihaw Grill Caterers", note: "inihaw means grilled" },
      { name: "Kawali Kings Catering", note: "kawali is the frying pan or wok" },
      { name: "Kapampangan Kitchen Catering" },
      { name: "Ilocos Table Catering" },
      { name: "Bisaya Feast Catering" },
      { name: "Bicol Express Catering", note: "named for the dish, not a train" },
    ],
  },
  {
    id: "catchy",
    title: "Catchy and punny",
    heading: "Catchy and funny catering names",
    intro: "A pun works for party trays and kids' parties, and less well for weddings. Keep Catering or a food word somewhere in the name so nobody has to guess what you sell.",
    names: [
      { name: "Feast Mode Catering" },
      { name: "Tray Chic" },
      { name: "Plate Expectations" },
      { name: "Chafing Dishes & Wishes" },
      { name: "Cater Tots", note: "for kids' parties" },
      { name: "Grub Squad Catering" },
      { name: "The Hungry Ladle" },
      { name: "Pansit Happens", note: "pansit is pancit" },
      { name: "Sarap to Serve", note: "sarap means delicious" },
      { name: "Party Platter Patrol" },
    ],
  },
]

export const NAME_COUNT = NAME_GROUPS.reduce((n, g) => n + g.names.length, 0)

// Catering sells packages priced per head, so the naming job that comes up
// straight after the business name is the package tiers.
export const PACKAGE_SETS: { names: string[]; note?: string }[] = [
  { names: ["Simple Handaan", "Salu-Salo", "Grand Piging"], note: "a simple feast, a shared meal, a grand banquet" },
  { names: ["Classic", "Premier", "Signature"] },
  { names: ["Silver", "Gold", "Platinum"], note: "the tiers clients already understand" },
  { names: ["Merienda Set", "Lunch Buffet", "Dinner Buffet"], note: "by time of day" },
  { names: ["Kiddie Party", "Family Feast", "Grand Celebration"], note: "by occasion" },
  { names: ["Packed Meal", "Party Tray", "Full Buffet"], note: "by how it is served" },
]

export const TAGLINES: { line: string; note?: string }[] = [
  { line: "Kayo ang bisita, kami ang bahala.", note: "you be the guests, leave the rest to us" },
  { line: "Every celebration deserves a full table." },
  { line: "Lutong handaan, hatid sa inyo.", note: "party cooking, brought to your door" },
  { line: "From our kaldero to your celebration.", note: "kaldero is the cooking pot" },
  { line: "Masarap. Masagana. Maaasahan.", note: "delicious, plentiful, dependable" },
  { line: "Leave the cooking to us. Enjoy your guests." },
  { line: "Busog ang bisita, panatag ka.", note: "your guests are full, and you can relax" },
  { line: "Food that makes the party." },
]
