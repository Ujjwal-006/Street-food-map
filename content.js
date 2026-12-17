/**
 * ============================================================================
 *  UJJWAL'S STREET-FOOD MAP — EASY-TO-EDIT CONTENT FILE
 * ============================================================================
 *
 *  HOW TO EDIT ANY TEXT ON THE SITE:
 *  1. Open this file (content.js) in any text editor (VS Code, Notepad, etc.).
 *  2. Change any text inside the quotes "..." below.
 *  3. Save the file and refresh index.html in your browser.
 *
 *  TIPS:
 *  - Keep quotes ("...") intact around text. If you need a quote inside text,
 *    use single quotes (') or write \" instead.
 *  - To reorder spots, move a { ... } block up or down in the `spots` list.
 *    The numbers (01–10) update automatically based on list order!
 *  - To update a pin's exact location, right-click the spot on Google Maps,
 *    click the coordinates (e.g. 21.1467, 79.0982) to copy them, and paste
 *    them into `lat` and `lng` below.
 * ============================================================================
 */

window.FOOD_MAP_CONTENT = {
  // --------------------------------------------------------------------------
  // 1. HEADER, HERO & GENERAL TEXT
  // --------------------------------------------------------------------------
  site: {
    pageTitle: "Ujjwal — Nagpur Street-Food Map",
    curatorName: "Ujjwal",
    city: "Nagpur",
    headerTagline: "Nagpur · Top 10",
    eyebrow: "Curated by Ujjwal",
    heroTitle: "Nagpur Street Food",
    heroSubtitle:
      "Ten essential stops across the Orange City—from dawn tarri poha to late-night khau galli—and exactly what to order at each.",
    heroMetaLeft: "10 Spots · Nagpur, IN",
    heroMetaRight: "Updated Guide",
    footerNote:
      "Handpicked by Ujjwal. Edit any text, dish, or pin in content.js.",
  },

  // --------------------------------------------------------------------------
  // 2. UI BUTTONS & SECTION LABELS (Edit these to change micro-copy)
  // --------------------------------------------------------------------------
  labels: {
    whatToOrder: "What to Order",
    menuCard: "Menu Card",
    menuNote: "Approx. street / online rates",
    timings: "Best Time",
    neighborhood: "Area",
    insiderTip: "Note",
    locateOnMap: "Locate on map",
    directions: "Directions",
    viewAllSpots: "Fit all 10",
    satelliteLabel: "Satellite",
    streetLabel: "Street",
    expandMap: "Expand map",
    collapseMap: "Minimize map",
    backToTop: "Top",
    offlineMapNotice:
      "Map tiles could not load (offline or blocked). Coordinates and all 10 spots remain available below.",
  },

  // --------------------------------------------------------------------------
  // 3. MAP DEFAULT VIEW (Nagpur center & zoom)
  // --------------------------------------------------------------------------
  map: {
    center: [21.1458, 79.082],
    defaultZoom: 13,
    focusZoom: 15,
    defaultMode: "satellite", // "satellite" or "street"
  },

  // --------------------------------------------------------------------------
  // 4. TOP 10 STREET-FOOD SPOTS IN NAGPUR
  // --------------------------------------------------------------------------
  spots: [
    {
      name: "Ramji Shyamji Pohewale",
      neighborhood: "Vivekanand Nagar · Chhatrapati Square",
      hours: "6:00 AM – 11:00 AM",
      price: "₹30 – ₹60",
      lat: 21.1135,
      lng: 79.0695,
      whatToOrder: "Tarri Poha with extra spicy black-chana tarri, crunchy sev, and fresh chopped onions",
      story:
        "Run by twin brothers and loved across South Nagpur, this morning ritual turns humble flattened rice into a fiery, glossy wake-up call before the city heat kicks in.",
      tip: "Arrive before 9:30 AM—the first fresh batches of tarri are the deepest and boldest.",
      menu: [
        { item: "Poha with Tarri", price: "₹40" },
        { item: "Poha without Tarri", price: "₹40" },
        { item: "Samosa", price: "Counter" },
      ],
    },
    {
      name: "Ram Bhandar",
      neighborhood: "Badkas Chowk · Mahal",
      hours: "7:00 AM – 9:30 PM",
      price: "₹40 – ₹100",
      lat: 21.1467,
      lng: 79.0982,
      whatToOrder: "Khasta Kachori, chunky potato Samosa, and morning Tarri Poha",
      story:
        "An old-city Mahal institution anchored near Badkas Chowk. Everything comes out blistered, crisp, and steeped in decades of local street-corner muscle memory.",
      tip: "Pair a hot samosa with a side cup of tarri and finish with their signature Banarasi Lassi.",
      menu: [
        { item: "Full Banarasi Lassi", price: "₹60" },
        { item: "Samosa / Kachori / Chaat", price: "₹20 – ₹50" },
        { item: "Idli / Dosa Variants", price: "₹75 – ₹135" },
        { item: "Sabudana Khichdi", price: "~₹75" },
        { item: "Farhadi Chiwada (250g)", price: "₹120" },
        { item: "Singada Sev (250g)", price: "₹130" },
      ],
    },
    {
      name: "Kasturchand Park Morning Stalls",
      neighborhood: "Civil Lines · KP Ground",
      hours: "6:00 AM – 9:30 AM",
      price: "₹25 – ₹50",
      lat: 21.1538,
      lng: 79.0833,
      whatToOrder: "Steaming plate of Tarri Poha followed by a cutting masala chai",
      story:
        "Right along the edge of historic Kasturchand Park, morning walkers and early commuters gather shoulder-to-shoulder for brisk, no-frills paper plates of poha.",
      tip: "Best experienced right after sunrise when the breeze is cool and the chai kettle never stops.",
      menu: [
        { item: "Tarri Poha (Half Plate)", price: "₹15" },
        { item: "Tarri Poha (Full Plate)", price: "₹25 – ₹30" },
        { item: "Roadside Masala Chai", price: "₹10 – ₹15" },
      ],
    },
    {
      name: "Dolly ki Tapri",
      neighborhood: "Near VCA Ground · Sadar",
      hours: "7:00 AM – 9:00 PM",
      price: "₹20 – ₹60",
      lat: 21.1633,
      lng: 79.0825,
      whatToOrder: "Adrak-Elaichi Special Chai & toasted Bun Maska",
      story:
        "Nagpur's most theatrical roadside tea stall. Beyond the viral pouring flair, the cardamom-ginger brew is genuinely rich, milky, and comforting.",
      tip: "Drop by mid-afternoon or late evening for shorter lines and an easy chat at the tapri.",
      menu: [
        { item: "Tapri Chai (Cup)", price: "₹7 – ₹10" },
        { item: "Maska Bun", price: "~₹35" },
        { item: "Flavoured Chai (Cafe Variant)", price: "₹20 – ₹55" },
      ],
    },
    {
      name: "Ramdeo Dairy",
      neighborhood: "Lokmat Square · Dhantoli",
      hours: "9:00 AM – 10:00 PM",
      price: "₹50 – ₹120",
      lat: 21.1375,
      lng: 79.0835,
      whatToOrder: "Crushed Chole Samosa drowned in spicy chickpea gravy & cold Malai Lassi",
      story:
        "A beloved Dhantoli landmark where crisp samosas are smashed open and ladled generously with tangy chole—equal parts comfort food and spice rush.",
      tip: "Order the lassi alongside your chole samosa; the contrast cools the palate immediately.",
      menu: [
        { item: "Pani Puri (Plate)", price: "~₹30" },
        { item: "Samosa / Samosa Chaat", price: "₹20 – ₹50" },
        { item: "Chole Plate / Chole Samosa", price: "₹50 – ₹90" },
        { item: "Dairy Lassi / Buttermilk", price: "₹40 – ₹80" },
      ],
    },
    {
      name: "Sarafa Bazaar Khau Galli",
      neighborhood: "Itwari · Old City",
      hours: "7:30 PM – 11:30 PM",
      price: "₹60 – ₹180",
      lat: 21.1502,
      lng: 79.1055,
      whatToOrder: "Butter-laden Pav Bhaji, crisp Ragda Pattice & Matka Kulfi",
      story:
        "Once the jewellery lanes shutter for the evening, Itwari transforms into Nagpur's classic night-time food street, glowing with tawa sizzles and clinking spoons.",
      tip: "Come hungry with friends and split three or four stalls rather than filling up at the first cart.",
      menu: [
        { item: "Matka / Paan Kulfi", price: "₹25 – ₹60" },
        { item: "Chaat / Ragda Pattice / Pani Puri", price: "₹30 – ₹60" },
        { item: "Hot Jalebi & Rabdi", price: "₹40 – ₹80" },
        { item: "Street Pav Bhaji", price: "₹80 – ₹130" },
        { item: "Veg / Saoji / Zunka Bhakar Thali", price: "₹80 – ₹150" },
      ],
    },
    {
      name: "Shankar Saoji Bhojanalaya",
      neighborhood: "Gandhibagh",
      hours: "12:00 PM – 3:30 PM, 7:00 PM – 10:30 PM",
      price: "₹150 – ₹350",
      lat: 21.1506,
      lng: 79.1034,
      whatToOrder: "Authentic Mutton or Chicken Saoji with warm Bhakri & Patodi Rassa",
      story:
        "No Nagpur food map is complete without Saoji. Expect dark, aromatic, pepper-forward gravy built from roasted whole spices—intense, unapologetic, and unforgettable.",
      tip: "Respect the spice level here; ask for extra roti or steamed rice to balance the rassa.",
      menu: [
        { item: "Mutton Saoji Rassa", price: "₹290" },
        { item: "Mutton Saoji Dry (6 pcs)", price: "₹425" },
        { item: "Mutton Saoji Handi", price: "₹600" },
        { item: "Chicken Gaorani Rassa", price: "₹440" },
        { item: "Patodi Rassa", price: "₹150 – ₹220" },
        { item: "Anda Curry Fry", price: "₹160" },
        { item: "Tawa Roti / Steamed Rice", price: "₹12 – ₹20 / ₹90" },
      ],
    },
    {
      name: "Preeti's Corner",
      neighborhood: "Shankar Nagar · WHC Road",
      hours: "7:30 AM – 7:00 PM",
      price: "₹40 – ₹100",
      lat: 21.1359,
      lng: 79.0605,
      whatToOrder: "Samosa / Kachori Chole Chaat & Ragda Patties",
      story:
        "A long-standing Shankar Nagar / Dharampeth corner where piping-hot batches of samosas and kachoris are topped with spicy chole and bright chutneys.",
      tip: "Best for morning and afternoon batches while everything is fresh out of the kadhai.",
      menu: [
        { item: "Samosa Sada (2 pcs)", price: "₹40 – ₹55" },
        { item: "Kachori Sada (2 pcs)", price: "₹40 – ₹55" },
        { item: "Kachori with Samosa (Mix)", price: "₹40 – ₹55" },
        { item: "Ragda Patties", price: "₹60 – ₹80" },
        { item: "Samosa / Kachori Chole Chaat", price: "₹70 – ₹90" },
      ],
    },
    {
      name: "Bajaj Nagar & VNIT Road Stalls",
      neighborhood: "Bajaj Nagar · VNIT Gate Stretch",
      hours: "4:00 PM – 10:30 PM",
      price: "₹30 – ₹110",
      lat: 21.1258,
      lng: 79.0575,
      whatToOrder: "Golden Sabudana Vada with peanut curd chutney & spicy Pani Puri",
      story:
        "Fueled by VNIT students and evening strollers, this leafy stretch packs crisp vadas, snappy golgappas, and griddled street sandwiches within a short walk.",
      tip: "Park at one end and walk the stretch—half the fun is snack-hopping from cart to cart.",
      menu: [
        { item: "Sabudana Vada (Ghugre)", price: "₹50 – ₹70" },
        { item: "Sabudana Khichdi", price: "₹50 – ₹60" },
        { item: "Batata Vada / Vada Pav", price: "₹40 – ₹50" },
        { item: "Pani Puri (Swadist Panipuri)", price: "₹40 – ₹70" },
        { item: "Sukhi / Masala Sev Puri", price: "₹60 – ₹70" },
        { item: "Dahi Puri / Ragda Patties", price: "₹70 – ₹90" },
      ],
    },
    {
      name: "Jaripatka Market Chaat Lane",
      neighborhood: "Jaripatka · North Nagpur",
      hours: "9:00 AM – 10:00 PM",
      price: "₹40 – ₹120",
      lat: 21.1821,
      lng: 79.086,
      whatToOrder: "Crisp Sindhi Dal Pakwan (morning) & Marwadi Dahi Kachori (evening)",
      story:
        "North Nagpur's bustling market lane brings together Sindhi and Marwadi street classics—from flaky morning pakwan to sweet-and-fiery evening kachori chaat.",
      tip: "Visit before 11:00 AM for Dal Pakwan, or return after 6:00 PM when the chaat carts light up.",
      menu: [
        { item: "Sindhi Dal Pakwan", price: "₹30 – ₹40" },
        { item: "Dal / Pyaaz Kachori (Single)", price: "₹15 – ₹25" },
        { item: "Dahi Kachori Chaat", price: "₹35 – ₹50" },
        { item: "Pani Puri / Golgappe", price: "₹20 – ₹30" },
        { item: "Mix / Sev Papdi / Dahi Puri", price: "₹40 – ₹60" },
        { item: "Chole Bhature / Kulche", price: "₹60 – ₹90" },
      ],
    },
  ],
};
