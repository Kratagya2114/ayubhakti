/*
 * Ayubhakti store data.
 * ---------------------------------------------------------------
 * Everything the store shows comes from this one file.
 * To add your real products later, edit the `products` array
 * (and add any new herbs to `ingredients`). No other file needs to change.
 *
 * IMPORTANT: all products, prices, batch reports, licence numbers and
 * vaidya profiles below are DEMO PLACEHOLDERS. Replace them with your
 * real, verified information before launching. Have your vaidya review
 * every historical and therapeutic statement.
 */
window.AYU = {
  site: {
    name: "Ayubhakti",
    sanskrit: "आयुभक्ति",
    tagline: "Devotion to Life",
    demoMode: true, // shows the "demo store" ribbon; set to false at launch
    email: "care@ayubhakti.example",
    phone: "+91 00000 00000",
    address: "Ayubhakti Pharmacy, [Your address], India",
    licence: "AYUSH Mfg. Licence No. [TO BE ADDED]",
    gmp: "GMP Certificate No. [TO BE ADDED]",
    fssai: "FSSAI Lic. No. [TO BE ADDED]",
    freeShippingAbove: 999,
    shipping: { standard: 60, express: 120 },
    codFee: 40,
  },

  coupons: { AYU10: 0.1, PRANA15: 0.15 },

  categories: ["Rasayana", "Churna", "Vati", "Drops", "Resin"],
  concerns: ["Immunity", "Stress", "Vitality", "Memory", "Digestion", "Joints", "Heart", "Skin"],

  /* ---------------------------------------------------------------
   * Ingredient library — the "deep history" shown on product pages.
   * ------------------------------------------------------------- */
  ingredients: {
    ashwagandha: {
      name: "Ashwagandha", sanskrit: "अश्वगन्धा", latin: "Withania somnifera",
      part: "Root", region: "Neemuch, Madhya Pradesh", hue: "#8a5a2b",
      rasa: "Bitter, Astringent", guna: "Light, Unctuous", virya: "Heating", vipaka: "Sweet",
      dosha: "Balances Vata & Kapha",
      history: [
        `Ashwagandha means "the smell of a horse" — a name given for the earthy scent of its fresh root and for the stallion-like strength it was believed to bestow. For more than two thousand years it has stood at the heart of Rasayana, the branch of Ayurveda devoted to rejuvenation and long life.`,
        `The Charaka Samhita places Ashwagandha among the Balya herbs that build strength and the Brimhaniya herbs that nourish the body's tissues. Sushruta prescribed it for the emaciated and the convalescent, and the Bhavaprakasha of the sixteenth century praised it for steadying the mind and restoring vigour in old age.`,
        `Traditionally grown in the dry soils of Madhya Pradesh and Rajasthan, the root is lifted in winter, once the berries have ripened to red. Classical practice called for the powdered root to be taken with warm milk and ghee at night, a ritual many Indian families still keep.`,
      ],
      timeline: [
        ["c. 6th c. BCE (traditional)", "Sushruta prescribes it for wasting and recovery"],
        ["c. 2nd c. BCE", "Charaka lists it among the strength-giving Balya herbs"],
        ["16th c. CE", "Bhavaprakasha Nighantu records its properties in detail"],
        ["Today", "One of the most widely studied adaptogens in the world"],
      ],
      uses: ["Strength & stamina", "Calm, restful sleep", "Healthy ageing"],
    },
    shatavari: {
      name: "Shatavari", sanskrit: "शतावरी", latin: "Asparagus racemosus",
      part: "Tuberous root", region: "Sub-Himalayan foothills", hue: "#b07a4f",
      rasa: "Sweet, Bitter", guna: "Heavy, Unctuous", virya: "Cooling", vipaka: "Sweet",
      dosha: "Balances Vata & Pitta",
      history: [
        `Shatavari is often translated as "she who has a hundred roots", after the cluster of slender tubers that sustain the plant. It has been revered for millennia as the great nourisher, a herb of the moon: cooling, moistening and deeply restorative.`,
        `Charaka names it Atirasa and counts it among the Vayahsthapana herbs, the ten plants said to hold back the advance of age. Classical physicians gave it in milk decoctions to support women through every stage of life and to soothe heat in the body.`,
        `The roots are dug after the monsoon, peeled by hand and dried in shade so that their sweet, mucilaginous quality is kept. That slow, careful processing is the difference between an ordinary powder and a true Rasayana.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Charaka lists 'Atirasa' among age-sustaining herbs"],
        ["7th c. CE", "Vagbhata includes it in nourishing ghee preparations"],
        ["Today", "A cornerstone of women's wellness formulas"],
      ],
      uses: ["Nourishment & vitality", "Women's wellness", "Cooling for excess heat"],
    },
    pippali: {
      name: "Pippali", sanskrit: "पिप्पली", latin: "Piper longum",
      part: "Fruit spike", region: "Western Ghats, Kerala", hue: "#5a3a22",
      rasa: "Pungent", guna: "Light, Unctuous, Sharp", virya: "Mildly heating", vipaka: "Sweet",
      dosha: "Balances Vata & Kapha",
      history: [
        `Long pepper, Pippali, is one of the oldest spices in recorded trade. The very word "pepper" travelled from the Sanskrit pippali through Greek peperi and Latin piper into the languages of Europe.`,
        `Greek physicians knew it as an Indian remedy, and the Roman writer Pliny noted that long pepper sold for more than black pepper in the markets of Rome. In India, Charaka described a Pippali Rasayana in which the dose of fruit was slowly raised and then lowered over many days.`,
        `Ayurveda prizes Pippali as a Yogavahi, a carrier that awakens the digestive fire and helps the body absorb the herbs it is given alongside. That is why it appears quietly in so many classical formulas.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Charaka describes the graded Pippali Rasayana"],
        ["1st c. CE", "Pliny records its high price in Roman markets"],
        ["Today", "Valued as a natural bio-enhancer in formulations"],
      ],
      uses: ["Digestive fire (Agni)", "Respiratory comfort", "Carrier for other herbs"],
    },
    brahmi: {
      name: "Brahmi", sanskrit: "ब्राह्मी", latin: "Bacopa monnieri",
      part: "Whole herb", region: "Wetlands of Bengal & Kerala", hue: "#3c6e47",
      rasa: "Bitter, Astringent", guna: "Light", virya: "Cooling", vipaka: "Sweet",
      dosha: "Balances all three doshas",
      history: [
        `Brahmi takes its name from Brahma, the creator, and from Brahman, the universal consciousness. For centuries it was the herb of scholars: students of the Vedas are said to have taken it to help them memorise thousands of verses passed down by word of mouth.`,
        `The Charaka Samhita describes Brahmi Rasayana and praises the Medhya herbs that sharpen intellect, memory and concentration. Later texts such as the Bhavaprakasha continued to recommend it for clarity of mind and a calm nervous system.`,
        `This creeping herb loves water and grows in the marshes and riverbanks of India. It is gathered whole when lush and green, then shade-dried to protect its delicate constituents.`,
      ],
      timeline: [
        ["Vedic era", "Associated with learning and recitation of the Vedas"],
        ["c. 2nd c. BCE", "Charaka describes Brahmi Rasayana for the mind"],
        ["16th c. CE", "Bhavaprakasha recommends it for memory and calm"],
      ],
      uses: ["Memory & focus", "Calm mind", "Restful sleep"],
    },
    shankhpushpi: {
      name: "Shankhpushpi", sanskrit: "शङ्खपुष्पी", latin: "Convolvulus pluricaulis",
      part: "Whole herb", region: "Plains of Rajasthan & Gujarat", hue: "#6b7fb0",
      rasa: "Astringent, Bitter", guna: "Unctuous, Slimy", virya: "Cooling", vipaka: "Sweet",
      dosha: "Balances Vata & Pitta",
      history: [
        `Shankhpushpi is named for its small flowers, shaped like the shankha, the sacred conch blown at the start of every temple ritual. In Indian thought the conch's sound clears the mind, and this little flower was believed to do the same.`,
        `It is one of the four Medhya Rasayanas named by Charaka, alongside Mandukaparni, Yashtimadhu and Guduchi, herbs singled out above all others for nourishing the intellect.`,
        `Shankhpushpi grows low across the sandy plains of north-western India. It is harvested in flower, when tradition holds its potency is highest.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Named by Charaka among the four Medhya Rasayanas"],
        ["Medieval era", "Used in nervine syrups and ghee preparations"],
        ["Today", "A favourite herb for students and quiet minds"],
      ],
      uses: ["Intellect & learning", "Stress relief", "Sound sleep"],
    },
    yashtimadhu: {
      name: "Yashtimadhu", sanskrit: "यष्टिमधु", latin: "Glycyrrhiza glabra",
      part: "Root", region: "Punjab & Jammu", hue: "#a8743a",
      rasa: "Sweet", guna: "Heavy, Unctuous", virya: "Cooling", vipaka: "Sweet",
      dosha: "Balances Vata & Pitta",
      history: [
        `Yashtimadhu means "honey stick". Licorice root is one of humanity's oldest medicines: it was found among the treasures buried with the Egyptian pharaoh Tutankhamun, and it was known in ancient China, Greece and India alike.`,
        `Charaka named Yashtimadhu one of the four Medhya Rasayanas and also prized it as a Jivaniya herb that sustains life. It was given with milk to soothe the throat, cool the stomach and refresh the mind.`,
        `Its gentle sweetness balances sharper herbs, which is why Ayurvedic physicians have long added it to formulas to harmonise them.`,
      ],
      timeline: [
        ["c. 14th c. BCE", "Licorice placed in Tutankhamun's tomb in Egypt"],
        ["c. 2nd c. BCE", "Charaka names it among the Medhya Rasayanas"],
        ["Today", "Valued worldwide for throat and digestive comfort"],
      ],
      uses: ["Soothing throat & stomach", "Mental clarity", "Harmonising formulas"],
    },
    amalaki: {
      name: "Amalaki", sanskrit: "आमलकी", latin: "Phyllanthus emblica",
      part: "Fruit", region: "Pratapgarh, Uttar Pradesh", hue: "#7d9a3a",
      rasa: "All tastes except salty (mainly sour)", guna: "Heavy, Dry", virya: "Cooling", vipaka: "Sweet",
      dosha: "Balances all three doshas",
      history: [
        `Amalaki, the Indian gooseberry, is called Dhatri, "the nurse", because it is said to care for the body as a mother cares for a child. The Charaka Samhita calls it the best of all herbs for sustaining youth.`,
        `It is the heart of Chyawanprash. Legend tells of the aged sage Chyavana, whose youth was restored by the Ashvini Kumaras, physicians to the gods, with a jam made from Amalaki and dozens of other herbs.`,
        `The amla tree is sacred in Hindu tradition and worshipped on Amalaki Ekadashi. Its fruit is picked in winter, when it is most potent, and processed fresh so its natural vitality is not lost.`,
      ],
      timeline: [
        ["Vedic legend", "Sage Chyavana rejuvenated by the Ashvini Kumaras"],
        ["c. 2nd c. BCE", "Charaka calls it the foremost age-sustaining herb"],
        ["Today", "One of nature's richest sources of Vitamin C"],
      ],
      uses: ["Rejuvenation", "Immunity", "Hair, skin & eyes"],
    },
    haritaki: {
      name: "Haritaki", sanskrit: "हरीतकी", latin: "Terminalia chebula",
      part: "Fruit", region: "Central India forests", hue: "#8c6a2a",
      rasa: "All tastes except salty (mainly astringent)", guna: "Light, Dry", virya: "Heating", vipaka: "Sweet",
      dosha: "Balances all three doshas",
      history: [
        `Haritaki is known as Abhaya, "the fearless", and the Bhavaprakasha compares it to a mother, saying that a mother may sometimes be angry with her child, but Haritaki never harms the one who takes it.`,
        `Its reverence crossed the Himalayas. In Tibetan tradition the Medicine Buddha is shown holding a Haritaki fruit in his right hand, a symbol of healing for all beings.`,
        `One of the three fruits of Triphala, it gently cleanses and tones the digestive tract. Physicians taught that it should be taken differently with each season: with salt in the rains, with sugar in autumn, with ginger in early winter.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Charaka praises it among Rasayana herbs"],
        ["7th c. CE onward", "Becomes the 'king of medicines' in Tibetan medicine"],
        ["16th c. CE", "Bhavaprakasha compares it to a caring mother"],
      ],
      uses: ["Gentle detox", "Digestive regularity", "Seasonal balance"],
    },
    bibhitaki: {
      name: "Bibhitaki", sanskrit: "बिभीतकी", latin: "Terminalia bellirica",
      part: "Fruit", region: "Deccan forests", hue: "#6e5a3a",
      rasa: "Astringent", guna: "Light, Dry", virya: "Heating", vipaka: "Sweet",
      dosha: "Balances Kapha especially",
      history: [
        `Bibhitaki means "the one who keeps disease away". Its nuts carry an extraordinary history: the dice of the Rig Veda's famous Gambler's Hymn were made from them, making Bibhitaki one of the earliest plants named in Indian literature.`,
        `In Ayurveda it is the third fruit of Triphala, especially valued for clearing excess Kapha from the respiratory passages and supporting healthy eyes and hair.`,
        `The fruits fall naturally in winter and are collected from the forest floor by tribal communities, who have harvested them sustainably for generations.`,
      ],
      timeline: [
        ["c. 1500–1200 BCE", "Its nuts used as dice in the Rig Veda's hymn 10.34"],
        ["c. 2nd c. BCE", "Recorded in the Charaka Samhita"],
        ["Today", "Wild-harvested by forest communities"],
      ],
      uses: ["Respiratory clarity", "Eyes & hair", "Part of Triphala"],
    },
    guduchi: {
      name: "Guduchi", sanskrit: "गुडूची", latin: "Tinospora cordifolia",
      part: "Stem", region: "Neem-grown vines of Gujarat", hue: "#4f7a3a",
      rasa: "Bitter, Astringent", guna: "Heavy, Unctuous", virya: "Heating", vipaka: "Sweet",
      dosha: "Balances all three doshas",
      history: [
        `Guduchi is called Amrita, "the nectar of immortality". A story told in the Ramayana tradition says that when Indra sprinkled nectar to revive the fallen monkey warriors, Guduchi sprang up wherever the drops touched the earth.`,
        `Charaka places it among the Vayahsthapana herbs that sustain youth and names its juice as one of the four Medhya Rasayanas. Through the ages it has been the first herb a vaidya reached for to strengthen the body's natural defences.`,
        `Tradition holds that Guduchi climbing on a Neem tree is the most potent, since it takes on some of Neem's bitter, purifying nature. We source it accordingly.`,
      ],
      timeline: [
        ["Epic era", "Legend of nectar falling from Indra's hand"],
        ["c. 2nd c. BCE", "Charaka lists it as age-sustaining and Medhya"],
        ["Today", "Recognised as a key immunity herb by AYUSH"],
      ],
      uses: ["Natural immunity", "Healthy metabolism", "Rejuvenation"],
    },
    tulsi: {
      name: "Tulsi", sanskrit: "तुलसी", latin: "Ocimum tenuiflorum",
      part: "Leaf", region: "Temple gardens of Vrindavan", hue: "#5f8a3f",
      rasa: "Pungent, Bitter", guna: "Light, Dry", virya: "Heating", vipaka: "Pungent",
      dosha: "Balances Vata & Kapha",
      history: [
        `Tulsi, Holy Basil, is called "the incomparable one". For thousands of years it has grown in a raised altar in the courtyard of Indian homes and been worshipped each morning, a living symbol of purity and devotion.`,
        `The Charaka Samhita refers to it as Surasa and recommends it for cough, breathlessness and fevers. The Puranas describe Tulsi as dear to Lord Vishnu, and no worship of Krishna is complete without its leaves.`,
        `Its aroma was believed to purify the air around the home. We gather leaves at dawn from gardens where Tulsi is grown with reverence, never by force.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Charaka describes 'Surasa' for respiratory health"],
        ["Puranic era", "Sanctified in the Padma Purana as dear to Vishnu"],
        ["Today", "Grown in millions of Indian homes"],
      ],
      uses: ["Respiratory health", "Stress resilience", "Seasonal wellness"],
    },
    shunthi: {
      name: "Shunthi", sanskrit: "शुण्ठी", latin: "Zingiber officinale (dried)",
      part: "Dried rhizome", region: "Kochi, Kerala", hue: "#c49a5a",
      rasa: "Pungent", guna: "Light, Unctuous", virya: "Heating", vipaka: "Sweet",
      dosha: "Balances Vata & Kapha",
      history: [
        `Dry ginger is honoured in Ayurveda as Vishwabheshaja, "the universal medicine". Few herbs appear in more classical formulas.`,
        `From the ports of Malabar, ginger travelled with Arab and Roman traders to the Mediterranean, where it became one of the most sought-after spices of the ancient world.`,
        `Ayurveda distinguishes fresh ginger (Ardraka) from dried (Shunthi). Drying concentrates its warmth, making Shunthi ideal for kindling digestion and easing stiffness of the joints.`,
      ],
      timeline: [
        ["Ancient era", "Exported from Malabar to Rome and Arabia"],
        ["c. 2nd c. BCE", "Charaka uses it widely across formulations"],
        ["Today", "Present in more Ayurvedic formulas than almost any herb"],
      ],
      uses: ["Digestion", "Joint comfort", "Warming circulation"],
    },
    haridra: {
      name: "Haridra", sanskrit: "हरिद्रा", latin: "Curcuma longa",
      part: "Rhizome", region: "Erode, Tamil Nadu", hue: "#d99a1a",
      rasa: "Bitter, Pungent", guna: "Light, Dry", virya: "Heating", vipaka: "Pungent",
      dosha: "Balances all three doshas",
      history: [
        `Haridra, turmeric, glows at the centre of Indian life: it anoints the bride and groom before the wedding, colours the sacred thread and marks auspicious beginnings.`,
        `Charaka lists it among the herbs that cleanse the skin and among those that relieve itching. When Marco Polo visited in the thirteenth century, he described it as a plant with the qualities of saffron.`,
        `We use whole rhizomes from Erode, long known as the turmeric city of India, boiled and sun-dried by the traditional method before being stone-ground.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Charaka lists it as skin-cleansing (Kushthaghna)"],
        ["13th c. CE", "Marco Polo compares it to saffron"],
        ["Today", "Curcumin is among the most researched natural compounds"],
      ],
      uses: ["Skin health", "Joint comfort", "Immunity"],
    },
    arjuna: {
      name: "Arjuna", sanskrit: "अर्जुन", latin: "Terminalia arjuna",
      part: "Bark", region: "Riverbanks of Chhattisgarh", hue: "#8a3b2a",
      rasa: "Astringent", guna: "Light, Dry", virya: "Cooling", vipaka: "Pungent",
      dosha: "Balances Kapha & Pitta",
      history: [
        `The Arjuna tree shares its name with the great archer of the Mahabharata, a symbol of courage and a protective heart. Its tall white trunk lines the rivers of central India.`,
        `Vagbhata recommended Arjuna for the heart, and the Chakradatta of the eleventh century describes Arjuna Ksheerapaka, a decoction of the bark boiled in milk, a preparation still made today.`,
        `The bark is peeled carefully from mature trees without girdling them, so each tree keeps growing and can be harvested again in years to come.`,
      ],
      timeline: [
        ["7th c. CE", "Vagbhata recommends it for heart health"],
        ["11th c. CE", "Chakradatta records Arjuna Ksheerapaka"],
        ["Today", "Widely studied for cardiovascular support"],
      ],
      uses: ["Heart health", "Healthy circulation", "Strength of the chest"],
    },
    shilajit: {
      name: "Shilajit", sanskrit: "शिलाजतु", latin: "Asphaltum punjabianum",
      part: "Mineral pitch", region: "Himalayas, above 4,000 m", hue: "#2a2420",
      rasa: "Bitter, Pungent", guna: "Heavy", virya: "Mildly heating", vipaka: "Pungent",
      dosha: "Balances all three doshas",
      history: [
        `Shilajatu means "born of the rock". The Charaka Samhita describes how, in the heat of summer, the sun warms the rocks of the high Himalaya until they ooze a dark, resinous pitch, the essence of the mountains.`,
        `Charaka devotes a whole section of his chapter on Rasayana to Shilajatu and says there is hardly any curable condition that it cannot help when used correctly. It was given to restore strength, stamina and the vigour of youth.`,
        `Raw Shilajit must be purified before use. We follow the classical Shodhana process: dissolving it in herbal decoctions, filtering and sun-drying it repeatedly over many weeks.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Charaka describes Shilajatu Rasayana in detail"],
        ["13th c. CE", "Rasa texts refine its purification (Shodhana)"],
        ["Today", "Prized worldwide; purity testing is essential"],
      ],
      uses: ["Stamina & strength", "Vitality", "Healthy ageing"],
    },
    neem: {
      name: "Neem", sanskrit: "निम्ब", latin: "Azadirachta indica",
      part: "Leaf & bark", region: "Village groves of Uttar Pradesh", hue: "#4f6b2a",
      rasa: "Bitter, Astringent", guna: "Light, Dry", virya: "Cooling", vipaka: "Pungent",
      dosha: "Balances Pitta & Kapha",
      history: [
        `Neem is called Sarva Roga Nivarini, "the healer of all ailments", and Arishta, "the reliever of sickness". Persian travellers named it Azad Darakht-i-Hind, "the free tree of India", from which its botanical name comes.`,
        `Every spring, on Gudi Padwa and Ugadi, families eat tender Neem leaves mixed with jaggery: a reminder that life brings bitter and sweet together, and a traditional cleanse at the change of season.`,
        `Classical texts list Neem among the finest herbs for purifying the blood and keeping the skin clear. A Neem tree beside the house was believed to protect the whole family.`,
      ],
      timeline: [
        ["c. 2nd c. BCE", "Recorded in the Charaka Samhita for skin and blood"],
        ["Medieval era", "Named 'the free tree of India' by Persian travellers"],
        ["Today", "Used around the world in skin and oral care"],
      ],
      uses: ["Clear skin", "Blood purification", "Seasonal cleanse"],
    },
    guggulu: {
      name: "Guggulu", sanskrit: "गुग्गुलु", latin: "Commiphora wightii",
      part: "Gum resin", region: "Kutch, Gujarat", hue: "#7a5a32",
      rasa: "Bitter, Pungent, Astringent", guna: "Light, Unctuous", virya: "Heating", vipaka: "Pungent",
      dosha: "Balances all three doshas",
      history: [
        `The fragrant resin of Guggulu is mentioned in the Atharva Veda, where its smoke is said to drive away disease. It has been burned in temples and homes as sacred incense for thousands of years.`,
        `Sushruta described its power to reduce excess Meda (fat tissue), and classical physicians built a whole family of tablets around it. Yogaraja Guggulu, recorded in the Sharangadhara Samhita, remains one of the most trusted formulas for joints.`,
        `Guggulu is now a protected species. We source only from cultivated plantations in Kutch, where resin is tapped sustainably so the shrubs survive.`,
      ],
      timeline: [
        ["c. 1200–1000 BCE", "Atharva Veda praises its disease-dispelling smoke"],
        ["c. 6th c. BCE (traditional)", "Sushruta uses it for excess fat tissue"],
        ["13th–14th c. CE", "Sharangadhara Samhita records Guggulu formulas"],
      ],
      uses: ["Joint mobility", "Healthy metabolism", "Purification"],
    },
  },

  /* ---------------------------------------------------------------
   * Products. `story` is the text that types itself out and is read
   * aloud on the product page.
   * ------------------------------------------------------------- */
  products: [
    {
      id: "p1", slug: "ashwagandha-bala-rasayana", name: "Ashwagandha Bala Rasayana", sanskritName: "अश्वगन्धा रसायन",
      category: "Rasayana", form: "bottle", concerns: ["Stress", "Vitality"],
      price: 649, mrp: 799, size: "60 vegetarian capsules", rating: 4.8, reviews: 412, stock: 34,
      color: "#7a2a1d", featured: true, batch: "AYB-ASH-2611",
      ingredients: [["ashwagandha", "400 mg"], ["shatavari", "75 mg"], ["pippali", "25 mg"]],
      short: "Full-spectrum Ashwagandha root, prepared the classical way, for calm strength and restful sleep.",
      story: `For centuries, the warriors and scholars of India turned to one root when their strength was spent: Ashwagandha. Our Bala Rasayana honours that tradition. We use only the root, never the leaf, harvested in winter from the dry fields of Neemuch, where the plant grows strongest. Each batch is gently processed in milk, a classical purification step known as Shodhana, before being blended with Shatavari to nourish and Pippali to help the body absorb it. The result is a Rasayana that steadies a restless mind, supports deep and peaceful sleep, and rebuilds strength day by day. Take it with warm milk at night, just as the ancient physicians advised.`,
      howToUse: "1–2 capsules twice daily after meals with warm milk or water, or as directed by your physician.",
      classical: { ref: "Charaka Samhita · Sutrasthana 4", note: "Ashwagandha is listed among the Balya Mahakashaya, the group of ten strength-promoting herbs." },
    },
    {
      id: "p2", slug: "brahmi-medhya-vati", name: "Brahmi Medhya Vati", sanskritName: "ब्राह्मी मेध्य वटी",
      category: "Vati", form: "bottle", concerns: ["Memory", "Stress"],
      price: 549, mrp: 649, size: "90 tablets", rating: 4.7, reviews: 268, stock: 52,
      color: "#2d5240", featured: true, batch: "AYB-BRH-2610",
      ingredients: [["brahmi", "250 mg"], ["shankhpushpi", "150 mg"], ["yashtimadhu", "100 mg"]],
      short: "Three of Charaka's revered Medhya herbs for memory, focus and a calm, clear mind.",
      story: `In the forest schools of ancient India, students memorised entire Vedas without a single written page. Tradition says they were helped by Brahmi, the herb named after the creator himself. Brahmi Medhya Vati brings together three of the herbs Charaka praised for nourishing the intellect. Brahmi, gathered whole from clean wetlands, sharpens memory and concentration. Shankhpushpi, the conch flower, soothes an anxious mind. Yashtimadhu, the honey stick, harmonises the blend and keeps it gentle. Pressed into small tablets using a traditional decoction method, this Vati is made for students, thinkers and anyone who wants a mind that is both alert and at peace.`,
      howToUse: "2 tablets twice daily with water or milk, preferably in the morning and evening.",
      classical: { ref: "Charaka Samhita · Chikitsasthana 1.3", note: "Describes the Medhya Rasayanas, herbs specifically used to nourish intellect and memory." },
    },
    {
      id: "p3", slug: "triphala-churna", name: "Triphala Churna", sanskritName: "त्रिफला चूर्ण",
      category: "Churna", form: "jar", concerns: ["Digestion"],
      price: 299, mrp: 349, size: "200 g", rating: 4.9, reviews: 731, stock: 80,
      color: "#6b4a1f", featured: true, batch: "AYB-TRI-2609",
      ingredients: [["amalaki", "1 part"], ["haritaki", "1 part"], ["bibhitaki", "1 part"]],
      short: "The legendary three-fruit formula for gentle cleansing and daily digestive balance.",
      story: `If Ayurveda had to choose a single formula to give to everyone, many vaidyas say it would be Triphala. Its name simply means "three fruits": Amalaki, the nurse; Haritaki, the fearless mother; and Bibhitaki, the one who keeps disease away. Alone, each fruit is powerful. Together, in equal parts, they balance all three doshas and gently cleanse the body without harshness. Our fruits are wild-harvested in winter, de-seeded by hand, sun-dried and stone-ground into a fine, fragrant powder with nothing added. Take a spoonful in warm water before bed and wake to lightness, just as countless generations have done before you.`,
      howToUse: "½ to 1 teaspoon with warm water at bedtime, or as directed by your physician.",
      classical: { ref: "Charaka Samhita · Chikitsasthana 1", note: "Triphala is described as a Rasayana when taken regularly over time." },
    },
    {
      id: "p4", slug: "royal-chyawanprash", name: "Royal Chyawanprash", sanskritName: "च्यवनप्राश",
      category: "Rasayana", form: "jar", concerns: ["Immunity", "Vitality"],
      price: 899, mrp: 1099, size: "1 kg", rating: 4.8, reviews: 954, stock: 40,
      color: "#4a1d14", featured: true, batch: "AYB-CHY-2611",
      ingredients: [["amalaki", "Base (fresh fruit)"], ["ashwagandha", "Root"], ["guduchi", "Stem"], ["shatavari", "Root"], ["pippali", "Fruit"]],
      short: "The classical jam of youth, slow-cooked from fresh Amalaki and over 40 herbs in pure ghee.",
      story: `Long ago, the aged sage Chyavana prayed for his lost youth. The Ashvini Kumaras, physicians to the gods, prepared for him a dark, fragrant jam of Amalaki and dozens of herbs, and he rose renewed. This was the first Chyawanprash. Our Royal Chyawanprash follows the recipe recorded in the Charaka Samhita. Fresh winter Amalaki is steamed, pulped and slow-cooked in copper vessels with cow's ghee, sesame oil, honey and more than forty herbs, including Ashwagandha, Guduchi and Shatavari. No shortcuts, no synthetic colours, no preservatives. A spoonful each morning strengthens the body's defences through every season, for children and elders alike.`,
      howToUse: "1–2 teaspoons daily on an empty stomach, followed by warm milk. Children: half the adult dose.",
      classical: { ref: "Charaka Samhita · Chikitsasthana 1.1", note: "The original Chyavanaprasha formula, given as the foremost Rasayana." },
    },
    {
      id: "p5", slug: "tulsi-guduchi-drops", name: "Tulsi Guduchi Raksha Drops", sanskritName: "तुलसी गुडूची",
      category: "Drops", form: "dropper", concerns: ["Immunity"],
      price: 349, mrp: 399, size: "30 ml", rating: 4.6, reviews: 189, stock: 65,
      color: "#3c6e47", batch: "AYB-TGD-2610",
      ingredients: [["tulsi", "40%"], ["guduchi", "40%"], ["shunthi", "20%"]],
      short: "A concentrated extract of Holy Basil, Amrita and dry ginger for daily seasonal protection.",
      story: `In every traditional Indian home, two plants stood guard: Tulsi in the courtyard altar, and Guduchi climbing the Neem tree by the gate. Our Raksha Drops unite them. Tulsi, the incomparable one, clears the breath and calms the mind. Guduchi, called Amrita, the nectar of immortality, strengthens the body's natural defences. Shunthi, dry ginger, the universal medicine, adds its warmth to carry them deep into the body. The herbs are slowly extracted to concentrate their essence into a few potent drops. Add them to warm water or herbal tea each morning, especially when the seasons change.`,
      howToUse: "5–10 drops in a cup of warm water or tea, twice daily.",
      classical: { ref: "Bhavaprakasha Nighantu · Guduchyadi Varga", note: "Describes Guduchi as Rasayana and its benefits in fevers." },
    },
    {
      id: "p6", slug: "haridra-khand", name: "Haridra Khand", sanskritName: "हरिद्रा खण्ड",
      category: "Churna", form: "jar", concerns: ["Immunity", "Skin", "Joints"],
      price: 399, mrp: 449, size: "200 g", rating: 4.7, reviews: 233, stock: 47,
      color: "#b0700e", batch: "AYB-HRD-2609",
      ingredients: [["haridra", "Base"], ["pippali", "Fruit"], ["shunthi", "Rhizome"]],
      short: "Golden turmeric granules from Erode, prepared in ghee as the classical texts prescribe.",
      story: `Turmeric has blessed every Indian wedding, every new beginning and every healing kitchen for thousands of years. Haridra Khand is its most classical form. Whole turmeric from Erode, the turmeric city of India, is roasted in cow's ghee and cooked with milk and a little sugar into golden granules, then joined by Pippali and Shunthi, which classical physicians knew would help the body make use of turmeric's gifts. The result is a warm, aromatic Rasayana for clear skin, comfortable joints and steady immunity. Stir a spoon into warm milk at night for the original golden milk.`,
      howToUse: "1 teaspoon twice daily with warm milk or water.",
      classical: { ref: "Bhaishajya Ratnavali · Sheetapitta Chikitsa", note: "The classical reference for Haridra Khanda in skin conditions." },
    },
    {
      id: "p7", slug: "arjuna-hridya-vati", name: "Arjuna Hridya Vati", sanskritName: "अर्जुन हृद्य वटी",
      category: "Vati", form: "bottle", concerns: ["Heart"],
      price: 499, mrp: 599, size: "60 tablets", rating: 4.7, reviews: 156, stock: 28,
      color: "#8a3b2a", batch: "AYB-ARJ-2611",
      ingredients: [["arjuna", "350 mg"], ["guduchi", "100 mg"], ["ashwagandha", "50 mg"]],
      short: "Sustainably harvested Arjuna bark, the heart's guardian since the age of Vagbhata.",
      story: `The Arjuna tree, named after the bravest archer of the Mahabharata, has been called the guardian of the heart since the time of Vagbhata. Its bark was boiled in milk and given to strengthen the chest and steady the pulse. Arjuna Hridya Vati carries that wisdom forward. The bark is peeled by hand from mature riverside trees without harming them, then combined with Guduchi to support healthy metabolism and a touch of Ashwagandha to calm the stress that weighs on the heart. Each tablet is a small daily act of care for the organ that never rests.`,
      howToUse: "1 tablet twice daily after meals with water. Consult your physician if you take heart medication.",
      classical: { ref: "Chakradatta · Hridroga Chikitsa", note: "Records Arjuna Ksheerapaka, a milk decoction of Arjuna bark for the heart." },
    },
    {
      id: "p8", slug: "himalayan-shilajit-gold", name: "Himalayan Shilajit Gold", sanskritName: "शिलाजतु",
      category: "Resin", form: "jar", concerns: ["Vitality"],
      price: 1299, mrp: 1599, size: "20 g resin", rating: 4.8, reviews: 341, stock: 18,
      color: "#1c1a17", featured: true, batch: "AYB-SHL-2610",
      ingredients: [["shilajit", "Purified resin"], ["ashwagandha", "Infusion"]],
      short: "Pure Himalayan resin, purified by classical Shodhana over 21 days and tested for every batch.",
      story: `High in the Himalaya, above four thousand metres, the summer sun warms the ancient rocks until they release a dark, glistening resin. Charaka called it Shilajatu, the conqueror of mountains and the destroyer of weakness. Our Shilajit is collected by hand from these remote heights and purified through the classical Shodhana method: dissolved in herbal decoctions, filtered and sun-dried again and again over twenty-one days. Because purity matters so much with Shilajit, every single batch is tested for heavy metals before it reaches you, and you can verify that report yourself. Dissolve a pea-sized portion in warm milk and feel the strength of the mountains.`,
      howToUse: "A pea-sized portion (300–500 mg) dissolved in warm milk or water, once daily.",
      classical: { ref: "Charaka Samhita · Chikitsasthana 1.3", note: "A full section on Shilajatu Rasayana, its sources, purification and benefits." },
    },
    {
      id: "p9", slug: "neem-twak-raksha", name: "Neem Twak Raksha", sanskritName: "निम्ब त्वक् रक्षा",
      category: "Vati", form: "bottle", concerns: ["Skin"],
      price: 399, mrp: 449, size: "60 capsules", rating: 4.5, reviews: 122, stock: 55,
      color: "#4f6b2a", batch: "AYB-NEM-2609",
      ingredients: [["neem", "300 mg"], ["haridra", "150 mg"], ["guduchi", "50 mg"]],
      short: "Neem, turmeric and Guduchi to purify the blood and bring out the skin's natural clarity.",
      story: `Each spring, Indian families share a bite of bitter Neem with sweet jaggery, a reminder that life holds both, and an ancient cleanse for the new season. Ayurveda teaches that beautiful skin begins with pure blood, and no herb purifies like Neem, the healer of all ailments. In Neem Twak Raksha, leaves and bark from village groves are combined with Erode turmeric, which brightens and protects the skin, and Guduchi, which supports the body from within. Take it daily and let your skin reflect the balance inside.`,
      howToUse: "1–2 capsules twice daily after meals with water.",
      classical: { ref: "Bhavaprakasha Nighantu · Guduchyadi Varga", note: "Describes Nimba as cooling, bitter and purifying for skin and blood." },
    },
    {
      id: "p10", slug: "yogaraja-guggulu", name: "Yogaraja Guggulu", sanskritName: "योगराज गुग्गुलु",
      category: "Vati", form: "bottle", concerns: ["Joints"],
      price: 449, mrp: 549, size: "90 tablets", rating: 4.7, reviews: 287, stock: 38,
      color: "#5a3a22", batch: "AYB-YGG-2611",
      ingredients: [["guggulu", "Purified resin"], ["shunthi", "Rhizome"], ["pippali", "Fruit"], ["haritaki", "Fruit"]],
      short: "The king of joint formulas from the Sharangadhara Samhita, made with purified Guggulu.",
      story: `Yogaraja means "the king of formulas", and for over seven centuries this tablet has earned its name. Recorded in the Sharangadhara Samhita, Yogaraja Guggulu was the vaidya's answer to stiff, aching joints and the coldness of Vata. At its heart is Guggulu, the sacred resin whose smoke the Atharva Veda praised. We use only cultivated Guggulu from Kutch, purified in Triphala decoction, then pounded with Shunthi, Pippali, Haritaki and the other classical herbs until it forms a smooth mass, rolled by hand into tablets. Taken with warm water, it helps keep the body supple and moving freely.`,
      howToUse: "2 tablets twice daily after meals with warm water.",
      classical: { ref: "Sharangadhara Samhita · Madhyama Khanda 7", note: "The chapter on Gutika (tablet) preparation, where Yogaraja Guggulu is recorded." },
    },
  ],

  /* Vaidya council — DEMO placeholders, replace with your real physicians */
  vaidyas: [
    { name: "Vaidya Ananya Rao", role: "Chief Formulator", creds: "BAMS, MD (Dravyaguna)", years: 24 },
    { name: "Vaidya Mohan Pillai", role: "Classical Texts Advisor", creds: "BAMS, PhD (Samhita)", years: 31 },
    { name: "Dr. Kavita Deshmukh", role: "Head of Quality", creds: "M.Pharm (Ayurveda)", years: 17 },
  ],
};

/* Demo batch certificates, one per product. Replace with real lab data. */
(function buildDemoBatches(D) {
  const vaidya = D.vaidyas[0].name;
  const months = ["Sep 2026", "Oct 2026", "Nov 2026"];
  D.batches = {};
  D.products.forEach((p, i) => {
    D.batches[p.batch] = {
      productId: p.id,
      manufactured: months[i % 3],
      expiry: "36 months from manufacture",
      harvest: p.ingredients.map(([id]) => `${D.ingredients[id].name} — ${D.ingredients[id].region}`),
      lab: "Demo Laboratory (NABL accreditation no. to be added)",
      approvedBy: vaidya,
      results: [
        ["Lead (Pb)", "≤ 10 ppm", (0.4 + (i % 4) * 0.3).toFixed(1) + " ppm"],
        ["Arsenic (As)", "≤ 3 ppm", (0.1 + (i % 3) * 0.1).toFixed(1) + " ppm"],
        ["Mercury (Hg)", "≤ 1 ppm", "< 0.05 ppm"],
        ["Cadmium (Cd)", "≤ 0.3 ppm", "< 0.05 ppm"],
        ["Total microbial count", "≤ 10⁵ cfu/g", (1.2 + i * 0.3).toFixed(1) + " × 10³ cfu/g"],
        ["E. coli / Salmonella", "Absent", "Absent"],
        ["Aflatoxins", "≤ 0.5 ppm", "Not detected"],
      ],
    };
  });
})(window.AYU);
