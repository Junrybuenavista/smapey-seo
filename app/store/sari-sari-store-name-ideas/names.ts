// Kept out of the client content module so the server page can count the names
// for its title and description. The count is never typed by hand.
//
// Every name is a generic idea, not a real store's or a brand's name. Readers
// are told to check DTI and IPOPHL before using one, because generic names get
// registered - the blessing names especially.
//
// Groups follow how sari-sari stores are actually named: after the family
// (Aling, Mang, Ate, Kuya), after what a sari-sari does (tingi, suki), after a
// blessing over the door, after the street, or after the extra thing it sells.

export interface NameIdea { name: string; note?: string }
export interface NameGroup { id: string; title: string; heading: string; intro: string; names: NameIdea[] }

export const NAME_GROUPS: NameGroup[] = [
  {
    id: "family",
    title: "Family and nickname",
    heading: "Sari-sari store names with your family's name",
    intro: "The most common way to name a sari-sari, and for good reason: the street already knows you. Put Aling, Mang, Ate or Kuya in front and it sounds like the store people grew up buying from.",
    names: [
      { name: "Aling Puring's Store", note: "aling is the respectful title for an older woman" },
      { name: "Mang Ben Sari-Sari Store", note: "mang is the same for an older man" },
      { name: "Tindahan ni Lola Remy", note: "tindahan means store" },
      { name: "Ate Lyn's Mini Store", note: "ate is what you call an older sister" },
      { name: "Kuya Jun's Store", note: "kuya is what you call an older brother" },
      { name: "Nanay Cora's Tindahan" },
      { name: "Magkapatid Sari-Sari Store", note: "magkapatid means siblings" },
      { name: "Tatlong Anak Store", note: "three children" },
      { name: "J&R Family Store", note: "use your own initials" },
      { name: "Mag-anak Store", note: "mag-anak means the family" },
      { name: "Tita Baby's Corner", note: "tita means aunt" },
      { name: "Lolo Ising's Sari-Sari" },
      { name: "Inday's Store", note: "inday is a Bisaya term of endearment for a girl" },
      { name: "Dodong's Store", note: "dodong is the same for a boy" },
    ],
  },
  {
    id: "filipino",
    title: "Filipino and Taglish",
    heading: "Filipino and Taglish sari-sari store names",
    intro: "Filipino already has the words for what a sari-sari does. Tingi, suki and takbuhan describe the business better than any English word, and customers say them every day.",
    names: [
      { name: "Tingi-Tingi Store", note: "tingi is buying in small portions" },
      { name: "Suki Store", note: "suki is your regular customer" },
      { name: "Takbuhan Store", note: "takbuhan is the place everyone runs to" },
      { name: "Sari-Saring Paninda", note: "assorted goods for sale" },
      { name: "Lahat Meron Store", note: "we have everything" },
      { name: "Abot-Kaya Store", note: "abot-kaya means affordable" },
      { name: "Kumpleto Store", note: "kumpleto means complete" },
      { name: "Barya-Barya Store", note: "barya is small change" },
      { name: "Tindahang Bayan", note: "the community's store" },
      { name: "Bili Na Store", note: "buy now" },
      { name: "Munting Tindahan", note: "munti means small" },
      { name: "Sulit Store", note: "sulit means worth the money" },
      { name: "Ligaya Store", note: "ligaya means joy" },
    ],
  },
  {
    id: "funny",
    title: "Funny and catchy",
    heading: "Funny sari-sari store names",
    intro: "A name people repeat to each other. It works best when the joke is about sari-sari life itself, so every customer is in on it.",
    names: [
      { name: "Pabili Po Store", note: "how every kid asks to buy something" },
      { name: "Chika Corner Store", note: "chika is gossip, and this is where it happens" },
      { name: "Bawal Utang Store", note: "no credit, said with a smile" },
      { name: "Barya Lang Po Store", note: "coins only, please" },
      { name: "Sukli King", note: "sukli is your change" },
      { name: "Tingi Queen" },
      { name: "Sari-Sorry Store", note: "for when the thing they want just ran out" },
      { name: "Store-y ng Buhay Ko", note: "the story of my life" },
      { name: "Snack Attack Store" },
      { name: "Kape't Kwentuhan Store", note: "coffee and chit-chat" },
      { name: "Load Muna Store", note: "load first" },
      { name: "Tambayan Store", note: "tambayan is the hangout spot" },
    ],
  },
  {
    id: "blessed",
    title: "Lucky and blessed",
    heading: "Lucky, blessed and religious sari-sari store names",
    intro: "Plenty of owners open with a blessing over the door. These are popular, which also means they are often taken nearby, so add your street or family name to make one yours.",
    names: [
      { name: "Biyaya Store", note: "biyaya means blessing" },
      { name: "Pagpapala Sari-Sari Store", note: "pagpapala means blessing or grace" },
      { name: "God's Grace Store" },
      { name: "Blessed Corner Store" },
      { name: "Masagana Store", note: "masagana means abundant" },
      { name: "Swerte Store", note: "swerte means luck" },
      { name: "Tagumpay Store", note: "tagumpay means success" },
      { name: "Pag-asa Store", note: "pag-asa means hope" },
      { name: "Grace & Faith Mini Store" },
      { name: "Bagong Simula Store", note: "a new beginning" },
      { name: "Emmanuel Store", note: "God with us" },
    ],
  },
  {
    id: "mini-mart",
    title: "Mini mart and modern",
    heading: "Mini mart and modern sari-sari store names",
    intro: "If the store has a glass counter, a chiller and an e-wallet QR code, a mini mart name tells customers you are a step up from a window with a grille.",
    names: [
      { name: "Corner Mart" },
      { name: "Daily Needs Mini Mart" },
      { name: "Quick Stop Store" },
      { name: "Barangay Mart" },
      { name: "Suki Mart", note: "suki is your regular customer" },
      { name: "Neighborhood Express" },
      { name: "One Stop Sari-Sari" },
      { name: "Tindahan Plus" },
      { name: "Everyday Mini Mart" },
      { name: "Bili & Go Store", note: "bili means buy" },
    ],
  },
  {
    id: "location",
    title: "Street and barangay",
    heading: "Sari-sari store names from your street or barangay",
    intro: "Tell people where you are. It helps neighbours give directions, and it helps new residents find you when they search on Facebook.",
    names: [
      { name: "Kanto Store", note: "kanto is the street corner" },
      { name: "Tabing-Daan Store", note: "by the roadside" },
      { name: "Looban Sari-Sari", note: "looban is the inner alley" },
      { name: "Sa Tapat Store", note: "the one across the street" },
      { name: "Purok Uno Store", note: "a purok is a zone of the barangay" },
      { name: "Labasan Store", note: "at the way out to the main road" },
      { name: "Gate 2 Store", note: "named for the subdivision gate" },
      { name: "Plaza Side Store" },
      { name: "Kapitbahay Store", note: "kapitbahay means neighbour" },
      { name: "Riverside Sari-Sari" },
    ],
  },
  {
    id: "plus",
    title: "Sari-sari plus something",
    heading: "Names for a sari-sari that sells something extra",
    intro: "Many stores draw as many customers with load, ice, rice or water as with the shelves. If that is what people come for, put it in the name.",
    names: [
      { name: "Load at Yelo Store", note: "load and ice" },
      { name: "Bigasan at Sari-Sari", note: "bigasan is a rice store" },
      { name: "Tubig at Paninda", note: "drinking water and goods" },
      { name: "Kape't Pandesal Store", note: "coffee and pandesal" },
      { name: "Yelo King", note: "yelo means ice" },
      { name: "Ice Candy Corner" },
      { name: "E-Load Express" },
      { name: "Gulay at Paninda", note: "vegetables and goods" },
      { name: "Itlog & More Store", note: "itlog means eggs" },
      { name: "Ulam at Paninda", note: "cooked viands and goods" },
    ],
  },
]

