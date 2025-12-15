const TREND_SEEDS = {
  tech: ['AI tools', 'budget vs premium', 'productivity hacks', 'hidden features', '2025 trends'],
  travel: ['budget destinations', 'packing hacks', 'local food', 'hidden gems', 'solo travel safety'],
  cooking: ['15-minute meals', 'meal prep', 'street food', 'chef secrets', 'healthy swaps'],
  fitness: ['home workouts', 'fat loss myths', 'mobility routines', 'beginner plans', 'diet mistakes'],
  gaming: ['strategy guides', 'esports meta', 'speedruns', 'pro tips', 'new releases'],
  finance: ['side hustles', 'budgeting', 'investing basics', 'tax hacks', 'saving challenges'],
  education: ['study hacks', 'note taking', 'learning apps', 'productivity', 'career skills'],
  beauty: ['skincare routines', 'budget dupes', 'haircare tips', 'makeup basics', 'glow hacks'],
  music: ['beginner tutorials', 'gear on budget', 'song breakdowns', 'practice routines', 'trend analysis'],
};

const TITLE_PREFIXES = [
  'The Ultimate',
  'A Beginner\'s',
  'The Surprising Truth About',
  'The Essential',
  'A Complete',
  'My Top 5',
  'The Biggest',
  'Unlocking',
  'Mastering',
  'The Art of'
];

const FORMATS = [
  'Guide to',
  'Ideas for',
  'Myths About',
  'Challenge for',
  'Tips for',
  'Do This, Not That for',
  '5-Minute Hacks for',
  'Secrets of',
  'Mistakes to Avoid with',
  'Review of',
  'A Day in the Life of a',
  'Behind the Scenes of',
  'Reacting to',
  'The History of',
  'A Deep Dive into'
];

const CONCEPT_TEMPLATES = [
  `This video breaks down {seed} using a {format} style, specifically tailored for {audience}. It covers everything from foundational principles to advanced techniques, ensuring viewers have a clear roadmap. The goal is to demystify complex topics and provide actionable steps that deliver immediate value, helping {audience} achieve their goals faster.`,
  `This video is a deep dive into {seed}, tailored for {audience}. We'll explore the topic from different angles, providing a comprehensive overview for viewers.`,
  `In this video, we'll tackle {seed} with a focus on practical application for {audience}. The goal is to provide actionable insights that viewers can implement immediately.`,
  `We're breaking down {seed} in this video, specifically for {audience}. It's a step-by-step guide designed to be easy to follow and understand.`,
  `This video explores the intersection of {niche} and {seed}, offering a unique perspective for {audience}. We'll uncover surprising connections and provide fresh insights.`,
  `A tutorial-style video walking {audience} through the process of {seed}. It’s designed to be hands-on and practical, with clear, easy-to-follow instructions.`
];

const DESCRIPTION_TEMPLATES = [
  `Unlock the secrets to mastering {seed} with our comprehensive {format}! Whether you\'re a complete beginner or looking to refine your skills, this video is packed with actionable advice for {audience}. We\'ll walk you through step-by-step instructions, reveal common mistakes to avoid, and share pro tips to accelerate your journey. By the end, you\'ll have a solid understanding and the confidence to apply these techniques yourself. Perfect for anyone passionate about {niche} who wants to level up their game. Don\'t forget to like, subscribe, and hit the bell icon for more content!`,
  `Ready to level up your skills in {niche}? This video on {seed} is for you! We\'re sharing our top tips and tricks for {audience}. Watch now to learn more!`,
  `In this video, we\'re covering everything you need to know about {seed}. This is a must-watch for {audience} in the {niche} space. Don\'t miss out!`,
  `Join us as we explore {seed} in this comprehensive guide. We\'ve packed this video with valuable information for {audience}. Like and subscribe for more content about {niche}!`,
  `In this video, we explore {seed} from the perspective of a {niche} expert. We'll share insider tips and tricks for {audience} to help them succeed. This video is for you if you're looking to improve your skills.`,
  `This video is a must-watch for any {audience} interested in {niche}. We're breaking down {seed} and giving you a behind-the-scenes look. You won't want to miss this!`
];

function normalize(key) {
  return key?.toLowerCase() || '';
}

function pickSeeds(niche) {
  const n = normalize(niche);
  const match = Object.keys(TREND_SEEDS).find(k => n.includes(k));
  const base = match ? TREND_SEEDS[match] : ['quick wins', 'mistakes to avoid', 'beginner tips', '2025 trends', 'essentials'];
  return base;
}

function generateDetailedIdea(niche, audience, seed, format, index) {
  const a = audience?.trim() || 'Beginners';
  const n = niche?.trim() || 'Your Niche';
  const prefix = TITLE_PREFIXES[Math.floor(Math.random() * TITLE_PREFIXES.length)];

  const titleTemplates = [
    `${prefix} ${format} ${seed}`,
    `${seed}: ${prefix} ${format}`,
    `Mastering ${seed}: The Ultimate ${format}`,
    `${format} ${seed} - A Guide for ${a}`,
    `The Real Reason You Struggle With ${seed} (And How to Fix It)`,
    `Why Everyone is Talking About ${seed} in ${n}`
  ];

  const title = titleTemplates[Math.floor(Math.random() * titleTemplates.length)];
  const conceptTemplate = CONCEPT_TEMPLATES[Math.floor(Math.random() * CONCEPT_TEMPLATES.length)];
  const descriptionTemplate = DESCRIPTION_TEMPLATES[Math.floor(Math.random() * DESCRIPTION_TEMPLATES.length)];

  const concept = conceptTemplate.replace(/{seed}/g, seed).replace(/{format}/g, format).replace(/{audience}/g, a).replace(/{niche}/g, n);
  const description = descriptionTemplate.replace(/{seed}/g, seed).replace(/{format}/g, format).replace(/{audience}/g, a).replace(/{niche}/g, n);
  const tags = [n.toLowerCase(), seed.replace(/ /g, ''), format.replace(/ /g, ''), a.toLowerCase().replace(/ /g, ''), `${n.toLowerCase()}tips`, 'youtube'];

  return {
    id: `idea-${index}`,
    title,
    concept,
    description,
    tags,
  };
}

export default function generateIdeas(niche, audience) {
  const seeds = pickSeeds(niche);
  const usedFormats = new Set();
  const ideas = [];
  for (let i = 0; i < 5; i++) {
    let formatIndex;
    do {
      formatIndex = Math.floor(Math.random() * FORMATS.length);
    } while (usedFormats.has(formatIndex));
    usedFormats.add(formatIndex);
    ideas.push(generateDetailedIdea(niche, audience, seeds[i], FORMATS[formatIndex], i + 1));
  }

  return ideas;
}