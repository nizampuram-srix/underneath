// All the words on the site live here. Edit this file, not surface.js.
// Fill your details in the "me" object below. An empty '' means "hide it". Nothing is invented.
// Special characters are written as \u escapes on purpose (\u00b7 is the middle dot).

const me = {
  email: '',
  linkedin: '',
  github: 'https://github.com/nizampuram-srix',
  city: '',
  anchor: { repo: '', year: '' },
  usbcam: { repo: '', year: '' },
  underneath: { repo: '' },
};

const has = (v) => typeof v === 'string' && v.trim() !== '';
const codeLinks = (repo) => (has(repo) ? [{ label: 'Code', href: repo }] : []);

// True when the main input is a finger (phones, tablets). Then the hint says "Long-press".
// On computers (mouse) the hint says "Shift + hold click".
const touchFirst =
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ?? false);

export const content = {
  site: {
    lang: 'en',
    title: 'Nizampuram Srivardhan (srix) \u00b7 UNDERNEATH',
    description:
      'Portfolio of Nizampuram Srivardhan, a first-year B.Tech CSE student who builds apps and tools.',
  },

  person: {
    name: 'Nizampuram Srivardhan',
    handle: 'srix',
    school: 'Anurag University',
    classOf: 2030,
    location: me.city,
  },

  // Header shows these 3 links.
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Portfolio \u00b7 Class of 2030',
    headline: 'I build apps and tools.',
    lead:
      "I'm Srivardhan (srix), a first-year B.Tech CSE student at Anurag University. I am learning C and cybersecurity, and I like to see how things work underneath.",
    actions: [
      { label: 'See my work', href: '#work' },
      { label: 'GitHub', href: me.github },
    ],
    // Shown by src/deep/intro.js after the opening move (or at once if motion is reduced).
    hint: touchFirst ? 'Long-press to look deeper' : 'Shift + hold click to look deeper',
    // The photo file is public/me.jpg. The path is relative so it works on GitHub Pages.
    photo: {
      src: './me.jpg',
      alt: 'Portrait of Srivardhan: a young man with short dark hair and a dark shirt, in front of a light background.',
      caption: 'srix \u00b7 Class of 2030',
    },
    // Three short lines, made only from my own facts:
    // analytical skills / can work for hours without breaks / consistent.
    facts: [
      'I think problems through.',
      'Hours of focus, no breaks.',
      'Consistent, day after day.',
    ],
  },

  about: {
    heading: 'About',
    paragraphs: [
      "I'm Nizampuram Srivardhan, a first-year B.Tech CSE student at Anurag University, class of 2030. Online I go by srix.",
      'I build apps and tools, and I learn by making things that work.',
      'Right now I am learning C and cybersecurity. I want to understand what a computer really does under the page. That is also why this site is built the way it is.',
    ],
  },

  work: {
    heading: 'Work',
    intro: 'Things I have built.',
    projects: [
      {
        id: 'work-anchor',
        title: 'Anchor',
        kind: 'Mobile app',
        year: me.anchor.year,
        tagline: 'An app with two roles: Circle and Patient.',
        description: 'Anchor has games, a Today timeline and a Family tab.',
        study: ['The app is built with Flutter, and Firebase is the backend.'],
        tags: ['Flutter', 'Firebase'],
        links: codeLinks(me.anchor.repo),
        placeholder: false,
      },
      {
        id: 'work-usbcam',
        title: 'USBCam Clone',
        kind: 'Android app + Windows client',
        year: me.usbcam.year,
        tagline: 'Turns an Android phone into a USB webcam for Windows.',
        description:
          'A Kotlin app runs on the phone. A Python client runs on the Windows PC.',
        study: [
          'The phone and the PC each run their own piece. Together they let Windows use the phone as a USB webcam.',
        ],
        tags: ['Kotlin', 'Python', 'Android', 'Windows'],
        links: codeLinks(me.usbcam.repo),
        placeholder: false,
      },
      {
        id: 'work-underneath',
        title: 'UNDERNEATH',
        kind: 'Website \u00b7 this one',
        year: '2026',
        tagline: 'This portfolio.',
        description:
          'The page is the top layer. The idea is to show what is underneath it: the HTML, the code, the bytes and the bits.',
        study: [
          'It is built with plain JavaScript and Vite. No frameworks and no paid services.',
          'The Surface comes first. The glass lens and the deeper layers are added step by step.',
        ],
        tags: ['JavaScript', 'Vite', 'CSS'],
        links: codeLinks(me.underneath.repo),
        placeholder: false,
      },
    ],
  },

  stack: {
    heading: 'Stack',
    groups: [
      {
        name: 'Building with',
        items: ['Flutter', 'Firebase', 'Kotlin', 'Python', 'JavaScript', 'HTML + CSS'],
      },
      { name: 'Learning', items: ['C', 'Cybersecurity'] },
      { name: 'Tools', items: ['Git', 'GitHub', 'Vite', 'PowerShell'] },
    ],
  },

  now: {
    heading: 'Now',
    items: [
      'Learning C.',
      'Learning cybersecurity.',
      'Building this portfolio, UNDERNEATH, one step at a time.',
      'Working on Anchor.',
    ],
  },

  contact: {
    heading: 'Contact',
    text:
      (has(me.email)
        ? 'Email is the best place to start.'
        : 'GitHub is the best place to find me.') +
      (has(me.city) ? ` I am based in ${me.city}.` : ''),
    // "text" is the plain text shown on the Surface (main.js) so nobody needs the secret layer.
    // Items with no value are left out.
    links: [
      has(me.email) && { label: 'Email', href: `mailto:${me.email}`, text: me.email },
      {
        label: 'GitHub',
        href: me.github,
        text: me.github.replace(/^https?:\/\//, ''),
      },
      has(me.linkedin) && {
        label: 'LinkedIn',
        href: me.linkedin,
        text: me.linkedin.replace(/^https?:\/\//, ''),
      },
    ].filter(Boolean),
  },

  // Step 6: the secret 5th layer (src/deep/human.js).
  human: {
    label: 'LAYER 5 \u00b7 HUMAN',
    lines: [
      'Underneath all of it, there is a person.',
      'That is me. Srivardhan.',
      'And on the other side of the screen, there is you.',
    ],
    panelTitle: 'What this page can already see about you',
    privacy: 'Read on your device. Sent nowhere.',
    showCode: 'Show the code',
    hideCode: 'Hide the code',
    back: 'Back to the surface',
  },

  // Step 6: the optional hum (src/deep/sound.js).
  sound: {
    label: 'Depth hum',
    on: 'Sound is on. Press to turn it off.',
    off: 'Sound is off. Press to turn it on.',
  },
};

export default content;