export const NAME_COUNT = NAME_GROUPS.reduce((n, g) => n + g.names.length, 0)

// What goes under the name on the tarpaulin. Searchers looking for a
// "sari sari store tarpaulin design" want the words as much as the layout.
export const TAGLINES: { line: string; note?: string }[] = [
  { line: "Kumpleto. Mura. Malapit.", note: "complete, cheap, close by" },
  { line: "Pabili na, suki!", note: "come buy, suki" },
  { line: "Lahat ng kailangan mo, isang tawid lang.", note: "everything you need, just across the street" },
  { line: "Tingi man o pakyaw, meron kami.", note: "by the piece or in bulk, we have it" },
  { line: "Ang tindahan ng buong kanto.", note: "the whole corner's store" },
  { line: "Your everyday needs, steps from home." },
  { line: "Bukas mula umaga hanggang gabi.", note: "open from morning until night" },
  { line: "Salamat, suki! Balik ka ha.", note: "thanks, suki, come back soon" },
]

// The small signs taped to the grille. Half the reason people search for
// "funny sari sari store" anything.
export const COUNTER_SIGNS: { line: string; note?: string }[] = [
  { line: "Bawal ang utang. Bukas, pwede na.", note: "no credit today, tomorrow yes, and tomorrow never comes" },
  { line: "Bilangin ang sukli bago umalis.", note: "count your change before you leave" },
  { line: "Pasensya na, walang barya.", note: "sorry, no small change" },
  { line: "Bawal ang tambay.", note: "no loitering" },
]
