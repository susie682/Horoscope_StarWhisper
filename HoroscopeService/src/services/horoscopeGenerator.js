// ✅ src/services/horoscopeGenerator.js (ES Module)
const zodiacTraits = {
  Aries: { element: 'Fire', dominant: 'career', passive: 'health' },
  Taurus: { element: 'Earth', dominant: 'wealth', passive: 'career' },
  Gemini: { element: 'Air', dominant: 'love', passive: 'wealth' },
  Cancer: { element: 'Water', dominant: 'love', passive: 'career' },
  Leo: { element: 'Fire', dominant: 'love', passive: 'health' },
  Virgo: { element: 'Earth', dominant: 'health', passive: 'love' },
  Libra: { element: 'Air', dominant: 'career', passive: 'wealth' },
  Scorpio: { element: 'Water', dominant: 'wealth', passive: 'health' },
  Sagittarius: { element: 'Fire', dominant: 'career', passive: 'love' },
  Capricorn: { element: 'Earth', dominant: 'career', passive: 'love' },
  Aquarius: { element: 'Air', dominant: 'health', passive: 'wealth' },
  Pisces: { element: 'Water', dominant: 'love', passive: 'career' },
};

const luckyColorMap = {
  Fire: ['Red', 'Orange', 'Gold'],
  Earth: ['Green', 'Brown', 'Beige'],
  Air: ['Yellow', 'Sky Blue', 'White'],
  Water: ['Blue', 'Purple', 'Teal']
};

const luckyFoods = {
  Fire: ['Spicy noodles', 'Grilled steak', 'Curry'],
  Earth: ['Bread', 'Stew', 'Mushroom risotto'],
  Air: ['Salads', 'Sushi', 'Sandwiches'],
  Water: ['Fish', 'Smoothies', 'Seaweed salad']
};

const luckyNumbers = [3, 7, 9, 12, 16, 21, 27, 33];

const moodPhrases = {
  Fire: ['bold', 'energetic', 'passionate'],
  Earth: ['grounded', 'patient', 'stable'],
  Air: ['curious', 'light-hearted', 'intellectual'],
  Water: ['emotional', 'introspective', 'intuitive']
};

const activityMap = {
  Fire: {
    do: ['Start a challenge', 'Speak up in a meeting', 'Explore a new hobby'],
    dont: ['Act impulsively', 'Ignore feedback', 'Overwork yourself']
  },
  Earth: {
    do: ['Organize your workspace', 'Invest time in health', 'Stick to a routine'],
    dont: ['Procrastinate', 'Take unnecessary risks', 'Ignore emotional needs']
  },
  Air: {
    do: ['Have a deep conversation', 'Try creative writing', 'Start a fun side project'],
    dont: ['Overthink small things', 'Avoid responsibilities', 'Isolate yourself']
  },
  Water: {
    do: ['Journal your thoughts', 'Spend time near water', 'Call someone you miss'],
    dont: ['Hold in emotions', 'Dwell on the past', 'Overcommit']
  }
};

const getBirthdayInfluence = (birthday, today = new Date()) => {
  const monthDistance = Math.abs(today.getUTCMonth() - birthday.getUTCMonth());
  return 1 - monthDistance / 6;
};

const generateScores = ({ zodiac, birthday }) => {
  const trait = zodiacTraits[zodiac];
  const rhythm = getBirthdayInfluence(birthday);
  const base = 50;
  const randomize = () => Math.floor(Math.random() * 20) - 10;

  const getWeightedScore = (type) => {
    let score = base + (trait.dominant === type ? 20 : 0) - (trait.passive === type ? 10 : 0);
    score += Math.floor((rhythm - 0.5) * 30);
    score += randomize();
    return Math.max(0, Math.min(100, score));
  };

  return {
    love: getWeightedScore('love'),
    wealth: getWeightedScore('wealth'),
    career: getWeightedScore('career'),
    health: getWeightedScore('health')
  };
};

const generateMood = (element) => {
  const options = moodPhrases[element];
  return [
    `Today, you're feeling especially ${options[0]}.`,
    `Let your ${options[1]} nature guide your decisions.`,
    `Your ${options[2]} energy draws others closer.`
  ];
};

const generateOverall = (zodiac, element) => {
  const phrases = [
    `As a ${zodiac}, you are naturally aligned with moments like this.`,
    `Let your ${element.toLowerCase()} energy carry you forward.`,
    `This is a powerful day for manifestation.`,
    `Trust your instincts and embrace your unique strengths.`,
    `What you give out today will come back multiplied.`,
    `Balance action with mindfulness — that’s your secret power.`
  ];
  return phrases;
};

const generateWisdomSentence = async (score) => {
  const topicMap = {
    'love': '爱情',
    'wealth': '财富',
    'career': '事业',
    'health': '健康'
  };

  const sentences = {};

  for (const [key, chineseTopic] of Object.entries(topicMap)) {
    try {
      const response = await fetch('http://localhost:3001/generate-horoscope-desc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ score: score[key], topic: chineseTopic })
      });

      if (!response.ok) {
        throw new Error(`API request failed with status: ${response.status}`);
      }

      const data = await response.json();
      sentences[key] = data.result.replace(/^"|"$/g, '');
    } catch (error) {
      console.error(`Error generating wisdom for ${key}:`, error);
      sentences[key] = `Your ${key} energy is at ${score[key]}%. The stars suggest focusing on balance.`;
    }
  }

  return sentences;
};

export async function generateHoroscopeData({ zodiac, birthday, type }) {
  const trait = zodiacTraits[zodiac];
  const element = trait.element;
  const scores = generateScores({ zodiac, birthday });
  const wisdomSentences = await generateWisdomSentence(scores);

  return {
    zodiac,
    mood: generateMood(element),
    luckyNumber: luckyNumbers[Math.floor(Math.random() * luckyNumbers.length)],
    luckyColor: luckyColorMap[element][Math.floor(Math.random() * luckyColorMap[element].length)],
    luckyFood: luckyFoods[element][Math.floor(Math.random() * luckyFoods[element].length)],
    doThings: activityMap[element].do,
    dontThings: activityMap[element].dont,
    scores: scores,
    wisdomSentence: {
      love: wisdomSentences.love,
      wealth: wisdomSentences.wealth,
      career: wisdomSentences.career,
      health: wisdomSentences.health
    },
    overall: generateOverall(zodiac, element)
  };
}
