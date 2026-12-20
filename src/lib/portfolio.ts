const github = "https://github.com/SCASTELLANO6044";
const goodMeals = "https://goodmeals.es/";

export const profile = {
  name: "Sergio Castellano",
  fullName: "Sergio Teodoro Castellano Betancor",
  email: "sergiocastellanotrabajo@gmail.com",
  github,
  linkedin: "https://www.linkedin.com/in/sergiotcastellano/",
  photo: "/images/sergio.jpg",
};

export type Slide = {
  image?: string;
  website?: string;
  alt?: string;
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  stack: readonly string[];
  repository: string;
  website?: string;
  image?: string;
  imageAlt?: string;
  tone: string;
  slides?: Slide[];
};

export const projects: readonly Project[] = [
  {
    slug: "web7",
    name: "WEB7Devs",
    category: "Web development",
    description:
      "The WEB7Devs site pairs service pages with case studies and a project enquiry form.",
    stack: ["Next.js", "TypeScript", "React"],
    repository: `${github}/Web-7-website`,
    website: "https://web7devs.com",
    image: "/images/web7.webp",
    imageAlt:
      "The Web 7 Studio website with red sculptural artwork and Spanish typography",
    tone: "ink",
    slides: [
      {
        image: "/images/ember.webp",
        title: "Studio artwork",
        body: "The homepage combines animated artwork with large Spanish headlines.",
      },
      {
        image: "/images/kitchen.webp",
        title: "Good Meals",
        body: "One of the studio’s case studies, a meal subscription site with a weekly menu.",
      },
      {
        image: "/images/jose-acosta.webp",
        title: "José Acosta",
        body: "A monochrome developer portfolio featured in the studio’s work.",
      },
      {
        image: "/images/web7-mark.webp",
        title: "WEB7",
        body: "The studio’s black and white wordmark.",
      },
      {
        title: "Enquiries",
        body: "The contact API checks each submission before sending it through Resend.",
      },
    ],
  },
  {
    slug: "aristeo",
    name: "Aristeo",
    category: "Web development",
    description:
      "A cheesecake menu for a bakery in Las Palmas de Gran Canaria. Customers choose a flavour and size, then request pickup via WhatsApp.",
    stack: ["Next.js", "TypeScript", "GSAP"],
    repository: `https://aristeo-ten.vercel.app/`,
    image: "/images/aristeo.webp",
    imageAlt: "A slice of cheesecake beside an orange Aristeo box",
    tone: "red",
    slides: [
      {
        image: "/images/aristeo-menu.webp",
        alt: "Pistachio and classic cheesecake slices on a café table",
        title: "Menu",
        body: "Each flavour lists prices by the slice and for three sizes of whole cake.",
      },
      {
        title: "Pickup orders",
        body: "An animated receipt shows the order before WhatsApp opens with a message asking the bakery to confirm availability.",
      },
    ],
  },
  {
    slug: "good-meals",
    name: "Good Meals",
    category: "Web development",
    description:
      "A weekly menu for a meal subscription service. Each dish opens on its own page.",
    stack: ["TypeScript", "CSS", "PHP"],
    repository: `${github}/Good-meals-website`,
    website: goodMeals,
    image: "/images/kitchen.webp",
    imageAlt: "The Good Meals homepage with a tray of chicken, rice and vegetables",
    tone: "green",
    slides: [
      {
        image: "/images/good-meals.webp",
        website: goodMeals,
        title: "Homepage photography",
        body: "The homepage opens with a single dish from the weekly menu.",
      },
      {
        image: "/images/meals.webp",
        title: "Meal selection",
        body: "Customers can browse individual dishes before choosing a plan.",
      },
      {
        image: "/images/menu.webp",
        title: "Weekly menu",
        body: "A sample week from the Good Meals kitchen.",
      },
    ],
  },
  {
    slug: "myhome",
    name: "MyHome",
    category: "Mobile app",
    description:
      "An iPhone remote for Google TV and Android TV. The phone talks to a companion app on the TV over home Wi-Fi.",
    stack: ["React Native", "Expo", "Android TV"],
    repository: `${github}/MyHome`,
    image: "/images/myhome.webp",
    imageAlt: "MyHome’s directional pad and playback controls",
    tone: "blue",
    slides: [
      {
        image: "/images/myhome-apps.webp",
        title: "App shortcuts",
        body: "Launch an app on the TV directly from the phone.",
      },
      {
        image: "/images/myhome-mark.webp",
        title: "Home Screen",
        body: "The TV companion serves a web remote that can be saved to the iPhone Home Screen.",
      },
    ],
  },
  {
    slug: "ai-coursework",
    name: "BIE-ZUM · Artificial Intelligence",
    category: "University work",
    description:
      "Java assignments for the artificial intelligence course at Czech Technical University.",
    stack: ["Java", "Artificial intelligence"],
    repository: `${github}/BIE-ZUM-Artificial-intelligence`,
    tone: "yellow",
    slides: [
      {
        image: "/images/river-crossing.webp",
        title: "River crossing",
        body: "A handwritten search tree maps how a farmer can get a wolf, a goat and a cabbage across a river safely.",
      },
    ],
  },
  {
    slug: "tft-ai",
    name: "TFT-AI",
    category: "Machine learning",
    description:
      "A desktop app for training and testing a skin lesion classifier on the HAM10000 dataset.",
    stack: ["Python", "TensorFlow", "CustomTkinter"],
    repository: `${github}/TFT-AI`,
    image: "/images/tft-ai.png",
    imageAlt:
      "The TFT-AI application with an image area and prediction controls",
    tone: "blue",
    slides: [
      {
        image: "/images/confusion-matrix.webp",
        title: "Confusion matrix",
        body: "Each row shows the true label. The columns show the model’s predictions across seven classes.",
      },
      {
        title: "Training",
        body: "TensorFlow trains a convolutional network and saves the model on the first run.",
      },
      {
        title: "Prediction",
        body: "The desktop interface loads the saved model to classify new images without retraining.",
      },
    ],
  },
  {
    slug: "mal-de-altura",
    name: "Mal de Altura Records",
    category: "Web development",
    description:
      "A site for an independent record label and recording studio in Gran Canaria.",
    stack: ["JavaScript", "HTML", "CSS"],
    repository: `${github}/Website-Mal-de-altura-records`,
    image: "/images/mal-de-altura.webp",
    imageAlt:
      "Musicians and producers working in the Mal de Altura recording studio",
    tone: "rose",
    slides: [
      {
        image: "/images/corvus.webp",
        title: "Corvus",
        body: "The artist directory pairs portraits with music links.",
      },
      {
        image: "/images/artist.webp",
        title: "Glezsee",
        body: "Release artwork from the label’s catalogue.",
      },
      {
        image: "/images/sound.webp",
        title: "Mixing desk",
        body: "The studio offers recording, mixing and mastering.",
      },
      {
        image: "/images/booth.webp",
        title: "Control room",
        body: "A look inside the Gran Canaria studio.",
      },
      {
        image: "/images/flag.webp",
        title: "Sin Mesura",
        body: "Cover artwork from the releases section.",
      },
      {
        image: "/images/coast.webp",
        title: "Octavio",
        body: "A photograph from the release catalogue.",
      },
      {
        image: "/images/record.webp",
        title: "Cokodrill",
        body: "The site brings the label’s releases together with its Spotify playlist.",
      },
    ],
  },
  {
    slug: "facturas-muji",
    name: "Facturas Muji",
    category: "Desktop software",
    description:
      "A Windows tool for renaming invoice files in batches. Preview the new filenames before applying them.",
    stack: ["Tauri", "Rust", "Next.js"],
    repository: `${github}/Facturas-Muji`,
    website: "https://facturas-muji.vercel.app/",
    image: "/images/facturas-muji.webp",
    imageAlt: "The Facturas Muji desktop application's file-renaming interface",
    tone: "sand",
    slides: [
      {
        image: "/images/muji-icon.webp",
        title: "Facturas Muji",
        body: "The desktop app pairs a Next.js interface with a Rust file manager.",
      },
      {
        title: "Numbering",
        body: "Choose a prefix and a starting number, then reserve any numbers you need to skip.",
      },
      {
        title: "Undo",
        body: "Rust handles the file operations and can reverse the last batch of changes.",
      },
    ],
  },
  {
    slug: "important-topic",
    name: "Important Topic",
    category: "Interactive website",
    description:
      "A proposal in two buttons. Every time you choose No, the Yes button grows. Choosing Yes fills the screen with confetti.",
    stack: ["Next.js", "React", "TypeScript"],
    repository: `${github}/Important-topic`,
    website: "https://important-topic.vercel.app/",
    image: "/images/important-topic.webp",
    imageAlt: "A proposal with Yes and No buttons above three photographs",
    tone: "rose",
  },
  {
    slug: "goals",
    name: "Goals",
    category: "Web app",
    description:
      "A personal goal tracker with individual profiles and Supabase authentication.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    repository: `${github}/Goals`,
    image: "/images/goals.webp",
    imageAlt: "Goals artwork with green steps rising through a mountain range",
    tone: "green",
    slides: [
      {
        image: "/images/goals-mark.webp",
        title: "Goals",
        body: "Each user has a profile page with a personal URL.",
      },
    ],
  },
  {
    slug: "easy-query",
    name: "Easy Query",
    category: "Developer tools",
    description: "A VS Code extension for working with SQL queries.",
    stack: ["JavaScript", "VS Code", "SQL"],
    repository: `${github}/Easy_query`,
    tone: "green",
  },
  {
    slug: "rails-api",
    name: "Rails API",
    category: "Backend development",
    description: "A Ruby on Rails API with user authentication.",
    stack: ["Ruby", "Rails"],
    repository: `${github}/Rails-API-with-Authentication`,
    tone: "red",
  },
  {
    slug: "dynamic-programming",
    name: "Dynamic programming",
    category: "University work",
    description:
      "Dynamic programming exercises for the P3 course at ULPGC. Each example includes instructions for running it.",
    stack: ["Python", "Algorithms"],
    repository: `${github}/ULPGC-P3-Dynamic-Programming`,
    tone: "blue",
  },
  {
    slug: "formal-verification",
    name: "Formal verification",
    category: "University work",
    description: "Coursework on verifying Ada programs with SPARK.",
    stack: ["Ada", "SPARK"],
    repository: `${github}/Ada-Sprak-Verificacion-formal`,
    tone: "sand",
  },
  {
    slug: "windows-cleaner",
    name: "Windows folder cleaner",
    category: "Developer tools",
    description:
      "A PowerShell script that clears a folder using parallel workers.",
    stack: ["PowerShell", "Windows"],
    repository: `${github}/Multithreating-delete-windows`,
    tone: "blue",
  },
  {
    slug: "clothing-shop",
    name: "Online clothing shop",
    category: "University work",
    description:
      "An online shop built over three sprints for the web applications course at ULPGC.",
    stack: ["CSS", "Web applications"],
    repository: `${github}/DAW1-OnlineClothingShop`,
    tone: "rose",
  },
  {
    slug: "middleware",
    name: "Middleware architecture",
    category: "University work",
    description: "JavaScript coursework for Middleware Architecture 2.",
    stack: ["JavaScript", "Middleware"],
    repository: `${github}/NIE-AM2-Middleware-Architecture-2`,
    tone: "yellow",
  },
  {
    slug: "flat-helper",
    name: "Find a Flat",
    category: "Java projects",
    description:
      "A Java project for apartment searches. The source is on the develop branch.",
    stack: ["Java"],
    repository: `${github}/Find-a-flat-helper`,
    tone: "green",
  },
  {
    slug: "money-calculator",
    name: "Money Calculator",
    category: "Java projects",
    description: "A calculator for monetary amounts, written in Java.",
    stack: ["Java"],
    repository: `${github}/MoneyCalculator`,
    tone: "sand",
  },
];

export const projectHref = (project: Project) =>
  project.slug === "web7" ? "/work/" : `/work/${project.slug}/`;

export const cover = (project: Project) =>
  project.image ?? `/images/${project.slug}.svg`;
