'use strict';
/*
 * Site Settings (editable in Admin → Website Settings). Values are JSON in the `settings` table;
 * anything not saved falls back to DEFAULTS. Empty contact values hide the related UI.
 */
const { q } = require('./db');

const L = (name) => `/assets/photos/${name}.webp`; // illustrative images shipped with the site

// Each picture is defined once here (address + description) and used in one place only.
// They are AI-generated illustrations: replace them with real Rockford photos after the photo shoot.
const PHOTO = {
  portrait: { src: L('31-spare-home-fallback'), alt: 'A smiling young woman holding books outside a classroom' },
  womanLecturing: { src: L('18-home-journey'), alt: 'A confident young woman delivering a lecture' },
  whiteboardTeacher: { src: L('32-spare-home-programmes'), alt: 'A lecturer giving feedback to students seated around a table' },
  attentive: { src: L('33-spare-programmes-page'), alt: 'A young woman in glasses listening during a lecture' },
  outdoorTalk: { src: L('28-about-page'), alt: 'Young men and women talking in small groups on a leafy veranda' },
  classTeacher: { src: L('29-our-approach-page'), alt: 'A lecturer joining a group discussion in a busy classroom' },
  officeColleagues: { src: L('30-careers-page'), alt: 'Five lecturers and staff talking around a meeting table' },
  lecturerBlazer: { src: L('23-home-careers'), alt: 'Two lecturers in professional attire standing together' },
  lectureClass: { src: L('19-gallery-1-lecturing'), alt: 'A lecturer teaching at a whiteboard while students take notes' },
  teamPresentation: { src: L('20-gallery-2-presentation'), alt: 'A young woman presenting beside a screen of charts' },
  laptopWorkshop: { src: L('22-gallery-4-workshops'), alt: 'A facilitator guiding students through a planning activity with sticky notes' },
  gathered: { src: L('13-how-we-teach-2-interactive-learning'), alt: 'A lecturer leading a discussion with students seated in a circle' },
  presentingGesture: { src: L('14-how-we-teach-3-practical-experiences'), alt: 'A student presenting charts to classmates' },
  guiding: { src: L('15-how-we-teach-4-personal-development'), alt: 'A coach guiding a student over an open notebook' },
  teamProject: { src: L('16-how-we-teach-5-collaborative-activities'), alt: 'Five students working on a team project with a laptop' },
  audienceSpeaker: { src: L('17-how-we-teach-6-confidence-through-participation'), alt: 'A young man speaking in front of an audience' },
  progSpoken: { src: L('24-course-1-spoken-english-and-communication-skills'), alt: 'Students practising conversation in pairs with a lecturer nearby' },
  progCertificate: { src: L('25-course-2-certificate-in-english'), alt: 'A student raising her hand in a classroom' },
  progConfidence: { src: L('26-course-3-confidence-building-and-self-expression'), alt: 'A young man speaking to a group who are applauding' },
  progPersonality: { src: L('27-course-4-personality-development-and-interpersonal-skills'), alt: 'A lecturer giving feedback to a small group of students' },
  treeLaptop: { src: L('02-home-slideshow-2'), alt: 'Two students laughing over a laptop under a large tree' },
  cafeTalk: { src: L('06-what-we-develop-1-spoken-english-and-communication-skills'), alt: 'Two students in a lively conversation at a canteen table' },
  stageSpeech: { src: L('07-what-we-develop-2-confidence-building-and-self-expression'), alt: 'A young woman speaking into a microphone on a stage' },
  libraryHandshake: { src: L('08-what-we-develop-3-personality-development-and-interpersonal-skills'), alt: 'Young people meeting and shaking hands in a library' },
  officeHandshake: { src: L('10-what-we-develop-5-professional-etiquette-and-workplace-readiness'), alt: 'A young man shaking hands with a manager in an office lobby' },
  robotLab: { src: L('11-what-we-develop-6-digital-awareness-and-future-readiness'), alt: 'Two students working with a tablet and a robot arm' },
  interview: { src: L('12-how-we-teach-1-real-world-communication'), alt: 'A young woman answering questions in a practice job interview' },
};
const stock = (p, extra = {}) => ({ ...p, ...extra, stock: true });
const NONE = { src: '', alt: '', stock: false }; // no picture yet: never fill a gap by repeating another one
const DEFAULTS = {
  // Brand
  site_name: 'Rockford Academy',
  tagline: 'Preparing people for opportunity.',
  logo_url: '', // empty = built-in wordmark until the approved logo is uploaded

  // Contact (only confirmed details; empty = hidden)
  contact_address: 'No:49, Nallawatte Rd, Maharagama',
  contact_phone: '011 283 8303',
  contact_phone2: '+94 74 078 8755', // optional second telephone (mobile)
  website_url: 'https://www.rockfordedu.com',
  contact_whatsapp: '94740788755', // international format digits (no + or leading 0), e.g. 94771234567
  contact_email: 'info@rockfordedu.com',
  careers_email: '',
  admissions_email: '',
  opening_hours: '',
  map_embed_url: '', // Google Maps "Embed a map" src URL only
  social: [], // [{ label: 'Instagram', url: 'https://…' }]

  // Notifications (who receives form submissions)
  notify_enquiries_to: '',
  notify_applications_to: '',

  // Analytics & SEO
  ga4_id: '',
  gtm_id: '',
  search_console_verification: '',
  seo_default_description: 'Rockford Academy is an English academy in Sri Lanka preparing young people for the opportunities of tomorrow through spoken English, communication skills, confidence building and personality development.',
  og_image_url: '',

  // Recruitment & privacy
  eoi_enabled: false, // general expression-of-interest form (requires management approval)
  retention_applications_days: 365,
  retention_enquiries_days: 365,
  programme_filter_threshold: 4,

  // Announcement bar (brief: "publish and update … announcements")
  announcement_enabled: false,
  announcement_text: '',
  announcement_link: '',
  announcement_link_label: 'Learn more',
  announcement_start: '', // YYYY-MM-DD, Sri Lanka time
  announcement_end: '',

  // Homepage hero slideshow: up to 5 photos beside the headline.
  hero_slides: [PHOTO.treeLaptop, PHOTO.portrait].map((p) => stock(p)),

  // Homepage copy
  home_hero_eyebrow: 'A world of opportunity',
  home_hero_line1: 'Beyond English.',
  home_hero_line2: 'Beyond the Classroom.',
  home_hero_sub: 'Preparing young people for the opportunities of tomorrow through communication, confidence and personal development.',
  home_about_statement: 'The world needs more than qualifications; it needs people ready for opportunity.',
  home_about_text: 'It needs confident thinkers, effective communicators and capable leaders. Rockford exists to help develop that generation.',
  home_dims_intro: 'Six connected areas of development woven through every Rockford experience. English is the starting point, not the finish line.',
  home_journey_statement: 'From discovering your potential to transforming your future.',
  home_difference_statement: 'Learning designed for life.',
  home_difference_sub: 'Real-world communication, interactive learning and confidence through participation.',
  home_programmes_title: 'Find the future you want to build',
  home_programmes_intro: 'Practical programmes for school leavers, young adults and young professionals, built around real practice, feedback and confidence.',
  home_careers_title: 'Help shape the next generation',
  home_careers_lede: 'Join a team committed to preparing young people for a world of opportunity.',
  home_final_title: 'Your tomorrow starts today.',
  home_final_text: "Discover what's possible when confidence meets opportunity.",

  // Images. `stock: true` marks temporary pictures (shown with an "Illustrative photo" label).
  images: {
    hero: NONE,
    journey: stock(PHOTO.womanLecturing),
    programmes: NONE,
    programmesPage: NONE,
    about: stock(PHOTO.outdoorTalk),
    approach: stock(PHOTO.classTeacher),
    careers: stock(PHOTO.officeColleagues),
    careersHome: stock(PHOTO.lecturerBlazer),
    // One photo per card of "What we develop" and "How Rockford teaches" (same order as the cards)
    dims: [
      stock(PHOTO.cafeTalk), stock(PHOTO.stageSpeech), stock(PHOTO.libraryHandshake),
      stock(PHOTO.attentive),
      stock(PHOTO.officeHandshake), stock(PHOTO.robotLab),
    ],
    principles: [PHOTO.interview, PHOTO.gathered, PHOTO.presentingGesture, PHOTO.guiding, PHOTO.teamProject, PHOTO.audienceSpeaker].map((p) => stock(p)),
    gallery: [
      stock(PHOTO.lectureClass, { label: 'Lecturing' }),
      stock(PHOTO.teamPresentation, { label: 'Presentation' }),
      stock(PHOTO.whiteboardTeacher, { label: 'Group discussions' }),
      stock(PHOTO.laptopWorkshop, { label: 'Workshops' }),
    ],
  },

  // Legal pages (Markdown). Drafts must be reviewed by Rockford's legal/privacy owner before launch.
  legal_privacy: `_Draft for review by Rockford Academy before publication._

## Who we are
Rockford Academy ("Rockford", "we") operates this website.

## What we collect
- **Enquiries:** your name, email address, telephone number (optional) and message.
- **Job applications:** your name, email address, telephone number, qualifications, work experience, cover message and CV.

## Why we collect it
We use this information only to respond to your enquiry or to assess your job application.

## How long we keep it
Enquiries and job applications are deleted automatically after a fixed retention period set by Rockford, unless you ask us to delete them sooner.

## Who can see it
Only authorised Rockford staff. CVs are stored privately and are never published on the website. We do not sell your information. We do not send personal information to analytics services.

## Your choices
You can ask us to access, correct or delete your information using the contact details on our Contact page.

## Cookies and analytics
This website uses a strictly necessary cookie for staff sign-in. If analytics are enabled, they measure page visits and anonymous events only.`,
  legal_terms: `_Draft for review by Rockford Academy before publication._

## Using this website
The content on this website is provided for general information about Rockford Academy and its programmes. Programme details, schedules and availability may change and are confirmed only when published.

## Applications and enquiries
Submitting an enquiry or job application does not create a contract or guarantee a place or position.

## Intellectual property
Text, design and branding on this website belong to Rockford Academy unless stated otherwise. Pictures labelled "Illustrative photo" are stock or computer-generated images, not Rockford students or staff.

## Contact
Questions about these terms can be sent using the details on our Contact page.`,
};

let cache = null;

function load() {
  const out = JSON.parse(JSON.stringify(DEFAULTS));
  for (const row of q.all('SELECT key, value FROM settings')) {
    try { out[row.key] = JSON.parse(row.value); } catch { /* ignore corrupt value */ }
  }
  cache = out;
  return out;
}

const all = () => cache || load();
const get = (key) => all()[key];

function set(values) {
  const stmt = 'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value';
  for (const [k, v] of Object.entries(values)) {
    if (!(k in DEFAULTS)) continue; // only known keys
    q.run(stmt, k, JSON.stringify(v));
  }
  cache = null;
}

module.exports = { DEFAULTS, PHOTO, all, get, set };
