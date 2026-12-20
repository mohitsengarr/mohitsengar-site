// Teaching NCERT Physics with Bhagavatam stories.
// Content for /books and /books/ncert-physics-bhagavatam/*.
// Inline links in strings use [label](url).

export const LAST_CHECKED = "2026-12-20";
export const BOOK_SLUG = "ncert-physics-bhagavatam";
export const BOOK_TITLE = "Teaching NCERT Physics with Bhagavatam Stories";
export const BOOK_SUBTITLE =
  "Class 11 and Class 12 physics, one chapter at a time, each idea opened with a story from the Śrīmad-Bhāgavatam.";

export type Ref = { label: string; url: string };
export type Fit = "Strong" | "Good" | "Analogy only";

export type Correction = {
  kind: "Outdated" | "Wrong";
  ncertSays: string;
  page: string;
  fact: string;
  refs: Ref[];
};

export type Fact = { text: string; refs: Ref[] };

export type Lesson = {
  slug: string;
  cls: 12;
  chapter: number;
  title: string;
  ncertCode: string;
  pages: string;
  fit: Fit;
  summary: string;
  image?: { src: string; alt: string; caption: string };
  story: {
    title: string;
    verse: string;
    verseUrl: string;
    devanagari: string;
    iast: string;
    meaning: string;
    text: string[];
  };
  question: string;
  idea: { section: string; text: string[] };
  example: { problem: string; steps: string[]; answer: string };
  activity: string;
  care: string;
  corrections?: Correction[];
  facts: Fact[];
};

export type OverviewRow = { section: string; story: string; verse: string; shows: string; fit?: Fit };
export type Overview = {
  slug: string;
  cls: 11;
  chapter: number;
  title: string;
  ncertCode: string;
  pages: string;
  summary: string;
  image?: { src: string; alt: string; caption: string };
  rows: OverviewRow[];
  note: string;
};

