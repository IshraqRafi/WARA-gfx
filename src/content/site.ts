// Shared site facts and content for the v1 upgrade. No prices, no invented numbers.

export const site = {
  name: "WARA gfx",
  url: "https://wara-gfx.vercel.app",
  email: "abdullahishraqrafi@gmail.com",
  whatsapp: { display: "+880 1906 068 821", href: "https://wa.me/8801906068821" },
};

const auditBody =
  "Hi WARA gfx,\n\nPlease run a free 2-minute audit of my website.\n\nWebsite URL: \n";

export const auditLinks = {
  email: `mailto:${site.email}?subject=${encodeURIComponent("Free 2-Minute Audit")}&body=${encodeURIComponent(auditBody)}`,
  whatsapp: `${site.whatsapp.href}?text=${encodeURIComponent(auditBody)}`,
};

const sampleBody =
  "Hi WARA gfx,\n\nI'd like a free 30-second sample.\n\nLink to raw files (Drive / Dropbox):\n";
export const sampleLink = `mailto:${site.email}?subject=${encodeURIComponent("Free 30-second sample")}&body=${encodeURIComponent(sampleBody)}`;

export const emailLink = `mailto:${site.email}?subject=${encodeURIComponent("New project")}`;

export interface Service {
  title: string;
  body: string;
  out: string;
}

export const videoServices: Service[] = [
  {
    title: "Short-form reels & ads",
    body: "Long recordings cut into vertical clips with a hook in the first second, clean captions and a pace that holds.",
    out: "Reels · Shorts · TikTok · Ads",
  },
  {
    title: "YouTube editing & packaging",
    body: "Full edits plus packaging: a few title options and a thumbnail designed to be read at a glance.",
    out: "Long-form edit · title options · thumbnail",
  },
  {
    title: "Client testimonials & brand videos",
    body: "Your happiest clients and your brand, edited into short films that do the selling for you, plus cutdowns for social.",
    out: "Long cut · social cutdowns · website section",
  },
];

export const webServices: Service[] = [
  {
    title: "Website redesigns for US businesses",
    body: "Dated or cluttered sites rebuilt around one clear offer and one clear next step, on desktop and on the phone.",
    out: "New layout · rewritten sections · launch-ready build",
  },
  {
    title: "Mobile UX & speed fixes",
    body: "The phone version fixed where visitors drop off: cramped tap targets, jumping layouts, heavy images and slow loads.",
    out: "Mobile audit · fixes · before / after check",
  },
  {
    title: "Interactive 3D venue previews",
    body: "Customers look around a seat, room or table in 3D before they book, embedded in your existing website.",
    out: "3D scene · embed for your site",
  },
];

export interface Client {
  name: string;
  descriptor: string;
  format: string;
  href?: string;
  linkLabel?: string;
}

export const clients: Client[] = [
  {
    name: "Audio Sause",
    descriptor: "Rap stories told in 60 seconds",
    format: "YouTube Shorts",
    href: "https://www.youtube.com/@audiosause",
    linkLabel: "youtube.com/@audiosause",
  },
  {
    name: "The Haylo",
    descriptor: "Instagram",
    format: "Instagram Reels",
    href: "https://www.instagram.com/thehaylo/",
    linkLabel: "instagram.com/thehaylo",
  },
  {
    name: "Properties by Guru",
    descriptor: "Real estate",
    format: "Instagram Reels",
    href: "https://www.instagram.com/propertiesbyguru/",
    linkLabel: "instagram.com/propertiesbyguru",
  },
  {
    name: "Rhino Shield NY",
    descriptor: "Home and business coatings, New York",
    format: "Brand video",
    href: "https://rhinoshieldny.com",
    linkLabel: "rhinoshieldny.com",
  },
  {
    name: "Md. Selim Uddin",
    descriptor: "Member of Parliament, Bangladesh",
    format: "Public communication",
  },
];

export interface Demo {
  name: string;
  body: string;
  href: string;
  thumb: string;
  alt: string;
}

