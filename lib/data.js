/*
 * Ayubhakti store data.
 * ---------------------------------------------------------------
 * Company details and the herb library. Products, prices, stock, coupons and delivery
 * charges live in the backend (see "Changing products" in the backend README).
 *
 * IMPORTANT: the contact details and licence numbers in `site` are DEMO PLACEHOLDERS.
 * Replace them with your real, verified information before launching. Have your
 * vaidya review every historical and therapeutic statement.
 */
export const AYU = {
  site: {
    name: "Ayubhakti",
    sanskrit: "आयुभक्ति",
    tagline: "Devotion to Life",
    demoMode: false, // flag kept in data; true would show the "demo store" ribbon
    email: "care@ayubhakti.example",
    phone: "+91 00000 00000",
    address: "Ayubhakti Pharmacy, [Your address], India",
    licence: "AYUSH Mfg. Licence No. [TO BE ADDED]",
    gmp: "GMP Certificate No. [TO BE ADDED]",
    fssai: "FSSAI Lic. No. [TO BE ADDED]",
  },

  /* ---------------------------------------------------------------
   * Ingredient library — the "deep history" shown on product pages.
   * ------------------------------------------------------------- */
  ingredients: {
    ashwagandha: {
      name: "Ashwagandha", sanskrit: "अश्वगन्धा", latin: "Withania somnifera",
      part: "Root", region: "Neemuch, Madhya Pradesh", hue: "#8a5a2b",
      photo: { file: "ashwagandha.webp", by: "Dinesh Valke from Thane, India", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Amukkira_(Tamil-_%E0%AE%85%E0%AE%AE%E0%AF%81%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%BF%E0%AE%B0%E0%AE%BE)_(21775623692).jpg" },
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
      photo: { file: "shatavari.webp", by: "Vinayaraj", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Asparagus_racemosus_-_Satawari_flowers_-_at_Peravoor_2018_(1).jpg" },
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
      photo: { file: "pippali.webp", by: "Alice Wiegand", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Langer_Pfeffer_AW_20151224.jpg" },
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
      photo: { file: "brahmi.webp", by: "Alex Popovkin, Bahia, Brazil", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Bacopa_monnieri_(L.)_Pennell_(6812665349).jpg" },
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
      photo: { file: "shankhpushpi.webp", by: "Krzysztof Ziarnek, Kenraiz", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Convolvulus_prostratus_kz03.jpg" },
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
      photo: { file: "yashtimadhu.webp", by: "Joanna Boisse", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Lukrecja_g%C5%82adka_571_7092.jpg" },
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
      photo: { file: "amalaki.webp", by: "Dinesh Valke from Thane, India", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Amla_(Gujarati-_%E0%AA%86%E0%AA%AE%E0%AA%B3%E0%AA%BE)_(4938449876).jpg" },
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
      photo: { file: "haritaki.webp", by: "Dinesh Valke from Thane, India", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Alale_(Coorgi-_%E0%B2%85%E0%B2%B3%E0%B2%B2%E0%B3%86)_(4746464320).jpg" },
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
      photo: { file: "bibhitaki.webp", by: "Dinesh Valke from Thane, India", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Baheda_(Bengali-_%E0%A6%AC%E0%A6%B9%E0%A7%87%E0%A6%A1%E0%A6%BC%E0%A6%BE)_(3393797615).jpg" },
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
      photo: { file: "guduchi.webp", by: "Ayuwadala", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Bentuk_Daun_Alambuwane_(Tinispora_cordifolia).jpg" },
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
      photo: { file: "tulsi.webp", by: "Adityamadhav83", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:(Ocimum_tenuiflorum)_Tulasi_foliage_02.jpg" },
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
      photo: { file: "shunthi.webp", by: "Fumikas Sagisavas", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Dried_ginger_slices_(1).jpg" },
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
      photo: { file: "haridra.webp", by: "Shobha Tai Gaydhane", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Another_photo_for_Waigaon_Turmeric_in_powder_form.jpg" },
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
      photo: { file: "arjuna.webp", by: "Biswarup Ganguly", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Bark_-_Terminalia_arjuna_-_Indian_Botanic_Garden_-_Howrah_2013-03-31_5734.JPG" },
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
      photo: { file: "shilajit.webp", by: "Vahe Martirosyan", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Shilajit,_Mohave_Lava_Tube,_2018.04.01_(35).jpg" },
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
      photo: { file: "neem.webp", by: "Thamizhpparithi Maari", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%22Neem_flower_for_rasam_making%22.jpg" },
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
      photo: { file: "guggulu.webp", by: "Dinesh Valke from Thane, India", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Commiphora_wightii_(2095517392).jpg" },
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
};
