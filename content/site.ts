/** Every string, number, link, list and photo on the site. Components hold no copy. */

export type Link = { readonly label: string; readonly href: string };
export type Tone = "sand" | "dusk" | "gold" | "clay";

/**
 * One photo slot. With `src` it renders the photo; without, the gradient placeholder showing
 * `label` and `shot` (the brief for the photo to take).
 */
export type PhotoSlot = {
  readonly src?: string;
  readonly alt: string;
  readonly label: string;
  readonly shot?: string;
  readonly tone: Tone;
  /** CSS object-position: the focal point kept in frame when the crop is tight. */
  readonly position?: string;
  readonly sizes: string;
  readonly priority?: boolean;
};

const REGISTER = "https://app.jackrabbitclass.com/regv2.asp?id=558176";

export const business = {
  name: "Golden Dragon Afterschool",
  shortName: "Golden Dragon",
  alternateName: "HWGD Academy",
  street: "4040 Sorrento Valley Blvd, Suite C",
  city: "San Diego",
  region: "CA",
  postalCode: "92121",
  country: "US",
  phone: "(858) 568-6542",
  phoneHref: "tel:+18585686542",
  registerUrl: REGISTER,
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
      label: "Mon to Fri 9:00 AM to 6:00 PM",
    },
    { days: ["Saturday"], opens: "10:00", closes: "18:00", label: "Sat 10:00 AM to 6:00 PM" },
  ],
} as const;

/** Set NEXT_PUBLIC_SITE_URL to the live origin for absolute URLs in metadata and JSON-LD. */
export const siteUrl: string | undefined = process.env.NEXT_PUBLIC_SITE_URL || undefined;

export const homeMeta = {
  title: "Golden Dragon Afterschool | After school, enrichment, camps and martial arts in San Diego",
  titleTemplate: "%s | Golden Dragon Afterschool",
  description:
    "School pickup, homework help, enrichment and martial arts in Sorrento Valley, San Diego, until 6:00 PM.",
} as const;

/** Routes that render a title only for now. */
export const pages = {
  afterSchool: {
    title: "After School",
    description:
      "Daily bus pickup, homework help and enrichment for elementary and middle school students in San Diego.",
  },
  enrichment: {
    title: "Enrichment",
    description:
      "Languages, STEM, arts and performance classes at Golden Dragon Afterschool in Sorrento Valley, San Diego.",
  },
  camps: {
    title: "Camps",
    description:
      "Full-day and half-day camp weeks that mix academics, arts, STEM and sport in Sorrento Valley, San Diego.",
  },
  martialArts: {
    title: "Martial Arts",
    description:
      "Structured, age-appropriate martial arts training for kindergarten to grade 8 in Sorrento Valley, San Diego.",
  },
  about: {
    title: "About",
    description:
      "Golden Dragon Afterschool (HWGD Academy) is an after-school, enrichment, camp and martial arts program in San Diego.",
  },
  contact: {
    title: "Contact",
    description:
      "Visit Golden Dragon Afterschool at 4040 Sorrento Valley Blvd, Suite C, San Diego, or call (858) 568-6542.",
  },
} as const;

export const nav = {
  label: "Main",
  brand: { label: business.shortName, href: "/" },
  // Root-relative so the anchors also work from the inner pages.
  links: [
    { label: "After School", href: "/#afternoon" },
    { label: "Camps", href: "/#programs" },
    { label: "Martial Arts", href: "/#programs" },
    { label: "Enrichment", href: "/#classes" },
    { label: "Visit", href: "/#visit" },
  ],
  cta: { label: "Register", href: REGISTER },
} as const satisfies { label: string; brand: Link; links: readonly Link[]; cta: Link };

export const hero = {
  headline: ["Busy, safe", "and happy."],
  body: "School pickup, homework help, enrichment and martial arts in Sorrento Valley, until 6:00 PM.",
  reveal: ["After school,", "brighter."],
  photo: {
    src: "/img/hero-4k.jpg",
    alt: "A smiling girl in a pink dress raises her hand while classmates stand beside her in the studio",
    label: "Opening photo",
    tone: "dusk",
    position: "center 30%",
    // A cover-fit photo is as wide as the taller side demands, so tall screens are sized by height.
    sizes: "(max-aspect-ratio: 3/2) 150vh, 100vw",
    priority: true,
  } as PhotoSlot,
} as const;

