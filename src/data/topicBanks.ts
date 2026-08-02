export type TopicBank = {
  categoryId: string
  eyebrow: string
  title: string
  description: string
  topics: string[]
}

export type TopicSelection = {
  categoryId: string
  topicIndex: number
}

export const topicBanks: Record<string, TopicBank> = {
  'everyday-life': {
    categoryId: 'everyday-life',
    eyebrow: 'Everyday Life',
    title: 'Choose your everyday take.',
    description: 'Daily habits, social rituals, and the small debates hiding in plain sight.',
    topics: [
      'Are voice notes better than phone calls?',
      'Should every group chat have an expiry date?',
      'Is being early better than arriving exactly on time?',
      'Which is better: one close friend or a large friend group?',
      'Are naps productive or just procrastination with a blanket?',
      'Should weekends be completely plan-free?',
      'Is breakfast actually the best meal of the day?',
      'Are handwritten notes better than digital notes?',
      'Should people reply instantly when they are online?',
      'Is it better to rewatch a comfort show or start something new?',
      'Do expensive cafes improve productivity or just the photos?',
      'Should everyone learn one signature dish?',
      'Is a messy desk a problem or a personality trait?',
      'Are surprise plans exciting or stressful?',
      'Is walking without headphones underrated?',
      'Should every meeting be limited to 20 minutes?',
      'Is it better to buy fewer high-quality things?',
      'Are alarms with multiple snoozes ever useful?',
      'Should people keep their phones away while eating?',
      'Is cancelling plans sometimes a form of self-care?',
      'Would your life be better without notifications?',
      'Is your camera roll a better diary than a journal?',
      'Should old social media posts disappear automatically?',
      'Are memes a real communication language?',
      'Is sending reels a valid way of maintaining friendships?',
    ],
  },
  'work-ambition': {
    categoryId: 'work-ambition',
    eyebrow: 'Work & Ambition',
    title: 'Choose what drives you.',
    description: 'Careers, confidence, creative work, and ambitious ideas worth exploring.',
    topics: [
      'Is a good manager more valuable than a famous company name?',
      'Should freshers prioritise skills over salary?',
      'Is it better to specialise early or explore different roles?',
      'Should people practise interviews before they start applying?',
      'Are side projects more useful than online certificates?',
      'Should every team write down how decisions are made?',
      'Is confidence more important than perfect communication?',
      'Should people share unfinished work to get feedback sooner?',
      'Is a four-day workweek good for creativity?',
      'Should every student have a personal portfolio website?',
      'Pitch a subscription service that sends one mystery snack every week.',
      'Convince someone to buy a transparent umbrella.',
      'What would you do if your phone could only run three apps?',
      'Design a holiday that everyone would enjoy.',
      'Invent a useful feature for elevators.',
      'Explain why pigeons would make terrible office managers.',
      'Create a business that only operates after midnight.',
      'Sell a chair designed for meetings that should have been emails.',
      'Imagine a world where everyone must wear the same colour on Mondays.',
      'Invent a device that makes boring tasks more fun.',
      'Describe the perfect vending machine for college students.',
      'Pitch a cafe where customers cannot use phones.',
      'What would happen if weekends were three days long?',
      'Invent a new sport that can be played inside a small room.',
      'Sell a notebook that deletes one page every night.',
    ],
  },
  'internet-social-life': {
    categoryId: 'internet-social-life',
    eyebrow: 'Internet & Social Life',
    title: 'Choose your internet take.',
    description: 'Online culture, modern friendships, and the way we work and connect.',
    topics: [
      'Should everyone have a private account and a public account?',
      'Is a digital detox realistic for most people?',
      'Are online friendships as meaningful as offline friendships?',
      'Should typing indicators be removed from messaging apps?',
      'Is leaving someone on read always rude?',
      'Are playlists a better gift than physical presents?',
      'Should social apps show how much time a post took to create?',
      'Is personal branding helpful or exhausting?',
      'Would the internet be better without follower counts?',
      'Is oversharing online becoming normal?',
      'Are short videos reducing our patience?',
      'Should everyone clean their following list once a year?',
      'Is a perfectly curated feed boring?',
      'Are online reviews more useful than recommendations from friends?',
      'Should phones have a daily no-scroll hour?',
      'Are college grades overrated after the first job?',
      'Should internships focus more on learning than titles?',
      'Is networking just making professional friends?',
      'Should every student learn how to use spreadsheets well?',
      'Is working from a cafe actually productive?',
      'Should job descriptions include a realistic day in the role?',
      'Is asking questions a sign of confidence?',
      'Should every workplace have meeting-free days?',
      'Is being busy different from being productive?',
      'Should presentations have fewer words and more explanations?',
    ],
  },
  'weird-imaginative': {
    categoryId: 'weird-imaginative',
    eyebrow: 'Weird & Imaginative',
    title: 'Choose your kind of weird.',
    description: 'Big ideas, impossible situations, and mildly ridiculous arguments.',
    topics: [
      'Imagine your pet becoming your career advisor.',
      'Create a theme park based on everyday adult problems.',
      'Pitch a travel service for people who hate planning.',
      'Invent a harmless superpower for office life.',
      'Describe a museum dedicated to internet culture.',
      'What small habit has the biggest impact on a day?',
      'Is motivation less important than routine?',
      'Should people celebrate small wins more often?',
      'What does a balanced life actually look like?',
      'Is boredom necessary for creativity?',
      'Should hobbies remain unproductive?',
      'Is it better to set one big goal or several small goals?',
      'What is one skill everyone should learn before turning 25?',
      'Does confidence come before action or after it?',
      'Should people schedule time to do nothing?',
      'Is consistency more impressive than talent?',
      'What makes advice genuinely useful?',
      'Should people track every habit they want to improve?',
      'Is it okay to outgrow an old goal?',
      'What is the best way to recover from an unproductive day?',
      'Should people spend more money on experiences than objects?',
      'Is learning in public a good idea?',
      'What makes someone interesting to talk to?',
      'Should everyone have a weekly reset ritual?',
      'What is one ordinary thing that deserves more appreciation?',
    ],
  },
}

export function getTopicBank(categoryId: string | undefined) {
  return categoryId ? topicBanks[categoryId] : undefined
}

export function getRandomTopicSelection(): TopicSelection {
  const allTopics = Object.values(topicBanks).flatMap((topicBank) =>
    topicBank.topics.map((_, topicIndex) => ({
      categoryId: topicBank.categoryId,
      topicIndex,
    })),
  )
  const randomIndex = Math.floor(Math.random() * allTopics.length)

  return allTopics[randomIndex]
}
