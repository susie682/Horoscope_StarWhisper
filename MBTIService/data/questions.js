const questions = [
  {
    question: "After attending a lively party, you tend to:",
    options: [
      { text: "Invite a few people you connected with to continue hanging out", score: { E: 1 } },
      { text: "Go home alone to watch shows/read books to recharge", score: { I: 1 } },
    ],
  },
  {
    question: "When facing a challenging work problem, you usually:",
    options: [
      { text: "Immediately gather colleagues for brainstorming", score: { E: 1 } },
      { text: "First research and think deeply about it yourself", score: { I: 1 } },
    ],
  },
  {
    question: "With unexpected free time on a weekend afternoon, you would:",
    options: [
      { text: "Call friends to make plans", score: { E: 1 } },
      { text: "Enjoy the rare alone time", score: { I: 1 } },
    ],
  },
  {
    question: "At a new job, you're more likely to:",
    options: [
      { text: "Remember most coworkers' names in the first week", score: { E: 1 } },
      { text: "Still have people thinking you're new after a month", score: { I: 1 } },
    ],
  },
  {
    question: "When traveling, you value more:",
    options: [
      { text: "Meeting interesting locals and fellow travelers", score: { E: 1 } },
      { text: "Deeply experiencing the local culture", score: { I: 1 } },
    ],
  },
  {
    question: "When a friend shares problems, you tend to:",
    options: [
      { text: "Quickly offer advice and share similar experiences", score: { E: 1 } },
      { text: "Listen patiently before giving thoughtful responses", score: { I: 1 } },
    ],
  },
  {
    question: "When learning new skills, you prefer:",
    options: [
      { text: "Attending workshops to exchange with peers", score: { E: 1 } },
      { text: "Finding online courses for self-paced learning", score: { I: 1 } },
    ],
  },
  {
    question: "When asked to give an impromptu speech, you:",
    options: [
      { text: "Feel excited about the improv opportunity", score: { E: 1 } },
      { text: "Wish you had time to prepare notes", score: { I: 1 } },
    ],
  },
  {
    question: "On social media, you typically:",
    options: [
      { text: "Frequently post updates and interact", score: { E: 1 } },
      { text: "Occasionally browse but rarely post", score: { I: 1 } },
    ],
  },
  {
    question: "In team projects, you're more likely to:",
    options: [
      { text: "Volunteer as coordinator", score: { E: 1 } },
      { text: "Focus on completing assigned tasks", score: { I: 1 } },
    ],
  },
  {
    question: "When reading fiction, you focus more on:",
    options: [
      { text: "Vivid environmental details and character actions", score: { S: 1 } },
      { text: "The story's underlying metaphors and possibilities", score: { N: 1 } },
    ],
  },
  {
    question: "When a friend describes their startup idea, you:",
    options: [
      { text: "Ask about budget specifics and timelines", score: { S: 1 } },
      { text: "Discuss its potential industry impact", score: { N: 1 } },
    ],
  },
  {
    question: "When clothes shopping, you prioritize:",
    options: [
      { text: "Fabric comfort and durability", score: { S: 1 } },
      { text: "Whether the design expresses personality", score: { N: 1 } },
    ],
  },
  {
    question: "When the forecast says 'might rain', you:",
    options: [
      { text: "Check precipitation probability before deciding", score: { S: 1 } },
      { text: "Imagine romantic scenes of walking in rain", score: { N: 1 } },
    ],
  },
  {
    question: "When the boss says 'we need innovation', you first:",
    options: [
      { text: "Request specific innovation criteria", score: { S: 1 } },
      { text: "Brainstorm breakthrough ideas", score: { N: 1 } },
    ],
  },
  {
    question: "At museums, you're more drawn to:",
    options: [
      { text: "Well-preserved historical artifacts", score: { S: 1 } },
      { text: "Futuristic concept designs", score: { N: 1 } },
    ],
  },
  {
    question: "When studying history, you're more interested in:",
    options: [
      { text: "Verified facts and timelines", score: { S: 1 } },
      { text: "Historical figures' psychological motives", score: { N: 1 } },
    ],
  },
  {
    question: "At work, you tend to:",
    options: [
      { text: "Follow proven effective processes", score: { S: 1 } },
      { text: "Try unconventional new methods", score: { N: 1 } },
    ],
  },
  {
    question: "When describing someone, you'd more likely say:",
    options: [
      { text: "She's run 3km every morning for 5 years", score: { S: 1 } },
      { text: "She has an unconventional vitality", score: { N: 1 } },
    ],
  },
  {
    question: "When planning trips, you focus more on:",
    options: [
      { text: "Transport schedules and attraction hours", score: { S: 1 } },
      { text: "The journey's potential for personal growth", score: { N: 1 } },
    ],
  },
  {
    question: "When making important decisions, you rely more on:",
    options: [
      { text: "Pros/cons analysis and objective data", score: { T: 1 } },
      { text: "Personal values and others' feelings", score: { F: 1 } },
    ],
  },
  {
    question: "When a coworker's mistake affects you, you:",
    options: [
      { text: "Directly point out the issue to prevent recurrence", score: { T: 1 } },
      { text: "First comfort them before discussing solutions", score: { F: 1 } },
    ],
  },
  {
    question: "When evaluating films, you prioritize:",
    options: [
      { text: "Plot logic and technical execution", score: { T: 1 } },
      { text: "Emotional resonance and character depth", score: { F: 1 } },
    ],
  },
  {
    question: "When a friend makes a poor investment, you:",
    options: [
      { text: "Rationally analyze the project's risks", score: { T: 1 } },
      { text: "Worry more about their stress than money lost", score: { F: 1 } },
    ],
  },
  {
    question: "During team conflicts, you typically:",
    options: [
      { text: "Focus on finding optimal solutions", score: { T: 1 } },
      { text: "Address emotional dynamics and reconciliation", score: { F: 1 } },
    ],
  },
  {
    question: "When comparing job offers, you focus more on:",
    options: [
      { text: "Salary increases and career trajectory", score: { T: 1 } },
      { text: "Team atmosphere and corporate ethics", score: { F: 1 } },
    ],
  },
  {
    question: "When your partner forgets an anniversary, you're more likely to:",
    options: [
      { text: "Understand they've been busy with work", score: { T: 1 } },
      { text: "Feel hurt and need emotional reassurance", score: { F: 1 } },
    ],
  },
  {
    question: "When choosing medical treatment, you believe:",
    options: [
      { text: "Success rates are most important", score: { T: 1 } },
      { text: "Patient comfort is equally crucial", score: { F: 1 } },
    ],
  },
  {
    question: "When criticizing others, you usually:",
    options: [
      { text: "Provide specific improvement points", score: { T: 1 } },
      { text: "Sandwich suggestions between compliments", score: { F: 1 } },
    ],
  },
  {
    question: "When seeing stray animal news, you're more likely to:",
    options: [
      { text: "Consider systemic animal management issues", score: { T: 1 } },
      { text: "Immediately want to help the animals", score: { F: 1 } },
    ],
  },
  {
    question: "Your computer files are organized:",
    options: [
      { text: "In clearly categorized folders", score: { J: 1 } },
      { text: "With frequently used files on desktop", score: { P: 1 } },
    ],
  },
  {
    question: "On Friday nights, you prefer to:",
    options: [
      { text: "Follow pre-made weekend plans", score: { J: 1 } },
      { text: "Decide spontaneously based on mood", score: { P: 1 } },
    ],
  },
  {
    question: "When multitasking, you tend to:",
    options: [
      { text: "Make detailed checklists", score: { J: 1 } },
      { text: "Switch flexibly between tasks", score: { P: 1 } },
    ],
  },
  {
    question: "Your approach to deadlines is:",
    options: [
      { text: "Finish early with buffer time", score: { J: 1 } },
      { text: "Work efficiently under pressure", score: { P: 1 } },
    ],
  },
  {
    question: "When packing for trips, you usually:",
    options: [
      { text: "Prepare a complete list days ahead", score: { J: 1 } },
      { text: "Quickly grab essentials last-minute", score: { P: 1 } },
    ],
  },
  {
    question: "When friends make last-minute plans, you're more likely to:",
    options: [
      { text: "Feel bothered by schedule changes", score: { J: 1 } },
      { text: "Feel excited by the spontaneity", score: { P: 1 } },
    ],
  },
  {
    question: "When learning, you prefer:",
    options: [
      { text: "Structured course outlines", score: { J: 1 } },
      { text: "Exploring related topics freely", score: { P: 1 } },
    ],
  },
  {
    question: "At work, you prefer:",
    options: [
      { text: "Clear organizational structures", score: { J: 1 } },
      { text: "Flexible arrangements", score: { P: 1 } },
    ],
  },
  {
    question: "When appliance shopping, you're more likely to:",
    options: [
      { text: "Compare specs at ten stores", score: { J: 1 } },
      { text: "Buy when you find something suitable", score: { P: 1 } },
    ],
  },
  {
    question: "When facing sudden changes, you:",
    options: [
      { text: "Quickly make new plans", score: { J: 1 } },
      { text: "Enjoy the novelty", score: { P: 1 } },
    ],
  },
  {
    question: "When group discussions stall, you:",
    options: [
      { text: "Use flowcharts to organize points", score: { T: 1, J: 1 } },
      { text: "Suggest breaks to address concerns privately", score: { F: 1, P: 1 } },
      { text: "Offer radical ideas to inspire", score: { N: 1, P: 1 } },
      { text: "Lighten the mood with humor", score: { F: 1, J: 1 } },
    ],
  },
  {
    question: "When organizing community events, you're better at:",
    options: [
      { text: "Designing interactive games", score: { E: 1, P: 1 } },
      { text: "Creating detailed handbooks", score: { I: 1, J: 1 } },
      { text: "Planning thought-provoking discussions", score: { I: 1, N: 1 } },
      { text: "Ensuring everyone's needs are met", score: { E: 1, F: 1 } },
    ],
  },
  {
    question: "When your partner complains about work stress, you:",
    options: [
      { text: "Analyze possible solutions", score: { N: 1, T: 1 } },
      { text: "Plan surprise dates to distract", score: { S: 1, P: 1 } },
      { text: "Listen attentively and empathize", score: { I: 1, F: 1 } },
      { text: "Help organize their to-do list", score: { E: 1, J: 1 } },
    ],
  },
  {
    question: "When noticing flaws in a colleague's proposal, you:",
    options: [
      { text: "Point out the logical gaps directly", score: { S: 1, T: 1 } },
      { text: "Guide them to discover it themselves", score: { N: 1, F: 1 } },
      { text: "Quietly prepare alternatives", score: { I: 1, J: 1 } },
      { text: "Give lighthearted reminders", score: { F: 1, P: 1 } },
    ],
  },
  {
    question: "As a leader, you focus more on:",
    options: [
      { text: "Setting clear performance metrics", score: { T: 1, J: 1 } },
      { text: "Nurturing team creativity", score: { N: 1, P: 1 } },
      { text: "Building supportive culture", score: { F: 1, J: 1 } },
      { text: "Maintaining decision flexibility", score: { E: 1, P: 1 } },
    ],
  },
  {
    question: "When exploring new cities, you prefer:",
    options: [
      { text: "Visiting famous landmarks systematically", score: { S: 1, J: 1 } },
      { text: "Wandering into interesting shops randomly", score: { S: 1, P: 1 } },
      { text: "Contemplating the city's historical evolution", score: { N: 1, J: 1 } },
      { text: "Having meaningful local interactions", score: { E: 1, F: 1 } },
    ],
  },
  {
    question: "When choosing courses, you prioritize:",
    options: [
      { text: "Practical certification value", score: { S: 1, T: 1 } },
      { text: "Comprehensive knowledge structure", score: { N: 1, T: 1 } },
      { text: "Enjoyable learning process", score: { F: 1, P: 1 } },
      { text: "Personal growth potential", score: { N: 1, F: 1 } },
    ],
  },
  {
    question: "Handling customer complaints, you tend to:",
    options: [
      { text: "Clarify responsibilities per policy", score: { T: 1, J: 1 } },
      { text: "Offer personalized compensation", score: { F: 1, P: 1 } },
      { text: "Identify underlying needs", score: { N: 1, F: 1 } },
      { text: "Provide quick alternatives", score: { S: 1, P: 1 } },
    ],
  },
  {
    question: "Evaluating education reform, you focus more on:",
    options: [
      { text: "Quantifiable metrics like graduation rates", score: { S: 1, T: 1 } },
      { text: "Critical thinking cultivation", score: { N: 1, T: 1 } },
      { text: "Heartwarming teacher-student moments", score: { S: 1, F: 1 } },
      { text: "Respect for student individuality", score: { N: 1, P: 1 } },
    ],
  },
  {
    question: "Organizing family gatherings, you're more likely to:",
    options: [
      { text: "Schedule activities hour-by-hour", score: { E: 1, J: 1 } },
      { text: "Prepare multiple optional activities", score: { I: 1, P: 1 } },
      { text: "Design meaningful rituals", score: { F: 1, J: 1 } },
      { text: "Encourage impromptu performances", score: { E: 1, P: 1 } },
    ],
  },
  {
    question: "When ideals clash with reality, you're more likely to:",
    options: [
      { text: "Adjust goals to practical constraints", score: { S: 1, T: 1 } },
      { text: "Find innovative third-way solutions", score: { N: 1, T: 1 } },
      { text: "Persist regardless of costs", score: { N: 1, F: 1 } },
      { text: "Gather more information before deciding", score: { S: 1, P: 1 } },
    ],
  },
  {
    question: "Facing ethical dilemmas, your principle is:",
    options: [
      { text: "Outcome justice over procedural justice", score: { N: 1, T: 1 } },
      { text: "Strictly follow moral codes", score: { F: 1, J: 1 } },
      { text: "Case-by-case evaluation", score: { S: 1, P: 1 } },
      { text: "Seek maximum consensus", score: { E: 1, F: 1 } },
    ],
  },
  {
    question: "You more admire scientists who:",
    options: [
      { text: "Test hypotheses meticulously for years", score: { I: 1, J: 1 } },
      { text: "Propose cross-disciplinary theories", score: { N: 1, P: 1 } },
      { text: "Develop practical applications", score: { S: 1, T: 1 } },
      { text: "Address ethical implications", score: { N: 1, F: 1 } },
    ],
  },
  {
    question: "When important relationships fracture, you:",
    options: [
      { text: "Have frank discussions about root causes", score: { T: 1, J: 1 } },
      { text: "Demonstrate commitment through actions", score: { I: 1, P: 1 } },
      { text: "Create opportunities for emotional reconnection", score: { F: 1, P: 1 } },
      { text: "Re-examine the relationship's essence", score: { N: 1, T: 1 } },
    ],
  },
  {
    question: "You more endorse educational approaches that:",
    options: [
      { text: "Drill fundamental skills", score: { S: 1, J: 1 } },
      { text: "Protect natural curiosity", score: { N: 1, P: 1 } },
      { text: "Cultivate world-changing courage", score: { N: 1, T: 1 } },
      { text: "Develop emotional intelligence", score: { S: 1, F: 1 } },
    ],
  },
  {
    question: "In an apocalypse team, you'd rather be:",
    options: [
      { text: "The planner making survival strategies", score: { E: 1, T: 1, J: 1 } },
      { text: "The engineer solving technical problems", score: { I: 1, T: 1, P: 1 } },
      { text: "The emotional support pillar", score: { E: 1, F: 1, J: 1 } },
      { text: "The scout exploring new routes", score: { E: 1, N: 1, P: 1 } },
    ],
  },
  {
    question: "You're more likely to cry over movie characters who are:",
    options: [
      { text: "Martyrs sacrificing for beliefs", score: { N: 1, F: 1 } },
      { text: "Tough guys learning to express love", score: { S: 1, T: 1 } },
      { text: "Ordinary people's tender moments", score: { S: 1, F: 1 } },
      { text: "Rebellious lone geniuses", score: { N: 1, T: 1 } },
    ],
  },
  {
    question: "As an artist, you'd rather create:",
    options: [
      { text: "Socially reflective works", score: { S: 1, T: 1 } },
      { text: "Avant-garde experimental pieces", score: { N: 1, T: 1 } },
      { text: "Collective emotional symbols", score: { S: 1, F: 1 } },
      { text: "Boundary-breaking improvisations", score: { N: 1, P: 1 } },
    ],
  },
  {
    question: "To change the world, you believe most in:",
    options: [
      { text: "Improving institutional design", score: { T: 1, J: 1 } },
      { text: "Technological breakthroughs", score: { T: 1, P: 1 } },
      { text: "Mass consciousness awakening", score: { N: 1, F: 1 } },
      { text: "Concrete charitable actions", score: { S: 1, F: 1 } },
    ],
  },
  {
    question: "You'd prefer your epitaph to say:",
    options: [
      { text: "Dependable partner/Responsible parent", score: { S: 1, J: 1 } },
      { text: "Free spirit/Eternal explorer", score: { N: 1, P: 1 } },
      { text: "Profound thinker/Change catalyst", score: { N: 1, T: 1 } },
      { text: "Warm presence/Love spreader", score: { N: 1, F: 1 } },
    ],
  },
];

export default questions;