const PRELOADER_SIZES = "(min-width: 700px) 56vw, 86vw";

/** Photo sequence on the first homepage load of a session. The last photo opens into the hero. */
export const preloader = {
  photos: [
    { src: "/img/row-pickup.jpg", sizes: PRELOADER_SIZES },
    { src: "/img/row-enrichment.jpg", sizes: PRELOADER_SIZES },
    { src: "/img/pair-art.jpg", sizes: PRELOADER_SIZES },
    { src: "/img/row-movement.jpg", sizes: PRELOADER_SIZES },
    hero.photo,
  ] as readonly Pick<PhotoSlot, "src" | "position" | "sizes">[],
  /** Frame width in vw at each cut. The hero photo starts at the last step. */
  frame: { wideQuery: "(min-width: 700px)", wide: [26, 34, 44, 56], narrow: [56, 66, 76, 86] },
  /** Seconds. */
  timing: { cut: 0.45, open: 0.9, minimum: 2.2, giveUpAfter: 5 },
} as const;

export const statement = {
  ariaLabel: "What we do",
  lines: [
    "We collect your child",
    "from school, finish",
    "the homework and",
    "fill what is left",
    "with things worth talking",
    "about at dinner.",
  ],
} as const;

export const fullPhoto = {
  ariaLabel: "Photograph",
  title: ["Where the afternoon", "happens."],
  photo: {
    src: "/img/full.jpg",
    alt: "Children in red costumes performing on stage",
    label: "Full-screen photo",
    shot: "Wide shot of the main room in full swing, late afternoon light",
    tone: "dusk",
    // Cover-fit in an 80vh frame: tall screens are sized by height.
    sizes: "(max-aspect-ratio: 6/5) 120vh, 97vw",
  } as PhotoSlot,
} as const;

export type AfternoonPart = {
  readonly title: string;
  readonly body: string;
  readonly photo: PhotoSlot;
};

export const afternoon = {
  title: "Four parts, every school day.",
  parts: [
    {
      title: "Pickup",
      body: "Our bus meets your child at school dismissal. Staff check every student in when they arrive.",
      photo: {
        src: "/img/row-pickup.jpg",
        alt: "A student with a staff member in an HWGD shirt",
        label: "Photo",
        shot: "The bus at the school gate, children climbing on",
        tone: "gold",
        position: "80% center",
        sizes: "(min-width: 700px) 44vw, 88vw",
      },
    },
    {
      title: "Homework",
      body: "Grade-level homework help and tutoring come first, so evenings at home stay free.",
      photo: {
        src: "/img/row-homework.jpg",
        alt: "A girl reaching across a board game at a table beside a younger student",
        label: "Photo",
        shot: "Two students and a teacher over one workbook",
        tone: "sand",
        sizes: "(min-width: 700px) 44vw, 88vw",
      },
    },
    {
      title: "Enrichment",
      body: "Twelve classes to choose from, including Chinese, chess, robotics and acting. Most welcome beginners.",
      photo: {
        src: "/img/row-enrichment.jpg",
        alt: "Students running robots on a competition mat",
        label: "Photo",
        shot: "A class in session: chess boards or the robotics table",
        tone: "dusk",
        sizes: "(min-width: 700px) 44vw, 88vw",
      },
    },
    {
      title: "Movement",
      body: "Martial arts, acrobatics, dance and conditioning, then parent pickup before 6:00 PM.",
      photo: {
        src: "/img/row-movement.jpg",
        alt: "Three girls in wushu competition uniforms",
        label: "Photo",
        shot: "Martial arts floor, the whole line mid-form",
        tone: "clay",
        position: "center 25%",
        sizes: "(min-width: 700px) 44vw, 88vw",
      },
    },
  ] as readonly AfternoonPart[],
} as const;

export const numbers = {
  ariaLabel: "In numbers",
  items: [
    { label: "Students enrolled", value: "200+" },
    { label: "Enrichment classes", value: "12" },
    { label: "Pickup, Monday to Friday", value: "6:00 pm" },
  ] as readonly { readonly label: string; readonly value: string }[],
} as const;

export type Program = {
  readonly title: string;
  readonly body: string;
  readonly note: string;
  readonly link: Link;
  readonly surface: "tangerine" | "sun" | "sage" | "lilac";
  readonly photo: PhotoSlot;
};

