'use strict';
/*
 * Draft programme listings for the client preview. They only use what Rockford's own site copy already says
 * (no fees, dates or durations); Rockford must confirm or edit every detail before launch.
 */
const { PHOTO } = require('../src/settings');

const PROGRAMMES = [
  {
    slug: 'spoken-english-and-communication-skills', title: 'Spoken English & Communication Skills', category: 'Communication', photo: PHOTO.progSpoken,
    excerpt: 'Find your voice. Speak clearly and confidently in everyday conversations, interviews and presentations.',
    audience: 'School leavers, young adults and young professionals', age_group: '16 to 35 years', format: 'Interactive, discussion-based classes',
    body: 'Spoken English is where every Rockford journey begins. In small, interactive sessions you will practise real conversations, discussions and short presentations, and receive clear, encouraging feedback at every step.\n\nYou learn English by using it: speaking, listening and responding with confidence in the situations that matter to you.',
    objectives: ['Speak fluently and naturally in everyday and professional conversations', 'Improve pronunciation, vocabulary and listening skills', 'Take part in group discussions and give short presentations', 'Receive regular, constructive feedback on your progress'],
  },
  {
    slug: 'certificate-in-english', title: 'Certificate in English', category: 'English', photo: PHOTO.progCertificate,
    excerpt: 'A structured programme in spoken and written English, with regular assessment and feedback to track your progress.',
    audience: 'School leavers and young adults building a strong English foundation', age_group: '16 to 35 years', format: 'Structured classes with regular assessment',
    body: 'The Certificate in English gives you a clear, step-by-step route to stronger English. Lessons combine speaking, listening, reading and writing, and are built around practical tasks such as interviews, emails and group discussions.\n\nProgress is reviewed regularly so you always know where you stand and what to work on next.',
    objectives: ['Build a solid foundation in grammar, vocabulary and writing', 'Strengthen speaking and listening through practical tasks', 'Prepare for study, interviews and your first job', 'Track your progress through regular assessment and feedback'],
  },
  {
    slug: 'confidence-building-and-self-expression', title: 'Confidence Building & Self-Expression', category: 'Confidence', photo: PHOTO.progConfidence,
    excerpt: 'Express yourself with clarity. Build the confidence to speak up, present your ideas and lead.',
    audience: 'Learners who want to speak up with confidence', age_group: '16 to 35 years', format: 'Workshops, presentations and role-play',
    body: 'Confidence grows through participation. In this programme every learner speaks, contributes and leads, practising presentations, storytelling and public speaking in a supportive group.\n\nYou will learn to organise your ideas, use your voice and body language well, and handle nerves in front of an audience.',
    objectives: ['Present ideas clearly and confidently to an audience', 'Use voice, posture and body language with impact', 'Manage nerves and think on your feet', 'Share your views in discussions and meetings'],
  },
  {
    slug: 'personality-development-and-interpersonal-skills', title: 'Personality Development & Interpersonal Skills', category: 'Personal development', photo: PHOTO.progPersonality,
    excerpt: 'Build meaningful connections. Grow your self-awareness, teamwork and professional presence.',
    audience: 'Young adults and young professionals preparing for work', age_group: '18 to 35 years', format: 'Group activities, coaching and reflection',
    body: 'This programme helps you become your best self. Through teamwork, debate, coaching and reflection you will build character, self-awareness and the interpersonal skills that employers and universities value.\n\nYou will practise working with others, giving and receiving feedback, and presenting yourself professionally.',
    objectives: ['Develop self-awareness and self-belief', 'Work effectively in teams and solve problems together', 'Communicate and build relationships professionally', 'Prepare for interviews and the workplace'],
  },
];

/** Insert the draft programmes (published) into the open database. */
function seedProgrammes(q, now) {
  const t = now();
  PROGRAMMES.forEach((p, i) => {
    if (q.get('SELECT id FROM programmes WHERE slug = ?', p.slug)) return;
    q.run(`INSERT INTO programmes (slug, title, excerpt, body, audience, age_group, format, category, objectives, availability, image_url, image_alt, status, sort, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'enrolling', ?, ?, 'published', ?, ?, ?)`,
    p.slug, p.title, p.excerpt, p.body, p.audience, p.age_group, p.format, p.category, JSON.stringify(p.objectives), p.photo.src, p.photo.alt, i, t, t);
  });
}

module.exports = { PROGRAMMES, seedProgrammes };
