const fs = require('fs');
const path = require('path');
const seedrandom = require('seedrandom');
const { fakerEN_US, fakerDE, fakerUK, fakerFR } = require('@faker-js/faker');


const FAKER_MAP = {
  'en-US': fakerEN_US,
  'de-DE': fakerDE,
  'uk-UA': fakerUK,
  'fr-FR': fakerFR,
};

function loadLocaleConfig(locale) {
  const fileName = locale.replace('-', '_') + '.json';
  const filePath = path.join(__dirname, '../../locales', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

// Fractional count (e.g. 0.5 -> 50% chance of 1, 50% chance of 0)
function getFractionalCount(avg, rng) {
  const base = Math.floor(avg);
  const fraction = avg - base;
  return base + (rng() < fraction ? 1 : 0);
}

// Deterministic integer seed for Faker from string seed
function toFakerSeed(str) {
  const rng = seedrandom(str);
  return Math.floor(rng() * 1e9);
}

// Pre-rendered short stock clip URLs (বা আপনার public/clips/ ফোল্ডারের ফাইল লিস্ট)
const CLIP_IDS = Array.from({ length: 20 }, (_, i) => i + 1);

function generateMovies({ locale = 'en-US', seed = '123456789012', likesAvg = 0, reviewsAvg = 0, page = 1, pageSize = 20 }) {
  const config = loadLocaleConfig(locale);
  const faker = FAKER_MAP[locale] || fakerEN_US;
  const movies = [];

  for (let i = 0; i < pageSize; i++) {
    const index = (page - 1) * pageSize + i + 1;

    // 1. Core movie seed (independent of likes & reviews)
    const coreSeedStr = `${seed}_${locale}_${index}`;
    const coreRng = seedrandom(coreSeedStr);
    faker.seed(toFakerSeed(coreSeedStr));

    const genre = config.genres[Math.floor(coreRng() * config.genres.length)];
    const adj = faker.word.adjective();
    const noun = faker.word.noun();
    const pattern = config.titlePatterns[Math.floor(coreRng() * config.titlePatterns.length)];
    const title = pattern
      .replace('{adj}', adj.charAt(0).toUpperCase() + adj.slice(1))
      .replace('{noun}', noun.charAt(0).toUpperCase() + noun.slice(1))
      .replace('{num}', String(Math.floor(coreRng() * 9) + 2));

    const actorCount = 2 + Math.floor(coreRng() * 3);
    const actors = Array.from({ length: actorCount }, () => faker.person.fullName());
    const year = 1990 + Math.floor(coreRng() * 37);

    // 2. Trailer blueprint (server-generated from coreSeed)
    const clip1 = CLIP_IDS[Math.floor(coreRng() * CLIP_IDS.length)];
    const clip2 = CLIP_IDS[Math.floor(coreRng() * CLIP_IDS.length)];
    const trailer = {
      tagline: config.taglines[Math.floor(coreRng() * config.taglines.length)],
      clips: [clip1, clip2],
      filterHue: Math.floor(coreRng() * 60) - 30,
      contrast: (0.9 + coreRng() * 0.4).toFixed(2),
      playbackRate: (0.85 + coreRng() * 0.35).toFixed(2),
      animationStyle: ['fadeZoom', 'slideUp', 'glitch'][Math.floor(coreRng() * 3)],
      accentColor: ['#f59e0b', '#38bdf8', '#ef4444', '#10b981'][Math.floor(coreRng() * 4)],
      audioTone: 110 + Math.floor(coreRng() * 110),
    };

    // 3. Likes seed (independent)
    const likesRng = seedrandom(`${coreSeedStr}_likes`);
    const likes = getFractionalCount(Number(likesAvg), likesRng);

    // 4. Reviews seed (independent)
    const reviewsRng = seedrandom(`${coreSeedStr}_reviews`);
    const reviewsCount = getFractionalCount(Number(reviewsAvg), reviewsRng);
    faker.seed(toFakerSeed(`${coreSeedStr}_reviews`));
    const reviews = Array.from({ length: reviewsCount }, () => {
      const tpl = config.reviewTemplates[Math.floor(reviewsRng() * config.reviewTemplates.length)];
      return {
        author: faker.person.fullName(),
        rating: (3 + reviewsRng() * 2).toFixed(1),
        text: tpl
          .replace('{genre}', genre)
          .replace('{actor}', actors[0])
          .replace('{title}', title),
      };
    });

    movies.push({ index, title, actors, year, genre, likes, reviews, trailer });
  }

  return movies;
}

module.exports = { generateMovies };