export const programs = {
  ariaLabel: "Programs",
  cards: [
    {
      title: "After School",
      body: "Daily bus pickup, homework help and enrichment for elementary and middle school students.",
      note: "Sample: rates to come from the school",
      link: { label: "Explore after school", href: "#visit" },
      surface: "tangerine",
      photo: {
        src: "/img/col-afterschool.jpg",
        alt: "A girl working with modelling clay at a table with a teacher and a classmate",
        label: "Photo",
        tone: "sand",
        sizes: "(min-width: 1100px) 22vw, (min-width: 700px) 46vw, 92vw",
      },
    },
    {
      title: "Summer Camps",
      body: "Full-day and half-day weeks that mix academics, arts, STEM and sport, with multi-week discounts.",
      note: "Sample: 2027 dates to come",
      link: { label: "Explore camps", href: "#visit" },
      surface: "sun",
      photo: {
        src: "/img/col-camps.jpg",
        alt: "Children on a climbing wall",
        label: "Photo",
        tone: "gold",
        sizes: "(min-width: 1100px) 22vw, (min-width: 700px) 46vw, 92vw",
      },
    },
    {
      title: "Martial Arts",
      body: "Structured, age-appropriate training for kindergarten to grade 8, with a path to tournaments.",
      note: "Sample: schedule to come",
      link: { label: "Explore martial arts", href: "#visit" },
      surface: "sage",
      photo: {
        src: "/img/col-martial.jpg",
        alt: "Two children stretching in team uniforms",
        label: "Photo",
        tone: "dusk",
        position: "center 18%",
        sizes: "(min-width: 1100px) 22vw, (min-width: 700px) 46vw, 92vw",
      },
    },
    {
      title: "Twelve classes",
      body: "Languages, STEM, arts and performance. Children pick classes by interest, age and schedule.",
      note: "Sample: class times to come",
      link: { label: "See every class", href: "#classes" },
      surface: "lilac",
      photo: {
        src: "/img/col-enrichment.jpg",
        alt: "A girl playing chess",
        label: "Photo",
        tone: "clay",
        sizes: "(min-width: 1100px) 22vw, (min-width: 700px) 46vw, 92vw",
      },
    },
  ] as readonly Program[],
} as const;

export type ClassItem = {
  readonly name: string;
  readonly category: string;
  /** Hover photo. Classes without one show a flat color. */
  readonly preview?: string;
};

export const classes = {
  ariaLabel: "Twelve classes",
  previewLabel: "Photo",
  previewSizes: "390px",
  items: [
    { name: "Chinese", category: "Language", preview: "/img/peek-chinese.jpg" },
    { name: "Language Arts", category: "English" },
    { name: "Chess", category: "Strategy", preview: "/img/peek-chess.jpg" },
    { name: "Creative Arts", category: "Art", preview: "/img/peek-art.jpg" },
    { name: "Acting", category: "Performance" },
    { name: "Dance", category: "Performance", preview: "/img/peek-dance.jpg" },
    { name: "First Lego League", category: "STEM", preview: "/img/peek-lego.jpg" },
    { name: "Science Studies", category: "STEM", preview: "/img/peek-science.jpg" },
    { name: "Martial Art", category: "Movement", preview: "/img/peek-martial.jpg" },
    { name: "Fitness", category: "Movement", preview: "/img/peek-fitness.jpg" },
    { name: "Acrobatics", category: "Movement" },
    { name: "Strength & Conditioning", category: "Movement" },
  ] as readonly ClassItem[],
} as const;

export const photoBand = {
  ariaLabel: "Photograph",
  title: ["Every day", "until six."],
  photo: {
    src: "/img/band.jpg",
    alt: "The art room with student paintings on display",
    label: "Full-width photo",
    shot: "Parents arriving at pickup, warm evening light through the door",
    tone: "gold",
    sizes: "(max-aspect-ratio: 6/5) 120vh, 97vw",
  } as PhotoSlot,
} as const;

export const visit = {
  title: ["Come see", "an afternoon."],
  tour: { label: "Book a tour", href: "#visit" },
  register: { label: "Register online", href: REGISTER },
  where: {
    label: "Where",
    lines: [business.street, `${business.city}, ${business.region} ${business.postalCode}`],
  },
  call: { label: "Call" },
  open: { label: "Open", lines: business.hours.map((h) => h.label) },
  footer: {
    name: business.name,
    note: "Concept demo. Rates and class times are placeholders.",
  },
} as const;
