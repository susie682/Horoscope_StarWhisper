// src/data/mbtiInfo.js

const mbtiInfo = {
  ISTJ: {
    title: "ISTJ – The Inspector",
    image: "/public/MBTI/mbti/ISTJ.png",
    tagline: "Dependable and Practical Guardian",
    deepDesc: `ISTJs are detail-oriented, rule-following individuals who excel at creating order. Known for their reliability and strong sense of duty, they often serve as the foundation of any team.`,
    friendMatches: [
      { type: "ESFP", reason: "Complementary energy: Their vibrancy balances your seriousness" },
      { type: "ENFJ", reason: "Strong social skills help expand your network" },
      { type: "ISTP", reason: "Action-oriented partner for practical problem-solving" },
      { type: "ISFJ", reason: "Shared values create natural compatibility" },
    ],
    tips: [
      "Allow yourself some flexibility to avoid being overly rigid.",
      "Practice expressing feelings to deepen relationships."
    ],
    drink: {
      name: "Black Coffee",
      desc: "Simple yet powerful, mirroring ISTJ's steadiness and focus.",
      icon: "☕"
    }
  },

  ISFJ: {
    title: "ISFJ – The Protector",
    image: "/public/MBTI/mbti/ISFJ.png",
    tagline: "Warm and Considerate Caregiver",
    deepDesc: `ISFJs prioritize others' needs and enjoy providing support. Sensitive and attentive, they often work behind the scenes to ensure everyone feels cared for.`,
    friendMatches: [
      { type: "ESTP", reason: "Balances your introversion with their extroversion" },
      { type: "ENFP", reason: "Brings fresh perspectives to spark your creativity" },
      { type: "ISTJ", reason: "Shared sense of responsibility for achieving goals" },
      { type: "ISFP", reason: "Similar gentle nature and aesthetic tastes" },
    ],
    tips: [
      "Learn to set boundaries and say no when needed.",
      "Practice expressing your own needs more openly."
    ],
    drink: {
      name: "Honey Lemon Tea",
      desc: "Sweet with a tang, like your warm yet firm caregiving.",
      icon: "🍋"
    }
  },

  INFJ: {
    title: "INFJ – The Advocate",
    image: "/public/MBTI/mbti/INFJ.png",
    tagline: "Insightful and Idealistic Visionary",
    deepDesc: `INFJs possess deep empathy and foresight, constantly exploring human nature and meaning. Driven by ideals, they advocate for a better world.`,
    friendMatches: [
      { type: "ENFP", reason: "Shared values and mutual enthusiasm" },
      { type: "ENTP", reason: "Challenges your thinking and sparks innovation" },
      { type: "INFJ", reason: "Profound mutual understanding" },
      { type: "INTJ", reason: "Intellectual synergy and inspiration" },
    ],
    tips: [
      "Schedule regular alone time to recharge.",
      "Break big visions into actionable steps."
    ],
    drink: {
      name: "Lavender Latte",
      desc: "Calm yet imaginative, resonating with your inner world.",
      icon: "☕"
    }
  },

  INTJ: {
    title: "INTJ – The Architect",
    image: "/public/MBTI/mbti/INTJ.png",
    tagline: "Strategic and Innovative Mastermind",
    deepDesc: `INTJs excel at long-term planning, using logic and efficiency to solve complex problems. They value knowledge and constantly seek better solutions.`,
    friendMatches: [
      { type: "ENTP", reason: "Intellectual sparring that challenges assumptions" },
      { type: "INFJ", reason: "Complements your strategic thinking with idealism" },
      { type: "INTP", reason: "Shared thirst for knowledge and analysis" },
      { type: "ENTJ", reason: "Aligned goals make powerful allies" },
    ],
    tips: [
      "Share your plans more openly to gain better cooperation.",
      "Focus on execution details to avoid perfectionism paralysis."
    ],
    drink: {
      name: "Double Espresso",
      desc: "Strong and precise, matching your sharp intellect.",
      icon: "☕"
    }
  },

  ISTP: {
    title: "ISTP – The Craftsman",
    image: "/public/MBTI/mbti/ISTP.png",
    tagline: "Cool-Headed Problem Solver",
    deepDesc: `ISTPs are hands-on experts who remain calm under pressure. They value freedom and exploration, preferring to learn through direct experience.`,
    friendMatches: [
      { type: "ESFJ", reason: "Provides organization so you can focus" },
      { type: "ESTJ", reason: "Complementary action-oriented partnership" },
      { type: "ISFP", reason: "Shared appreciation for hands-on creation" },
      { type: "INTP", reason: "Stimulating technical discussions" },
    ],
    tips: [
      "Schedule time for reflection before acting.",
      "Share your discoveries to help others understand you."
    ],
    drink: {
      name: "Cold Brew Latte",
      desc: "Cool and complex, like your layered personality.",
      icon: "❄️"
    }
  },

  ISFP: {
    title: "ISFP – The Adventurer",
    image: "/public/MBTI/mbti/ISFP.png",
    tagline: "Sensitive and Creative Artist",
    deepDesc: `ISFPs value freedom and artistic expression, appreciating life's present moments. They listen to their emotions and express themselves through creativity.`,
    friendMatches: [
      { type: "ESTJ", reason: "Provides structure to complement your spontaneity" },
      { type: "ESFP", reason: "Shared enthusiasm for new experiences" },
      { type: "INFJ", reason: "Mutual appreciation for emotional depth" },
      { type: "ISTP", reason: "Practical partnership for hands-on projects" },
    ],
    tips: [
      "Protect time for creative expression.",
      "Practice sharing inner feelings with trusted people."
    ],
    drink: {
      name: "Vanilla Latte",
      desc: "Gentle yet distinctive, matching your artistic soul.",
      icon: "🍨"
    }
  },

  INFP: {
    title: "INFP – The Mediator",
    image: "/public/MBTI/mbti/INFP.png",
    tagline: "Idealistic and Compassionate",
    deepDesc: `INFPs have strong values and seek inner harmony. Highly empathetic, they excel at forming deep emotional connections.`,
    friendMatches: [
      { type: "ENFJ", reason: "Supports your ideals and emotional expression" },
      { type: "ENTP", reason: "Sparks your creativity with new perspectives" },
      { type: "INFJ", reason: "Deep shared values and understanding" },
      { type: "ISFP", reason: "Mutual artistic and emotional appreciation" },
    ],
    tips: [
      "Break ideals into small actionable steps.",
      "Regularly reflect on emotional experiences for growth."
    ],
    drink: {
      name: "Matcha Latte",
      desc: "Fresh yet profound, like your warm and thoughtful nature.",
      icon: "🍵"
    }
  },

  INTP: {
    title: "INTP – The Thinker",
    image: "/public/MBTI/mbti/INTP.png",
    tagline: "Logical and Innovative Analyst",
    deepDesc: `INTPs excel at exploring theories and systems. With rigorous logic, they constantly push the boundaries of knowledge.`,
    friendMatches: [
      { type: "ENTP", reason: "Enjoy stimulating intellectual debates together" },
      { type: "INTJ", reason: "Strategic thinking complements your analysis" },
      { type: "INFJ", reason: "Meaningful discussions about values" },
      { type: "ISTP", reason: "Practical implementation of your theories" },
    ],
    tips: [
      "Set small goals to avoid endless research loops.",
      "Share your insights to help others understand you."
    ],
    drink: {
      name: "Nitro Cold Brew",
      desc: "Complex yet refreshing, matching your exploratory mind.",
      icon: "❄️"
    }
  },

  ESTP: {
    title: "ESTP – The Dynamo",
    image: "/public/MBTI/mbti/ESTP.png",
    tagline: "Energetic and Action-Oriented",
    deepDesc: `ESTPs thrive on challenges and quick thinking. Excellent at improvising, they naturally energize teams and take charge.`,
    friendMatches: [
      { type: "ISFJ", reason: "Provides warmth to balance your intensity" },
      { type: "ENTP", reason: "Shared love for adventure and innovation" },
      { type: "ISTP", reason: "Practical partnership for hands-on projects" },
      { type: "ESFJ", reason: "Helps you connect better with groups" },
    ],
    tips: [
      "Schedule reflection time to avoid impulsive decisions.",
      "Pay attention to team dynamics for smoother collaboration."
    ],
    drink: {
      name: "Iced Tea",
      desc: "Crisp and energizing, matching your lively pace.",
      icon: "🍋"
    }
  },

  ESFP: {
    title: "ESFP – The Performer",
    image: "/public/MBTI/mbti/ESFP.png",
    tagline: "Spontaneous and Charming Enthusiast",
    deepDesc: `ESFPs live in the moment and love entertaining others. Their infectious humor and energy naturally light up any room.`,
    friendMatches: [
      { type: "ISTJ", reason: "Adds structure to channel your energy productively" },
      { type: "INFP", reason: "Shared emotional depth and creativity" },
      { type: "ESTP", reason: "Double the energy for adventures" },
      { type: "ISFP", reason: "Mutual appreciation for aesthetics and experiences" },
    ],
    tips: [
      "Protect alone time to avoid social burnout.",
      "Channel some energy into long-term planning."
    ],
    drink: {
      name: "Fruit Smoothie",
      desc: "Colorful and vibrant, like your lively personality.",
      icon: "🥤"
    }
  },

  ENFP: {
    title: "ENFP – The Champion",
    image: "/public/MBTI/mbti/ENFP.png",
    tagline: "Creative and Inspiring Motivator",
    deepDesc: `ENFPs brim with curiosity and enthusiasm, inspiring others' potential. Excellent communicators, they constantly generate fresh ideas.`,
    friendMatches: [
      { type: "INFJ", reason: "Shared values and deep understanding" },
      { type: "ENTP", reason: "Creative synergy for endless possibilities" },
      { type: "ISFJ", reason: "Provides stability for your spontaneity" },
      { type: "ESFJ", reason: "Helps navigate social situations smoothly" },
    ],
    tips: [
      "Set boundaries to avoid spreading yourself too thin.",
      "Document ideas to facilitate later execution."
    ],
    drink: {
      name: "Mocha",
      desc: "Sweet yet rich, like your passionate depth.",
      icon: "🍫"
    }
  },

  ENTP: {
    title: "ENTP – The Visionary",
    image: "/public/MBTI/mbti/ENTP.png",
    tagline: "Innovative and Clever Debater",
    deepDesc: `ENTPs challenge conventions and generate novel perspectives. They excel at dialectical thinking, using wit to energize teams.`,
    friendMatches: [
      { type: "INTJ", reason: "Strategic planning meets creative brainstorming" },
      { type: "INFP", reason: "Idealistic synergy and emotional connection" },
      { type: "ESTP", reason: "Action-oriented implementation of ideas" },
      { type: "ENTP", reason: "Ultimate brainstorming partnership" },
    ],
    tips: [
      "Develop follow-through on your best ideas.",
      "Pay attention to execution details."
    ],
    drink: {
      name: "Slushie",
      desc: "Playful and ever-changing, like your versatile mind.",
      icon: "🍧"
    }
  },

  ESFJ: {
    title: "ESFJ – The Caregiver",
    image: "/public/MBTI/mbti/ESFJ.png",
    tagline: "Warm and Organized Host",
    deepDesc: `ESFJs are socially attuned harmony-makers. They naturally notice others' needs and work to maintain group cohesion.`,
    friendMatches: [
      { type: "ISTP", reason: "Complements your social nature with practicality" },
      { type: "INFP", reason: "Deep emotional connection" },
      { type: "ESTJ", reason: "Shared focus on goals and execution" },
      { type: "ESFP", reason: "Mutual social energy and enthusiasm" },
    ],
    tips: [
      "Protect alone time to recharge your energy.",
      "Practice saying no to unimportant social obligations."
    ],
    drink: {
      name: "Hot Chocolate",
      desc: "Comforting and sweet, like your nurturing nature.",
      icon: "🍫"
    }
  },

  ENFJ: {
    title: "ENFJ – The Mentor",
    image: "/public/MBTI/mbti/ENFJ.png",
    tagline: "Charismatic and Inspiring Leader",
    deepDesc: `ENFJs are natural motivators and organizers. Attuned to group needs, they often become the heart and soul of any team.`,
    friendMatches: [
      { type: "INFP", reason: "Shared ideals and emotional understanding" },
      { type: "ENTP", reason: "Creative energy and action orientation" },
      { type: "ISFJ", reason: "Provides gentle, steady support" },
      { type: "ESFP", reason: "Shared enthusiasm and expressive nature" },
    ],
    tips: [
      "Practice active listening instead of always leading.",
      "Create space for your own emotional needs."
    ],
    drink: {
      name: "Rose Tea",
      desc: "Elegant and aromatic, matching your charismatic warmth.",
      icon: "🌹"
    }
  },

  ENTJ: {
    title: "ENTJ – The Commander",
    image: "/public/MBTI/mbti/ENTJ.png",
    tagline: "Born Leader and Strategist",
    deepDesc: `ENTJs are decisive and confident, excelling at big-picture planning and execution. They pursue excellence and lead teams through challenges.`,
    friendMatches: [
      { type: "INTP", reason: "Combines strategic thinking with analytical depth" },
      { type: "ENFP", reason: "Inspires creativity and flexibility" },
      { type: "ENTJ", reason: "Powerful goal-oriented partnership" },
      { type: "INFJ", reason: "Shared vision with complementary planning" },
    ],
    tips: [
      "Listen to team input before deciding.",
      "Focus on implementation details to realize visions."
    ],
    drink: {
      name: "Dark Chocolate Mocha",
      desc: "Strong and complex, like your leadership style.",
      icon: "🍫"
    }
  },
  ESTJ: {
    title: "ESTJ – The Executive",
    image: "/public/MBTI/mbti/ESTJ.png",
    tagline: "Organized and Decisive Supervisor",
    deepDesc: `ESTJs are practical, fact-minded individuals whose reliability cannot be doubted. They excel at managing projects and leading teams to achieve efficiency and order.`,
    friendMatches: [
      { type: "ISTP", reason: "Provides calm logic to complement your decisiveness" },
      { type: "ISFJ", reason: "Balances structure with warmth and support" },
      { type: "ENTP", reason: "Introduces innovative ideas to your processes" },
      { type: "ESFP", reason: "Brings spontaneity and enthusiasm to your plans" }
    ],
    tips: [
      "Practice flexibility by considering alternative approaches.",
      "Schedule downtime to recharge and avoid burnout."
    ],
    drink: {
      name: "Classic Black Tea",
      desc: "Strong and structured, matching your reliable nature.",
      icon: "🍵"
    }
  }
};

export default mbtiInfo;