const vb = (c: number, ch: number, v: number | string) => `https://vedabase.io/en/library/sb/${c}/${ch}/${v}/`;
const ncert = (code: string) => `https://ncert.nic.in/textbook/pdf/${code}.pdf`;
const NIST = (q: string) => `https://physics.nist.gov/cgi-bin/cuu/Value?${q}`;
const R = {
  nwsPower: { label: "US National Weather Service: How powerful is lightning?", url: "https://www.weather.gov/safety/lightning-power" },
  nwsElec: { label: "US National Weather Service: Thunderstorm electrification", url: "https://www.weather.gov/safety/lightning-science-electrification" },
  nsslBasics: { label: "NOAA National Severe Storms Laboratory: Lightning basics", url: "https://www.nssl.noaa.gov/education/svrwx101/lightning/" },
  nwsHow: { label: "US National Weather Service: How lightning is created", url: "https://www.weather.gov/source/zhu/ZHU_Training_Page/lightning_stuff/lightning2/lightning.html" },
  nsslFaq: { label: "NOAA National Severe Storms Laboratory: Lightning FAQ", url: "https://www.nssl.noaa.gov/education/svrwx101/lightning/faq/" },
  nistE: { label: "NIST: elementary charge e (exact since 2019)", url: NIST("e") },
  nistC: { label: "NIST: speed of light in vacuum", url: NIST("c") },
  nistH: { label: "NIST: Planck constant", url: NIST("h") },
  nistMe: { label: "NIST: electron mass", url: NIST("me") },
  nistNa: { label: "NIST: Avogadro constant", url: NIST("na") },
  nistEp0: { label: "NIST: vacuum electric permittivity", url: NIST("ep0") },
  bipm: { label: "BIPM: The International System of Units (SI Brochure, 9th edition)", url: "https://www.bipm.org/en/si-brochure-9" },
  moon: { label: "NASA: Moon fact sheet", url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html" },
  is12360: { label: "Bureau of Indian Standards IS 12360:1988 with Amendments 1 (2000) and 2 (2006)", url: "https://law.resource.org/pub/in/bis/S05/is.12360.1988.pdf" },
  devasthalGov: { label: "Government of India, India Science, Technology & Innovation: state-of-the-art telescopes", url: "https://www.indiascienceandtechnology.gov.in/major-achievements/state-art-telescopes" },
  devasthalPaper: { label: "Kumar et al., The 3.6 m Devasthal Optical Telescope (arXiv)", url: "https://arxiv.org/abs/1905.12896" },
  peacock: { label: "Zi et al. (2003), Coloration strategies in peacock feathers, PNAS 100:12576", url: "https://doi.org/10.1073/pnas.2133313100" },
};
const PAINT = "Painting: Krishnagram (krishnagram.ai).";

export const LESSONS: Lesson[] = [
  {
    slug: "class-12-chapter-1-electric-charges-and-fields",
    cls: 12,
    chapter: 1,
    title: "Electric Charges and Fields",
    ncertCode: "leph101",
    pages: "1-44",
    fit: "Strong",
    summary: "Indra's storm over Vraja: hail, lightning and thunder, and how colliding ice in a cloud separates electric charge.",
    image: { src: "/images/books/ncert-physics/c12-01.jpg", alt: "Krishna holding up Govardhana Hill while the people of Vraja shelter under it from Indra's storm", caption: `Krishna lifts Govardhana Hill to shelter Vraja from Indra's storm. ${PAINT}` },
    story: {
      title: "Indra's storm over Vraja",
      verse: "SB 10.25.9",
      verseUrl: vb(10, 25, 9),
      devanagari: "विद्योतमाना विद्युद्भिः स्तनन्तः स्तनयित्नुभिः",
      iast: "vidyotamānā vidyudbhiḥ stanantaḥ stanayitnubhiḥ",
      meaning: "Blazing with lightning, roaring with thunder.",
      text: [
        "The people of Vraja stopped their yearly offering to Indra and worshipped Govardhana Hill instead. Angry, Indra sent the clouds of destruction over Vraja.",
        "Driven by fierce winds, the clouds flashed with lightning, roared with thunder and threw down hailstones. Krishna lifted Govardhana Hill and held it up like an umbrella until the storm stopped.",
      ],
    },
    question: "The verse puts three things together: strong winds, hailstones and lightning. Is there a link between ice in a cloud and the lightning that comes out of it?",
    idea: {
      section: "1.1 and 1.2 Electric charge (pp. 1-2), 1.4.3 Quantisation of charge (p. 5)",
      text: [
        "NCERT opens the chapter with lightning as an example of electric discharge (p. 1). Charge appears when two bodies rub or strike each other: one gains electrons, the other loses them.",
        "Inside a storm cloud, strong up-draughts throw small ice crystals against soft hail (graupel). Each collision moves a little charge: the crystals become positive, the graupel negative. The light crystals are carried up, so the top of the cloud becomes positive while the middle and lower part becomes negative. When enough charge has built up, it jumps as lightning.",
        "NCERT also teaches that charge comes in whole-number lumps: q = ne, where e is the charge of one electron (p. 5).",
      ],
    },
    example: {
      problem: "Assume a lightning flash brings 15 C of negative charge to the ground. How many electrons is that?",
      steps: [
        "Use q = ne, so n = q / e.",
        "e = 1.602 × 10⁻¹⁹ C.",
        "n = 15 / (1.602 × 10⁻¹⁹) = 9.4 × 10¹⁹ electrons.",
      ],
      answer: "About 9 × 10¹⁹ electrons: about ninety billion billion electrons in one flash.",
    },
    activity: "Rub a plastic comb in dry hair and hold it near small bits of paper. The comb has picked up charge by rubbing, just as hail does by striking ice. Ask: what plays the part of the comb in a cloud, and what plays the hair?",
    care: "The Bhagavatam tells this as Indra's anger, not as a lesson in weather. We use the verse only because it puts wind, hail and lightning side by side, which is also what scientists see in thunderclouds. The 15 C in the example is an assumed round number for practice.",
    corrections: [
      {
        kind: "Outdated",
        ncertSays: "The basic unit of charge is e = 1.602192 × 10⁻¹⁹ C.",
        page: "p. 5",
        fact: "Since 20 May 2019 the value of e is fixed exactly at 1.602176634 × 10⁻¹⁹ C; the SI units are now defined from it. NCERT's figure is an older measured value. For classroom sums, 1.6 × 10⁻¹⁹ C is still fine.",
        refs: [R.nistE, R.bipm],
      },
    ],
    facts: [
      { text: "When rising ice crystals collide with graupel, the crystals become positive and the graupel negative; the top of the cloud turns positive and the middle to lower part negative.", refs: [R.nwsElec, R.nsslBasics] },
      { text: "Lightning can carry 100 million to 1 billion volts.", refs: [R.nsslFaq] },
      { text: "A typical lightning flash is about 300 million volts and about 30,000 amperes.", refs: [R.nwsPower] },
      { text: "NCERT uses lightning as its first example of electric discharge (Class 12 Physics Part I, p. 1).", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 1 (PDF)", url: ncert("leph101") }] },
      { text: "Story: Indra's clouds blaze with lightning, roar with thunder and drop hail.", refs: [{ label: "Vedabase: SB 10.25.9", url: vb(10, 25, 9) }] },
    ],
  },
  {
    slug: "class-12-chapter-2-electrostatic-potential-and-capacitance",
    cls: 12,
    chapter: 2,
    title: "Electrostatic Potential and Capacitance",
    ncertCode: "leph102",
    pages: "45-80",
    fit: "Good",
    summary: "Rain clouds of the monsoon, shaken by winds and full of lightning: the cloud and the ground as the two plates of a giant capacitor.",
    image: { src: "/images/books/ncert-physics/c12-02.jpg", alt: "Dark monsoon clouds with lightning over the forest of Vrindavan, a peacock below", caption: `The rainy season in Vrindavan. ${PAINT}` },
    story: {
      title: "The monsoon clouds of Vrindavan",
      verse: "SB 10.20.6 (also 10.20.3-4)",
      verseUrl: vb(10, 20, 6),
      devanagari: "तडिद्वन्तो महामेघाश्चण्डश्वसनवेपिताः",
      iast: "taḍidvanto mahā-meghāś caṇḍa-śvasana-vepitāḥ",
      meaning: "Great clouds full of lightning, shaken by fierce winds.",
      text: [
        "Śukadeva describes the coming of the rains to Vrindavan. Thunder rumbles, lightning flashes on the horizon and dense blue clouds cover the sky (10.20.3-4).",
        "The great clouds, flashing with lightning and tossed by strong winds, pour out their water for the good of every living being, like kind people who give their lives for others (10.20.6).",
      ],
    },
    question: "Before a flash, the lower part of the cloud holds negative charge and positive charge gathers in the ground below. What builds up between them, and where is the energy stored?",
    idea: {
      section: "2.11 Capacitors, 2.12 The parallel plate capacitor (p. 68), 2.15 Energy stored in a capacitor (p. 73)",
      text: [
        "Two conductors carrying equal and opposite charges, with an insulator between them, form a capacitor. The charge Q and the potential difference V are in proportion: Q = CV.",
        "For two flat plates of area A a distance d apart, C = ε₀A/d (p. 68). The energy is stored in the electric field between the plates: U = ½CV² (p. 73).",
        "A cloud base and the ground below it act roughly like such plates, with air as the insulator between them.",
      ],
    },
    example: {
      problem: "Treat a cloud base 1 km × 1 km in size, 1 km above flat ground, as one plate and the ground as the other. Assume the potential difference is 3 × 10⁸ V. Find C, the charge Q and the stored energy U.",
      steps: [
        "A = 1 × 10⁶ m², d = 1 × 10³ m, ε₀ = 8.85 × 10⁻¹² F/m.",
        "C = ε₀A/d = 8.85 × 10⁻¹² × 10⁶ / 10³ = 8.85 × 10⁻⁹ F (about 9 nF).",
        "Q = CV = 8.85 × 10⁻⁹ × 3 × 10⁸ = 2.7 C.",
        "U = ½CV² = 0.5 × 8.85 × 10⁻⁹ × (3 × 10⁸)² = 4 × 10⁸ J.",
      ],
      answer: "C ≈ 9 nF, Q ≈ 3 C and U ≈ 4 × 10⁸ J, the energy in about 12 litres of petrol, released in a fraction of a second.",
    },
    activity: "Make a paper-and-foil capacitor: two sheets of kitchen foil with a sheet of paper between them. Measure how the capacitance (with a multimeter that reads nF) changes when you press the sheets closer or use thicker paper. Link each change to C = ε₀A/d.",
    care: "Real clouds are not flat plates: their charge sits in layers inside the cloud and the ground is not flat. The flat-plate model only gives the size of the numbers, not exact values. The petrol comparison uses about 34 MJ per litre.",
    facts: [
      { text: "Lightning carries 100 million to 1 billion volts; a typical flash is about 300 million volts. Positive charge gathers in the ground under the negative cloud base.", refs: [R.nsslFaq, R.nwsPower, R.nwsHow] },
      { text: "ε₀ = 8.854 × 10⁻¹² F/m.", refs: [R.nistEp0] },
      { text: "NCERT gives C = ε₀A/d on p. 68 and U = ½CV² on p. 73 of Class 12 Physics Part I.", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 2 (PDF)", url: ncert("leph102") }] },
      { text: "Story: lightning-filled clouds shaken by fierce winds give their water to the world.", refs: [{ label: "Vedabase: SB 10.20.6", url: vb(10, 20, 6) }, { label: "Vedabase: SB 10.20.3-4", url: vb(10, 20, 3) }] },
    ],
  },
  {
    slug: "class-12-chapter-3-current-electricity",
    cls: 12,
    chapter: 3,
    title: "Current Electricity",
    ncertCode: "leph103",
    pages: "81-106",
    fit: "Analogy only",
    summary: "The Ganga falls from the sky and Lord Śiva holds her force in his hair: a picture of resistance controlling a flow.",
    image: { src: "/images/books/ncert-physics/c12-03.jpg", alt: "The Ganga descending from the sky with King Bhagiratha's chariot leading her across the land", caption: `The Ganga follows King Bhagīratha's chariot across the land. ${PAINT}` },
    story: {
      title: "Bringing the Ganga down",
      verse: "SB 9.9.4-9",
      verseUrl: vb(9, 9, 4),
      devanagari: "कोऽपि धारयिता वेगं पतन्त्या मे महीतले",
      iast: "ko 'pi dhārayitā vegaṁ patantyā me mahī-tale",
      meaning: "Who will hold my force as I fall to the earth?",
      text: [
        "King Bhagīratha prayed for the Ganga to come down to earth. She agreed, but warned: when I fall from the sky my force will be huge. Who will hold it? If no one does, I will break through the earth (9.9.4).",
        "Bhagīratha then pleased Lord Śiva, who agreed and carefully held the Ganga on his head (9.9.9). Only then did she flow on, gently enough to follow Bhagīratha's chariot across the land.",
      ],
    },
    question: "The water's height gives it a push. Śiva's locks slow it down. In a circuit, what gives the push, and what slows the flow?",
    idea: {
      section: "3.2 Electric current (p. 81), 3.4 Ohm's law (p. 83)",
      text: [
        "Current is the rate of flow of charge, I = q/t. NCERT notes that in lightning the flow is not steady, while in a torch or a household circuit it is steady, \"like water flowing smoothly in a river\" (p. 81).",
        "Ohm's law: the potential difference V across a conductor and the current I through it are in proportion, V = RI (p. 83). The constant R is the resistance. For the same push (V), more resistance means less current.",
      ],
    },
    example: {
      problem: "A 12 V battery is joined to a 4 Ω resistor. What current flows? What happens if the resistance is made 12 Ω?",
      steps: [
        "I = V/R = 12 / 4 = 3 A.",
        "With R = 12 Ω: I = 12 / 12 = 1 A.",
        "Tripling the resistance cuts the current to one third, the way Śiva's locks tamed the falling river.",
      ],
      answer: "3 A at first; 1 A when the resistance is tripled.",
    },
    activity: "Pour the same amount of water through a wide funnel and through a funnel stuffed loosely with cotton. Time both. Then build the same comparison with a cell, a bulb and one or two extra resistors, and see the bulb dim.",
    care: "This is a picture, not physics in the verse. The Bhagavatam tells how Śiva bore the Ganga's force to protect the earth; it says nothing about resistance. The water picture also has limits: water can spill out of a pipe, but current needs a closed circuit, and the battery is more like a pump that keeps lifting the water back up.",
    facts: [
      { text: "NCERT compares steady current to water flowing smoothly in a river (p. 81) and gives Ohm's law as V = RI (p. 83).", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 3 (PDF)", url: ncert("leph103") }] },
      { text: "A lightning flash carries about 30,000 amperes; a household heater draws about 10 amperes.", refs: [R.nwsPower] },
      { text: "Story: the Ganga asks who will hold her force; Śiva holds her on his head.", refs: [{ label: "Vedabase: SB 9.9.4", url: vb(9, 9, 4) }, { label: "Vedabase: SB 9.9.9", url: vb(9, 9, 9) }] },
    ],
  },
  {
    slug: "class-12-chapter-4-moving-charges-and-magnetism",
    cls: 12,
    chapter: 4,
    title: "Moving Charges and Magnetism",
    ncertCode: "leph104",
    pages: "107-135",
    fit: "Analogy only",
    summary: "The Sudarśana disc chases Durvāsā through every world and he ends up back where he began: a picture of a charge going round in a magnetic field.",
    image: { src: "/images/books/ncert-physics/c12-04.jpg", alt: "The blazing Sudarshana disc chasing the sage Durvasa through King Ambarisha's palace", caption: `The Sudarśana disc chasing Durvāsā Muni. ${PAINT}` },
    story: {
      title: "The disc that chased Durvāsā",
      verse: "SB 9.5.1 (the chase is told at the end of 9.4)",
      verseUrl: vb(9, 5, 1),
      devanagari: "दुर्वासाश्चक्रतापितः",
      iast: "durvāsāś cakra-tāpitaḥ",
      meaning: "Durvāsā, burned by the disc.",
      text: [
        "The sage Durvāsā tried to harm the saintly King Ambarīṣa. The Lord's disc, Sudarśana, rose to protect the king and chased Durvāsā.",
        "Durvāsā ran to Brahmā, to Śiva and to Lord Viṣṇu, but none would stop the disc. At last he came back to the very place he had started, fell at King Ambarīṣa's feet, and the king's prayer calmed the disc (9.5.1).",
      ],
    },
    question: "Durvāsā kept running at full speed, yet he ended up back at his starting point. What kind of push makes a moving body go round in a circle without speeding it up or slowing it down?",
    idea: {
      section: "4.2 Magnetic force, 4.3 Motion in a magnetic field (p. 112)",
      text: [
        "A magnetic field pushes a moving charge sideways: the force qv × B is always at right angles to the velocity. A sideways push never changes the speed, only the direction.",
        "So a charge moving across a uniform field goes round a circle. Setting the magnetic force equal to the force needed for circular motion, qvB = mv²/r, gives the radius r = mv/(qB) (p. 112).",
      ],
    },
    example: {
      problem: "An electron moves at 2.0 × 10⁶ m/s at right angles to a magnetic field of 1.0 × 10⁻³ T. Find the radius of its circle and the time for one round.",
      steps: [
        "m = 9.11 × 10⁻³¹ kg, q = 1.60 × 10⁻¹⁹ C.",
        "r = mv/(qB) = (9.11 × 10⁻³¹ × 2.0 × 10⁶) / (1.60 × 10⁻¹⁹ × 1.0 × 10⁻³) = 1.1 × 10⁻² m.",
        "T = 2πr/v = 2πm/(qB) = 3.6 × 10⁻⁸ s.",
      ],
      answer: "A circle of radius about 1.1 cm, completed in 36 nanoseconds. The time for one round does not depend on the speed.",
    },
    activity: "Tie a small ball to a string and whirl it on a smooth table. The string always pulls at right angles to the motion, like the magnetic force. Let go and watch it fly straight on.",
    care: "This is an analogy only. In the story the disc chases Durvāsā, while in physics the field bends the charge's own path. The common idea is a pursuit that keeps turning the runner without slowing him, until he comes back to the start.",
    corrections: [
      {
        kind: "Outdated",
        ncertSays: "The ampere is defined by the force of 2 × 10⁻⁷ N per metre between two long parallel wires one metre apart; \"this definition of the ampere was adopted in 1946.\"",
        page: "p. 124",
        fact: "This definition was replaced on 20 May 2019. The ampere is now defined by fixing the elementary charge e = 1.602176634 × 10⁻¹⁹ C. The parallel-wire force can still be taught as a result, not as the definition. NCERT's own Class 11 Physics Part I (p. 2) already gives the new definition.",
        refs: [R.bipm, R.nistE],
      },
    ],
    facts: [
      { text: "NCERT derives r = mv/(qB) for a charge moving in a uniform magnetic field (p. 112).", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 4 (PDF)", url: ncert("leph104") }] },
      { text: "Electron mass 9.109 × 10⁻³¹ kg; elementary charge 1.602 × 10⁻¹⁹ C.", refs: [R.nistMe, R.nistE] },
      { text: "Story: Durvāsā, harassed by the disc, returns to King Ambarīṣa.", refs: [{ label: "Vedabase: SB 9.5.1", url: vb(9, 5, 1) }] },
    ],
  },
  {
    slug: "class-12-chapter-5-magnetism-and-matter",
    cls: 12,
    chapter: 5,
    title: "Magnetism and Matter",
    ncertCode: "leph105",
    pages: "136-153",
    fit: "Good",
    summary: "Prahlāda tells his teachers that his mind is drawn to Viṣṇu the way iron is drawn to a magnet. Why is iron drawn so strongly, when wood is not?",
    image: { src: "/images/books/ncert-physics/c12-05.jpg", alt: "The boy Prahlada sitting calmly while his teachers question him", caption: `Prahlāda answers his teachers. ${PAINT}` },
    story: {
      title: "Prahlāda's answer to his teachers",
      verse: "SB 7.5.14",
      verseUrl: vb(7, 5, 14),
      devanagari: "यथा भ्राम्यत्ययो ब्रह्मन्स्वयमाकर्षसन्निधौ",
      iast: "yathā bhrāmyaty ayo brahman svayam ākarṣa-sannidhau",
      meaning: "As iron moves by itself when it is near a magnet.",
      text: [
        "Prahlāda's teachers asked who had taught him to love Viṣṇu. The boy answered: just as iron moves by itself towards a magnet, my mind has been changed by the Lord's will and is drawn to Him.",
      ],
    },
    question: "A magnet pulls a steel pin but not a wooden match. What is special about iron?",
    idea: {
      section: "5.4 Magnetisation and magnetic intensity, 5.5 Magnetic properties of materials (pp. 145-149)",
      text: [
        "When a material is placed in a magnetic field H, it becomes magnetised: M = χH, where χ is its magnetic susceptibility.",
        "NCERT sorts materials by χ (p. 147): diamagnetic if χ is negative, paramagnetic if χ is small and positive, ferromagnetic if χ is large and positive. Iron is ferromagnetic, so a magnet makes it into a strong magnet itself, and it is then pulled towards the stronger field near the magnet.",
      ],
    },
    example: {
      problem: "Assume a piece of soft iron has χ = 1000. It sits in a field H = 100 A/m. Find M and the field B inside it, and compare with empty space.",
      steps: [
        "M = χH = 1000 × 100 = 1.0 × 10⁵ A/m.",
        "B = μ₀(H + M) = 4π × 10⁻⁷ × (100 + 100 000) ≈ 0.13 T.",
        "Without iron: B = μ₀H = 4π × 10⁻⁷ × 100 ≈ 1.3 × 10⁻⁴ T.",
      ],
      answer: "The iron makes the field about 1000 times stronger inside it. That is why iron is pulled hard and wood (χ almost zero) is not.",
    },
    activity: "Hang a paper clip from a thread and bring a magnet near it. Then touch a second clip to the first: it hangs on, because the first clip has itself become a magnet.",
    care: "Prahlāda speaks about the mind, not about physics; we borrow only his picture. In physics the iron moves because the magnet first magnetises it and the field is stronger near the magnet. In a perfectly uniform field a magnetised piece of iron only turns; it is not pulled.",
    facts: [
      { text: "NCERT's sorting of materials by susceptibility: diamagnetic, paramagnetic, ferromagnetic (p. 147).", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 5 (PDF)", url: ncert("leph105") }] },
      { text: "χ = 1000 is an assumed round number; real soft iron ranges widely with how it is made and how strong the field is.", refs: [] },
      { text: "Story: iron drawn to a magnet as Prahlāda's mind is drawn to Viṣṇu.", refs: [{ label: "Vedabase: SB 7.5.14", url: vb(7, 5, 14) }] },
    ],
  },
  {
    slug: "class-12-chapter-6-electromagnetic-induction",
    cls: 12,
    chapter: 6,
    title: "Electromagnetic Induction",
    ncertCode: "leph106",
    pages: "154-176",
    fit: "Analogy only",
    summary: "Mandara Mountain turning on the back of the Tortoise: rotation as the heart of every power-station generator.",
    image: { src: "/images/books/ncert-physics/c12-06.jpg", alt: "Mandara Mountain resting on the back of the giant tortoise Kurma while devas and asuras churn", caption: `Mandara Mountain turning on the back of Lord Kūrma. ${PAINT}` },
    story: {
      title: "Mandara turns on the Tortoise",
      verse: "SB 8.7.10",
      verseUrl: vb(8, 7, 10),
      devanagari: "बिभ्रत्तदावर्तनमादिकच्छपो",
      iast: "bibhrat tad-āvartanam ādi-kacchapaḥ",
      meaning: "The original Tortoise, bearing its turning.",
      text: [
        "The demigods and demons used Mandara Mountain as a churning rod and the serpent Vāsuki as the rope. The mountain sank, so the Lord came as a giant tortoise and held it on His back.",
        "As both sides pulled the rope, the mountain turned round and round on the Tortoise's back, and the Lord felt it only as a pleasant scratching (8.7.10).",
      ],
    },
    question: "Almost all our electricity comes from something turning: a turbine pushed by steam, water or wind. Why must it turn?",
    idea: {
      section: "6.4 Faraday's law of induction (p. 157), 6.8 AC generator (pp. 170-171)",
      text: [
        "Faraday's law: an emf is induced whenever the magnetic flux through a coil changes, ε = −dΦ/dt (p. 157).",
        "In an AC generator a coil of N turns and area A spins with angular speed ω in a field B. The flux keeps changing, and the emf is ε = NBAω sin ωt, with peak value NBAω (eq. 6.19, p. 171). No turning, no change in flux, no emf.",
      ],
    },
    example: {
      problem: "A coil of 100 turns, area 0.10 m², turns in a field of 0.010 T. Find the peak emf (a) at 50 turns per second, (b) at one turn every 2 seconds, about as slow as a churning rod.",
      steps: [
        "(a) ω = 2π × 50 = 314 rad/s. ε₀ = NBAω = 100 × 0.010 × 0.10 × 314 = 31.4 V.",
        "(b) ω = 2π / 2 = 3.14 rad/s. ε₀ = 100 × 0.010 × 0.10 × 3.14 = 0.31 V.",
      ],
      answer: "31 V when it spins fast, 0.3 V when it turns slowly. The emf grows in step with the speed of turning.",
    },
    activity: "Connect a coil of wire to a sensitive meter. Push a bar magnet in and pull it out, first slowly, then quickly. The faster the change, the bigger the needle's swing.",
    care: "Analogy only. Mandara is not a coil and the story has no magnet. The shared idea is steady turning, kept up by a firm support, which is also what a generator needs. The coil size and field in the example are assumed.",
    facts: [
      { text: "NCERT gives ε = NBAω sin ωt for an AC generator (eq. 6.19, p. 171).", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 6 (PDF)", url: ncert("leph106") }] },
      { text: "Story: the demigods and demons turn Mandara on the Tortoise's back.", refs: [{ label: "Vedabase: SB 8.7.10", url: vb(8, 7, 10) }] },
    ],
  },
  {
    slug: "class-12-chapter-7-alternating-current",
    cls: 12,
    chapter: 7,
    title: "Alternating Current",
    ncertCode: "leph107",
    pages: "177-200",
    fit: "Analogy only",
    summary: "Mother Yaśodā pulls the churning rope with one hand, then the other: the rod spins one way, then back. Current in our homes does the same, 50 times a second.",
    image: { src: "/images/books/ncert-physics/c12-07.jpg", alt: "Mother Yashoda churning butter with a rope wound round the churning rod", caption: `Mother Yaśodā churning. ${PAINT}` },
    story: {
      title: "Yaśodā's churning rope",
      verse: "SB 10.9.3",
      verseUrl: vb(10, 9, 3),
      devanagari: "रज्ज्वाकर्षश्रमभुजचलत्कङ्कणौ",
      iast: "rajjv-ākarṣa-śrama-bhuja-calat-kaṅkaṇau",
      meaning: "Her arms tired from pulling the rope, her bangles moving.",
      text: [
        "One morning Mother Yaśodā churned yogurt herself, singing about Krishna's childhood. She pulled the churning rope, working hard; her bangles and earrings swung, and her whole body moved with the effort (10.9.3).",
        "A churning rope is wound round the rod. Pulling one end turns the rod one way; pulling the other end turns it back. The rod never keeps turning one way: it swings forward and back.",
      ],
    },
    question: "The churning rod turns one way, then the other, again and again. Can an electric current do the same, and can it still do useful work?",
    idea: {
      section: "7.2 AC voltage applied to a resistor (pp. 178-180)",
      text: [
        "An AC voltage changes like a sine wave: v = vₘ sin ωt. The current reverses direction every half cycle, yet a heater or bulb still heats up, because heating depends on i², which is never negative.",
        "So we describe AC by its rms (root mean square) value: V = vₘ / √2 = 0.707 vₘ. A household voltage is always quoted as an rms value (p. 180).",
      ],
    },
    example: {
      problem: "India's mains supply is 230 V rms at 50 Hz. Find the peak voltage and how many times a second the current changes direction.",
      steps: [
        "vₘ = √2 × V = 1.414 × 230 = 325 V.",
        "The voltage swings from +325 V to −325 V, a range of 650 V.",
        "Each cycle has two reversals, so at 50 Hz the current reverses 100 times every second.",
      ],
      answer: "Peak 325 V; the current changes direction 100 times a second.",
    },
    activity: "Wind a string round a pencil held loosely between two fingers. Pull the two ends in turn. The pencil spins forward and back, like the churning rod. Count how many swings you make in 10 seconds and work out your own frequency in hertz.",
    care: "Analogy only. The verse describes Yaśodā's effort and love, not a current. The rope picture shows a back-and-forth motion; it does not show why the rms value is 0.707 of the peak, so teach that from NCERT.",
    corrections: [
      {
        kind: "Outdated",
        ncertSays: "\"The household line voltage of 220 V is an rms value with a peak voltage of 311 V.\"",
        page: "p. 180",
        fact: "India's standard single-phase supply voltage is 230 V (allowed range 207-253 V), set by Bureau of Indian Standards IS 12360, Amendment 1 (December 2000), and in force from 1 January 2008 (Amendment 2). The older 220 V and 240 V values were dropped. With 230 V the peak is 325 V, not 311 V.",
        refs: [R.is12360],
      },
    ],
    facts: [
      { text: "NCERT gives the rms relation and the household example on p. 180.", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 7 (PDF)", url: ncert("leph107") }] },
      { text: "India's nominal single-phase voltage is 230 V at 50 Hz.", refs: [R.is12360] },
      { text: "Story: Yaśodā pulls the churning rope, her bangles moving.", refs: [{ label: "Vedabase: SB 10.9.3", url: vb(10, 9, 3) }] },
    ],
  },
  {
    slug: "class-12-chapter-8-electromagnetic-waves",
    cls: 12,
    chapter: 8,
    title: "Electromagnetic Waves",
    ncertCode: "leph108",
    pages: "201-214",
    fit: "Analogy only",
    summary: "A voice with no body warns Kaṁsa on the road, and Brahmā hears the Lord's words vibrating in the sky: messages that arrive with no visible messenger.",
    image: { src: "/images/books/ncert-physics/c12-08.jpg", alt: "Lord Brahma in meditation with Lord Vishnu appearing above him in the sky", caption: `Brahmā hears Lord Viṣṇu's words in the sky (SB 10.1.21). ${PAINT}` },
    story: {
      title: "The voice from the sky",
      verse: "SB 10.1.34 (also 10.1.21)",
      verseUrl: vb(10, 1, 34),
      devanagari: "पथि प्रग्रहिणं कंसमाभाष्याहाशरीरवाक्",
      iast: "pathi pragrahiṇaṁ kaṁsam ābhāṣyāhāśarīra-vāk",
      meaning: "On the road, a voice with no body spoke to Kaṁsa, who held the reins.",
      text: [
        "Kaṁsa was driving the chariot at his sister Devakī's wedding. Suddenly a voice with no body spoke to him: the eighth child of the woman you are carrying will kill you (10.1.34).",
        "Earlier, Brahmā had heard Lord Viṣṇu's words vibrating in the sky while in meditation, and passed the message to the demigods (10.1.21).",
      ],
    },
    question: "Radio, TV and phone signals reach us with no wire and no visible messenger, even across empty space. What carries them?",
    idea: {
      section: "8.3 Electromagnetic waves (pp. 205-209), 8.4 Electromagnetic spectrum",
      text: [
        "An electromagnetic wave is a pair of changing electric and magnetic fields that keep each other going. NCERT stresses that no material medium is needed: these waves travel through vacuum (p. 207).",
        "All electromagnetic waves, from radio to gamma rays, travel through vacuum at the same speed c, about 3 × 10⁸ m/s.",
      ],
    },
    example: {
      problem: "A radio message is sent from Earth to a spacecraft at the Moon, 384 400 km away. How long does it take to arrive? How long before a reply comes back?",
      steps: [
        "t = d / c = 3.844 × 10⁸ m / 3.00 × 10⁸ m/s = 1.28 s.",
        "Reply: the same distance back, so the round trip is 2.56 s.",
      ],
      answer: "1.3 s one way; about 2.6 s for a question and its answer.",
    },
    activity: "Wrap a mobile phone fully in kitchen foil and call it. The call usually fails: the metal blocks the radio waves. Unwrap it and call again. Discuss: the waves need no air, but they can be stopped by a conductor.",
    care: "Analogy only. In the story the voice is heard as sound, and sound needs air; it cannot cross empty space. Electromagnetic waves are a different thing. The shared idea is only a message that arrives with no visible sender.",
    facts: [
      { text: "NCERT: electromagnetic waves need no material medium (p. 207).", refs: [{ label: "NCERT Class 12 Physics Part I, Chapter 8 (PDF)", url: ncert("leph108") }] },
      { text: "Speed of light in vacuum: exactly 299 792 458 m/s.", refs: [R.nistC] },
      { text: "Mean Earth-Moon distance: 384 400 km.", refs: [R.moon] },
      { text: "Story: the bodiless voice warns Kaṁsa; Brahmā hears the Lord's words in the sky.", refs: [{ label: "Vedabase: SB 10.1.34", url: vb(10, 1, 34) }, { label: "Vedabase: SB 10.1.21", url: vb(10, 1, 21) }] },
    ],
  },
  {
    slug: "class-12-chapter-9-ray-optics-and-optical-instruments",
    cls: 12,
    chapter: 9,
    title: "Ray Optics and Optical Instruments",
    ncertCode: "leph201",
    pages: "221-254",
    fit: "Strong",
    summary: "In Maya Dānava's palace Duryodhana lifts his robe on a dry floor and falls into a pool he took for floor: light fools the eye.",
    image: { src: "/images/books/ncert-physics/c12-09.jpg", alt: "Duryodhana in the Pandavas' palace hall, looking around in confusion", caption: `Duryodhana in the palace built by Maya Dānava. ${PAINT}` },
    story: {
      title: "Duryodhana in Maya's palace",
      verse: "SB 10.75.37 (also 10.1.43)",
      verseUrl: vb(10, 75, 37),
      devanagari: "स्थलेऽभ्यगृह्णाद्वस्त्रान्तं जलं मत्वा",
      iast: "sthale 'bhyagṛhṇād vastrāntaṁ jalaṁ matvā",
      meaning: "On dry floor he lifted the end of his cloth, thinking it was water.",
      text: [
        "After Yudhiṣṭhira's great sacrifice, Duryodhana walked through the palace that Maya Dānava had built. Fooled by its design, he lifted his robe on a solid floor, thinking it was water, and elsewhere fell into water, thinking it was floor (10.75.37).",
        "The Bhagavatam also notes how the moon and stars, seen in oil or water, look round, long or broken depending on the surface (10.1.43).",
      ],
    },
    question: "Why does a clear pool look shallower than it is, and why can a still water surface look like a solid, shining floor?",
    idea: {
      section: "9.3 Refraction (pp. 228-229), 9.4 Total internal reflection (pp. 229-230)",
      text: [
        "Light bends when it passes from water to air. Looking straight down, a pool seems shallower than it is: apparent depth = real depth / n, where n is the refractive index (p. 229).",
        "Light going from water to air at more than the critical angle cannot get out at all; it is fully reflected. Seen at a low angle, a still pool can shine like a mirror or a polished floor, hiding what is under it.",
      ],
    },
    example: {
      problem: "A clear pool is 2.0 m deep. Water has n = 1.33. How deep does it look from straight above? What is the critical angle for water?",
      steps: [
        "Apparent depth = 2.0 / 1.33 = 1.5 m.",
        "sin C = 1/n = 1/1.33 = 0.75, so C = 48.8°.",
      ],
      answer: "It looks only 1.5 m deep, half a metre shallower. Light meeting the surface from below at more than 49° is reflected back in (NCERT Table 9.1 gives 48.75°).",
    },
    activity: "Put a coin in an empty cup and move back until the rim just hides it. Have a friend pour in water slowly: the coin comes back into view. Then look at a glass of water from below, at a slant, and see the surface turn silver.",
    care: "The Bhagavatam says Duryodhana was bewildered by Maya Dānava's skill; it does not say how the palace was built. We use the scene only to show how easily light deceives the eye.",
    corrections: [
      {
        kind: "Outdated",
        ncertSays: "\"The largest telescope in India is in Kavalur, Tamil Nadu. It is a 2.34 m diameter reflecting telescope (Cassegrain).\"",
        page: "p. 246",
        fact: "Since 30 March 2016 the largest optical telescope in India is the 3.6 m Devasthal Optical Telescope near Nainital, Uttarakhand, run by ARIES. NCERT's own Class 11 book Knowledge Traditions and Practices of India (p. 93) already says so.",
        refs: [R.devasthalGov, R.devasthalPaper],
      },
    ],
    facts: [
      { text: "NCERT: apparent depth = real depth / n (p. 229); water n = 1.33, critical angle 48.75° (Table 9.1, p. 230).", refs: [{ label: "NCERT Class 12 Physics Part II, Chapter 9 (PDF)", url: ncert("leph201") }] },
      { text: "Story: Duryodhana mistakes floor for water and water for floor.", refs: [{ label: "Vedabase: SB 10.75.37", url: vb(10, 75, 37) }, { label: "Vedabase: SB 10.1.43", url: vb(10, 1, 43) }] },
    ],
  },
  {
    slug: "class-12-chapter-10-wave-optics",
    cls: 12,
    chapter: 10,
    title: "Wave Optics",
    ncertCode: "leph202",
    pages: "255-273",
    fit: "Good",
    summary: "Krishna's peacock-feather crown: the feather has no blue or green dye at all. Its colours come from light waves adding up.",
    image: { src: "/images/books/ncert-physics/c12-10.jpg", alt: "Krishna wearing a peacock-feather crown, playing the flute under a tree, with gopis listening", caption: `Krishna with His peacock-feather crown. ${PAINT}` },
    story: {
      title: "The peacock-feather crown",
      verse: "SB 10.21.5",
      verseUrl: vb(10, 21, 5),
      devanagari: "बर्हापीडं नटवरवपुः कर्णयोः कर्णिकारं",
      iast: "barhāpīḍaṁ naṭa-vara-vapuḥ karṇayoḥ karṇikāraṁ",
      meaning: "A peacock-feather crown, the form of the finest dancer, karṇikāra flowers on His ears.",
      text: [
        "In autumn Krishna entered the forest of Vrindavan with the cowherd boys, playing His flute. He wore a peacock feather on His head, blue karṇikāra flowers on His ears, a golden-yellow cloth and the Vaijayantī garland (10.21.5).",
      ],
    },
    question: "Turn a peacock feather in sunlight and its colours shift from blue to green to bronze. A dye would not change like that. Where do the colours come from?",
    idea: {
      section: "10.5 Interference and Young's experiment (pp. 265-266), 10.6 Diffraction (p. 267)",
      text: [
        "When two light waves meet, they add. Where crest meets crest the light is bright; where crest meets trough it cancels. In Young's experiment this gives bright and dark fringes spaced β = λD/d apart.",
        "NCERT notes that the colours of a CD come from diffraction (p. 267). Peacock feathers work in a similar way: tiny rods of melanin, set in a regular pattern, reflect light from many layers. Only colours whose waves add up come back strongly, and which colour that is depends on the spacing and on the angle you look from.",
      ],
    },
    example: {
      problem: "In a Young's double-slit set-up, light of wavelength 500 nm falls on two slits 0.50 mm apart. The screen is 1.0 m away. Find the fringe width.",
      steps: [
        "β = λD/d = (500 × 10⁻⁹ m × 1.0 m) / (0.50 × 10⁻³ m).",
        "β = 1.0 × 10⁻³ m.",
      ],
      answer: "The bright fringes are 1.0 mm apart. Halve the slit gap and they spread to 2.0 mm.",
    },
    activity: "Look at an old CD or DVD under a lamp and tilt it: colours move across it. Then look at a peacock feather (or a photo of one under a magnifier) while tilting it. Both colours change with angle, which pigments do not do.",
    care: "The verse only describes Krishna's crown. The science of the feather comes from modern microscopes. A feather is a 2-D 'photonic crystal', which works by the same adding of waves as Young's slits, but it is not two slits; keep that difference clear for students.",
    facts: [
      { text: "Peacock barbules contain a 2-D photonic-crystal structure of melanin rods; changing the spacing changes the colour.", refs: [R.peacock] },
      { text: "NCERT gives Young's fringe width and says CD colours come from diffraction (pp. 265-267).", refs: [{ label: "NCERT Class 12 Physics Part II, Chapter 10 (PDF)", url: ncert("leph202") }] },
      { text: "Story: Krishna wears a peacock-feather ornament on His head.", refs: [{ label: "Vedabase: SB 10.21.5", url: vb(10, 21, 5) }] },
    ],
  },
  {
    slug: "class-12-chapter-11-dual-nature-of-radiation-and-matter",
    cls: 12,
    chapter: 11,
    title: "Dual Nature of Radiation and Matter",
    ncertCode: "leph203",
    pages: "274-289",
    fit: "Analogy only",
    summary: "Nārada visits palace after palace in Dvārakā and finds the same Krishna in every one. A starting point for a strange fact: an electron also behaves like a wave.",
    image: { src: "/images/books/ncert-physics/c12-11.jpg", alt: "Krishna washing the feet of the sage Narada in an ornate palace in Dvaraka", caption: `Krishna welcomes Nārada in one of His palaces in Dvārakā. ${PAINT}` },
    story: {
      title: "Nārada in the palaces of Dvārakā",
      verse: "SB 10.69.41",
      verseUrl: vb(10, 69, 41),
      devanagari: "तमेव सर्वगेहेषु सन्तमेकं ददर्श ह",
      iast: "tam eva sarva-geheṣu santam ekaṁ dadarśa ha",
      meaning: "He saw that same One present in every home.",
      text: [
        "Nārada heard that Krishna lived in many palaces at once and went to Dvārakā to see. In the first palace Krishna welcomed him and washed his feet. In the next, Krishna was playing dice; in another, caring for His children; in another, bathing.",
        "In every palace Nārada saw the same Krishna, in the same personal form, doing His household duties (10.69.41).",
      ],
    },
    question: "Can one electron go through two slits at the same time? Experiments say it behaves as if it does. How can a particle act like a wave?",
    idea: {
      section: "11.8 Wave nature of matter (pp. 284-287)",
      text: [
        "Light behaves as a wave (interference) and as a particle (photons). De Broglie proposed the reverse too: a moving particle of momentum p has a wavelength λ = h/p (p. 285).",
        "For an electron accelerated through a few hundred volts, λ is about the spacing between atoms in a crystal, so crystals can diffract electrons, as Davisson and Germer found. An electron microscope uses these short waves to see very small things.",
      ],
    },
    example: {
      problem: "An electron is accelerated from rest through 100 V. Find its de Broglie wavelength.",
      steps: [
        "Kinetic energy = eV, so p = √(2meV).",
        "p = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 100) = 5.40 × 10⁻²⁴ kg m/s.",
        "λ = h/p = 6.63 × 10⁻³⁴ / 5.40 × 10⁻²⁴ = 1.23 × 10⁻¹⁰ m.",
      ],
      answer: "λ ≈ 0.12 nm, about the size of an atom, which is why electron beams can show the arrangement of atoms in a crystal.",
    },
    activity: "Shine a laser pointer through a thin slit cut in foil, then through two slits close together. Compare the patterns on the wall. Tell students that electrons fired one at a time build up the same two-slit pattern.",
    care: "Analogy only, and a loose one. The Bhagavatam presents Krishna fully present in each palace as His own spiritual power. Quantum physics does not say an electron is fully present in many places; it says its wave spreads out, and when detected it is found in one place. Do not use either to 'prove' the other.",
    facts: [
      { text: "NCERT gives λ = h/p and works examples on pp. 285-286.", refs: [{ label: "NCERT Class 12 Physics Part II, Chapter 11 (PDF)", url: ncert("leph203") }] },
      { text: "Planck constant 6.626 × 10⁻³⁴ J s; electron mass 9.109 × 10⁻³¹ kg.", refs: [R.nistH, R.nistMe] },
      { text: "Story: Nārada sees the same Krishna in every palace.", refs: [{ label: "Vedabase: SB 10.69.41", url: vb(10, 69, 41) }] },
    ],
  },
  {
    slug: "class-12-chapter-12-atoms",
    cls: 12,
    chapter: 12,
    title: "Atoms",
    ncertCode: "leph204",
    pages: "290-305",
    fit: "Good",
    summary: "The Bhagavatam names the smallest particle of matter, the paramāṇu, and says six of them make a speck you can see in a sunbeam. How does that compare with the modern atom?",
    image: { src: "/images/books/ncert-physics/c12-12.jpg", alt: "The sage Maitreya teaching a group of listeners in a forest at sunset", caption: `Maitreya explains the paramāṇu. ${PAINT}` },
    story: {
      title: "Maitreya's paramāṇu",
      verse: "SB 3.11.1 and 3.11.5",
      verseUrl: vb(3, 11, 1),
      devanagari: "चरमः सद्विशेषाणामनेकोऽसंयुतः सदा । परमाणुः स विज्ञेयः",
      iast: "caramaḥ sad-viśeṣāṇām aneko 'saṁyutaḥ sadā / paramāṇuḥ sa vijñeyaḥ",
      meaning: "The last division of matter, many in number, not joined into a body: know it as the paramāṇu.",
      text: [
        "The sage Maitreya tells Vidura that the final particle of matter, which cannot be divided and is not yet part of any body, is called the paramāṇu (3.11.1).",
        "Two paramāṇus make an aṇu, and three aṇus make a trasareṇu, a speck that can be seen floating in sunlight coming through the holes of a window screen (3.11.5).",
      ],
    },
    question: "If six of the smallest particles make a speck you can see, how big is each one? And how many modern atoms are there in a speck of dust?",
    idea: {
      section: "12.1 Introduction, 12.2 Alpha-particle scattering and Rutherford's model (pp. 290-295)",
      text: [
        "For a long time the atom was thought to be indivisible. Experiments showed it has electrons and a tiny, heavy nucleus. Rutherford's scattering experiment put the size of the nucleus at about 10⁻¹⁵ to 10⁻¹⁴ m, while the whole atom is about 10⁻¹⁰ m across (p. 293).",
        "So the atom is mostly empty space: if the nucleus were a marble, the atom would be a stadium.",
      ],
    },
    example: {
      problem: "A dust speck you can just see in a sunbeam is about 10 μm across. Treat it as a cube of quartz (SiO₂), density 2.65 g/cm³ (assume). Roughly how many atoms does it hold?",
      steps: [
        "Volume = (1.0 × 10⁻⁵ m)³ = 1.0 × 10⁻¹⁵ m³. Mass = 2650 × 10⁻¹⁵ kg = 2.65 × 10⁻⁹ g.",
        "Moles of SiO₂ = 2.65 × 10⁻⁹ / 60.1 = 4.4 × 10⁻¹¹ mol. Molecules = 4.4 × 10⁻¹¹ × 6.02 × 10²³ = 2.7 × 10¹³.",
        "Each molecule has 3 atoms, so atoms ≈ 8 × 10¹³.",
      ],
      answer: "About 80 trillion atoms in one visible speck, not six.",
    },
    activity: "Darken a room, let a thin beam of sunlight in through a gap, and watch the floating dust. This is the trasareṇu of the verse. Then estimate together how many atoms one speck holds, using the worked example.",
    care: "The Bhagavatam's paramāṇu is not the chemist's atom. A visible speck holds around 10¹³-10¹⁴ atoms, while the verse says six paramāṇus make one. The paramāṇu belongs to the Bhagavatam's own system, where it is also used to measure time (3.11.4-5). Teach it as an early idea of a smallest unit of matter, not as a match with modern atoms.",
    facts: [
      { text: "NCERT: nucleus about 10⁻¹⁵ to 10⁻¹⁴ m; atom about 10⁻¹⁰ m (p. 293).", refs: [{ label: "NCERT Class 12 Physics Part II, Chapter 12 (PDF)", url: ncert("leph204") }] },
      { text: "Avogadro constant: exactly 6.02214076 × 10²³ per mole.", refs: [R.nistNa] },
      { text: "Story: the paramāṇu is the last indivisible particle; six make a speck seen in sunlight.", refs: [{ label: "Vedabase: SB 3.11.1", url: vb(3, 11, 1) }, { label: "Vedabase: SB 3.11.5", url: vb(3, 11, 5) }] },
    ],
  },
  {
    slug: "class-12-chapter-13-nuclei",
    cls: 12,
    chapter: 13,
    title: "Nuclei",
    ncertCode: "leph205",
    pages: "306-322",
    fit: "Good",
    summary: "Aśvatthāmā releases the brahmāstra, Arjuna answers with his own, and the joined blaze threatens the worlds until Arjuna withdraws both. A lesson on huge energy and the duty to restrain it.",
    story: {
      title: "Two brahmāstras, and Arjuna's restraint",
      verse: "SB 1.7.30-32",
      verseUrl: vb(1, 7, 30),
      devanagari: "संहत्यान्योन्यमुभयोस्तेजसी शरसंवृते",
      iast: "saṁhatyānyonyam ubhayos tejasī śara-saṁvṛte",
      meaning: "The blazing energies of the two weapons met and joined.",
      text: [
        "After the Kurukṣetra war Aśvatthāmā, fleeing Arjuna, released the brahmāstra, though he did not know how to withdraw it. On Krishna's advice Arjuna released his own brahmāstra to stop it.",
        "The two blazes joined into a great circle of fire like the sun, and people everywhere felt the heat (1.7.30-31). Seeing the danger to everyone, Arjuna at once withdrew both weapons, as Krishna wished (1.7.32).",
      ],
    },
    question: "How much energy is locked inside matter itself, and why does a small amount of nuclear fuel release so much?",
    idea: {
      section: "13.4 Mass-energy and nuclear binding energy (p. 310), 13.7 Nuclear energy (pp. 314-315)",
      text: [
        "Einstein's relation E = mc² says mass itself is a store of energy (eq. 13.6, p. 310). Because c² is huge, a tiny mass is worth an enormous energy.",
        "In fission, a heavy nucleus such as uranium splits into two middle-sized nuclei. The products weigh slightly less than the original; the missing mass appears as energy, about 200 MeV per nucleus (p. 315).",
      ],
    },
    example: {
      problem: "(a) What energy is equal to 1 g of mass? (b) About how much energy does the fission of 1 g of uranium-235 release, at 200 MeV per nucleus?",
      steps: [
        "(a) E = mc² = 1 × 10⁻³ kg × (3 × 10⁸ m/s)² = 9 × 10¹³ J.",
        "(b) Nuclei in 1 g = 6.02 × 10²³ / 235 = 2.56 × 10²¹.",
        "Energy = 2.56 × 10²¹ × 200 MeV × 1.60 × 10⁻¹³ J/MeV = 8.2 × 10¹⁰ J.",
      ],
      answer: "1 g of mass equals 9 × 10¹³ J; fission of 1 g of U-235 gives about 8 × 10¹⁰ J, because only about 0.1% of the mass turns into energy.",
    },
    activity: "Class discussion: Arjuna had the power but used it only to stop harm, and then withdrew it. Compare with how countries handle nuclear power plants and nuclear weapons today. Who decides, and what rules keep people safe?",
    care: "In the Bhaktivedanta Book Trust English translation, the word \"nuclear\" is added in brackets as the translator's explanation (for example SB 1.7.19 and 1.7.27). The Sanskrit word is brahmāstra, and the verses do not describe fission or atoms. Teach the story as a picture of enormous energy and of the duty to restrain it, not as proof that ancient weapons were nuclear.",
    facts: [
      { text: "NCERT gives E = mc² (eq. 13.6, p. 310) and about 200 MeV per uranium fission (p. 315).", refs: [{ label: "NCERT Class 12 Physics Part II, Chapter 13 (PDF)", url: ncert("leph205") }] },
      { text: "Speed of light 299 792 458 m/s; Avogadro constant 6.022 × 10²³ per mole.", refs: [R.nistC, R.nistNa] },
      { text: "Story: the two brahmāstras join; Arjuna withdraws both.", refs: [{ label: "Vedabase: SB 1.7.30", url: vb(1, 7, 30) }, { label: "Vedabase: SB 1.7.32", url: vb(1, 7, 32) }] },
      { text: "Translator's bracket \"[nuclear weapon]\" appears in the English of SB 1.7.19.", refs: [{ label: "Vedabase: SB 1.7.19", url: vb(1, 7, 19) }] },
    ],
  },
  {
    slug: "class-12-chapter-14-semiconductor-electronics",
    cls: 12,
    chapter: 14,
    title: "Semiconductor Electronics: Materials, Devices and Simple Circuits",
    ncertCode: "leph206",
    pages: "323-343",
    fit: "Analogy only",
    summary: "Jaya and Vijaya, the doorkeepers of Vaikuṇṭha, stop the four Kumāras at the seventh gate. A diode is a doorkeeper too: it lets current through one way only.",
    image: { src: "/images/books/ncert-physics/c12-14.jpg", alt: "The four Kumara sages confronting the two doorkeepers of Vaikuntha at a golden gate", caption: `The four Kumāras at the gate of Vaikuṇṭha. ${PAINT}` },
    story: {
      title: "The doorkeepers of Vaikuṇṭha",
      verse: "SB 3.15.30",
      verseUrl: vb(3, 15, 30),
      devanagari: "वेत्रेण चास्खलयतामतदर्हणांस्तौ",
      iast: "vetreṇa cāskhalayatām atad-arhaṇāṁs tau",
      meaning: "The two stopped them with a cane, though they did not deserve it.",
      text: [
        "The four Kumāras, great sages who looked like small boys, passed freely through six gates of Vaikuṇṭha. At the seventh gate the doorkeepers Jaya and Vijaya blocked them with their canes (3.15.30).",
        "The sages were angry, and the doorkeepers were cursed for their mistake. The gate had been open to everyone else.",
      ],
    },
    question: "Your phone charger turns the mains AC (which reverses 100 times a second) into steady DC. What lets current pass one way and blocks it the other way?",
    idea: {
      section: "14.6 Semiconductor diode (pp. 334-337), 14.7 Diode as a rectifier (pp. 337-338)",
      text: [
        "A p-n junction diode conducts when forward biased (p-side to the positive terminal). Below a threshold of about 0.7 V for silicon the current is tiny; above it, it rises sharply (p. 337).",
        "Reverse biased, the depletion layer widens and only a very small current flows. So the diode acts as a one-way gate. A rectifier uses this to turn AC into DC.",
      ],
    },
    example: {
      problem: "A silicon diode is forward biased by a 5.0 V supply through a 1.0 kΩ resistor. Take the diode's drop as 0.7 V. Find the current. What if the supply is reversed?",
      steps: [
        "Voltage across the resistor = 5.0 − 0.7 = 4.3 V.",
        "I = 4.3 V / 1000 Ω = 4.3 × 10⁻³ A = 4.3 mA.",
        "Reversed: the diode blocks, and only a tiny leakage current flows.",
      ],
      answer: "4.3 mA forward; almost nothing in reverse.",
    },
    activity: "Connect an LED, a 330 Ω resistor and a 3 V battery. The LED lights. Turn the LED round and it stays dark. Then show a bridge rectifier lighting an LED from an AC adapter.",
    care: "Analogy only. Jaya and Vijaya made a choice, and the Bhagavatam says it was a wrong one. A diode makes no choice: the direction of the applied voltage and the depletion layer decide what passes. Use the gate only as a memory picture.",
    facts: [
      { text: "NCERT: threshold about 0.7 V for silicon and 0.2 V for germanium (p. 337); rectifier in 14.7.", refs: [{ label: "NCERT Class 12 Physics Part II, Chapter 14 (PDF)", url: ncert("leph206") }] },
      { text: "Story: Jaya and Vijaya stop the Kumāras at the seventh gate.", refs: [{ label: "Vedabase: SB 3.15.30", url: vb(3, 15, 30) }] },
    ],
  },
];

export const OVERVIEWS: Overview[] = [
  {
    slug: "class-11-chapter-4-laws-of-motion",
    cls: 11,
    chapter: 4,
    title: "Laws of Motion",
    ncertCode: "keph104",
    pages: "48-68",
    summary: "Newton's three laws, momentum, friction and circular motion, each opened with a scene from Krishna's childhood in Vraja.",
    image: { src: "/images/books/ncert-physics/c11-04.jpg", alt: "Krishna holding Govardhana Hill on one finger while the people of Vraja shelter beneath it", caption: `Govardhana held still for seven days. ${PAINT}` },
    rows: [
      { section: "4.2 Aristotle's fallacy (p. 50)", story: "Baby Krishna drags the wooden mortar", verse: "SB 10.10.26-27", shows: "A steady pull is needed only to beat friction" },
      { section: "4.3, 4.4 Inertia and the first law (pp. 50-52)", story: "Govardhana held still for seven days", verse: "SB 10.25.19, 10.25.23", shows: "At rest means net force zero, so the finger's push equals the hill's weight" },
      { section: "4.5 Second law, momentum, impulse (pp. 53-56)", story: "The cart kicked by baby Krishna; the elephant Kuvalayāpīḍa", verse: "SB 10.7.7; SB 10.43.8", shows: "Force is the rate of change of momentum; impulse is force times time" },
      { section: "4.6 Third law (pp. 56-57)", story: "The elephant twists left, Krishna swerves right; dancing on Kāliya's hoods", verse: "SB 10.43.9; SB 10.16.26-30", shows: "Forces come in equal and opposite pairs, on two different bodies" },
      { section: "4.7 Conservation of momentum (pp. 57-58)", story: "The leap from the kadamba tree; palm trees knocking each other down", verse: "SB 10.16.6-7; SB 10.15.33", shows: "Momentum passes from body to body; the total stays the same" },
      { section: "4.8 Equilibrium of a particle (pp. 58-59)", story: "Butter pot hanging in a rope sling", verse: "SB 10.8.30", shows: "Forces on a point add up to zero; free-body diagram" },
      { section: "4.9 Common forces and friction (pp. 59-62)", story: "Churning the ocean; Balarāma drags Hastināpura", verse: "SB 8.7.1-10; SB 10.68.41", shows: "Weight, tension, normal force, friction; static and kinetic friction" },
      { section: "4.10 Circular motion (pp. 63-64)", story: "Vatsāsura whirled and thrown; Dhenuka whirled by Balarāma", verse: "SB 10.11.43; SB 10.15.32", shows: "Centripetal force mv²/R; when released, the body flies off along the tangent" },
      { section: "4.11 Solving problems (pp. 64-66)", story: "Krishna, Govardhana and the ground", verse: "SB 10.25.19-23", shows: "Free-body diagrams and third-law pairs" },
    ],
    note: "This page is the section map. Full lessons for each section (story, class question, NCERT idea, worked example, activity and care point) are being prepared for the web.",
  },
  {
    slug: "class-11-chapter-6-systems-of-particles-and-rotational-motion",
    cls: 11,
    chapter: 6,
    title: "Systems of Particles and Rotational Motion",
    ncertCode: "keph106",
    pages: "92-123",
    summary: "Rotation, centre of mass, torque and angular momentum, through the potter's wheel, the threshing bulls, Yaśodā's churning and Mandara Mountain.",
    image: { src: "/images/books/ncert-physics/c11-06.jpg", alt: "The Lord holding Mandara Mountain from above while it turns on the tortoise in the Milk Ocean", caption: `The Lord holds Mandara steady from above. ${PAINT}` },
    rows: [
      { section: "6.1 Kinds of motion (pp. 92-95)", story: "Ants riding a potter's wheel; Mandara turning on the Tortoise", verse: "SB 5.22.2; SB 8.7.10-12", shows: "Pure rotation, and rotation with translation", fit: "Strong" },
      { section: "6.2-6.4 Centre of mass (pp. 95-101)", story: "The Saubha airship shattered by Krishna's club", verse: "SB 10.77.34", shows: "The pieces fly apart but the centre of mass carries on", fit: "Good" },
      { section: "6.5 Vector product (pp. 101-103)", story: "No story; teach as NCERT does", verse: "", shows: "" },
      { section: "6.6 Angular velocity (pp. 103-105)", story: "Bulls round the threshing post", verse: "SB 5.23.3", shows: "One angular speed, three different linear speeds (v = ωr)", fit: "Strong" },
      { section: "6.7 Torque (pp. 105-109)", story: "Yaśodā pulling the churning rope", verse: "SB 10.9.1-3", shows: "Torque = force × perpendicular distance", fit: "Strong" },
      { section: "6.8 Equilibrium, centre of gravity (pp. 109-114)", story: "Govardhana balanced on one finger like a mushroom", verse: "SB 10.25.19", shows: "Support under the centre of gravity: no net force, no net torque", fit: "Strong" },
      { section: "6.9-6.11 Moment of inertia, rotational dynamics (pp. 114-121)", story: "Mandara as a giant flywheel, turned by the serpent rope", verse: "SB 8.7.1, 8.7.10-13", shows: "Large moment of inertia: hard to start, hard to stop", fit: "Strong" },
      { section: "6.12 Angular momentum (pp. 121-123)", story: "The rāsa circle", verse: "SB 10.33.2-3", shows: "Conservation of angular momentum (picture only)", fit: "Analogy only" },
    ],
    note: "This page is the section map. Full lessons for each section are being prepared for the web.",
  },
];

export const getLesson = (slug: string) => LESSONS.find((l) => l.slug === slug);
export const getOverview = (slug: string) => OVERVIEWS.find((o) => o.slug === slug);
export const ALL_SLUGS = [...OVERVIEWS.map((o) => o.slug), ...LESSONS.map((l) => l.slug)];

export function booksSitemap(siteUrl: string) {
  const lastModified = new Date(LAST_CHECKED);
  return [
    { url: `${siteUrl}/books`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${siteUrl}/books/${BOOK_SLUG}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 },
    ...ALL_SLUGS.map((s) => ({ url: `${siteUrl}/books/${BOOK_SLUG}/${s}`, lastModified, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