export const demos: Demo[] = [
  {
    name: "Cinema seat view",
    body: "Tap a seat and fly down to its eye-level view of the screen.",
    href: "https://cinema-seat-view-kappa.vercel.app",
    thumb: "/demos/cinema.webp",
    alt: "Cinema hall overview with rows of seats facing the screen",
  },
  {
    name: "Hotel rooms",
    body: "Browse floors, then walk inside a room to see the view.",
    href: "https://hotel-room-view.vercel.app",
    thumb: "/demos/hotel.webp",
    alt: "Hotel floor with rooms visible from above",
  },
  {
    name: "Hospital cabins",
    body: "Preview wards and cabins, and see which rooms are free.",
    href: "https://hospital-view-two.vercel.app",
    thumb: "/demos/hospital.webp",
    alt: "Hospital floor with cabins and wards",
  },
  {
    name: "Stadium seats",
    body: "Pick a stand and seat, then see how close you are to the pitch.",
    href: "https://stadium-view-eight.vercel.app",
    thumb: "/demos/stadium.webp",
    alt: "Floodlit cricket stadium seen from above",
  },
  {
    name: "Café tables",
    body: "Sit at a table, look around, and check the zone.",
    href: "https://cafe-view-eta.vercel.app",
    thumb: "/demos/cafe.webp",
    alt: "Two-floor café with tables and a terrace",
  },
];

export const showcase = {
  name: "Interactive 3D venue previews",
  body: "All five venue prototypes on one page.",
  href: "https://venue-demos-black.vercel.app",
};

export const app = {
  name: "WARA",
  line: "A Flutter and Firebase workflow app for agency managers and editors: projects, claims, verification and in-app notifications, all in real time.",
  stack: "Flutter · Firebase · Riverpod",
  href: "https://github.com/IshraqRafi/WARA-Mobile-App",
};

export interface AuditCheck {
  title: string;
  why: string;
  check: string;
}

export const auditChecks: AuditCheck[] = [
  {
    title: "Above-the-fold clarity on a phone",
    why: "If a visitor can't tell what you do and what to do next in the first screen, they leave.",
    check: "Open your homepage on your phone. Before scrolling, can you say what the business offers and where to tap?",
  },
  {
    title: "Tap targets & thumb reach",
    why: "Small or crowded buttons get missed or mistapped, and a missed button is a missed enquiry.",
    check: "Try your main button and menu with one thumb. If you have to aim, or hit the wrong link, they're too small or too close.",
  },
  {
    title: "Text readable without pinching",
    why: "If the text needs a pinch to read, most people won't bother reading the offer.",
    check: "Hold the phone at arm's length. If you pinch to read a paragraph, a label or the menu, the type is too small.",
  },
  {
    title: "Layout shift & jumping buttons",
    why: "Buttons that move while the page loads get tapped by accident, or missed just as someone reaches for them.",
    check: "Reload the page on your phone and watch the first screen. Note anything that jumps after it appears.",
  },
  {
    title: "Image weight & 4G load speed",
    why: "A slow first screen loses visitors before they see what you offer.",
    check: "Turn off Wi-Fi and load the page on mobile data. If the first screen stays blank or fills in slowly, images are likely too heavy.",
  },
  {
    title: "Click-to-call & form friction",
    why: "If calling or sending an enquiry is awkward on a phone, the lead stops right there.",
    check: "Tap your phone number: it should start a call. Then open your form and see if every field is easy to fill with the keyboard up.",
  },
  {
    title: "Navigation clutter",
    why: "A crowded menu hides the one action that matters: contacting or booking you.",
    check: "Open the menu on your phone. Can you spot how to contact or book you at a glance?",
  },
  {
    title: "Sideways scrolling & cut-off content",
    why: "A page that slides sideways or cuts off text looks broken, and visitors trust it less.",
    check: "Scroll your homepage on a phone and try swiping sideways. If it moves, or text runs off the edge, the layout is breaking.",
  },
];

export const ndaNote =
  "About 90% of our client work stays private under NDA. So instead of showing it, we share the exact checklist we run.";
