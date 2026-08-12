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
  'work-ambition': {
    categoryId: 'work-ambition',
    eyebrow: 'Work & Ambition',
    title: 'Choose what drives you.',
    description:
      'Careers, confidence, creative work, and ambitious ideas worth exploring.',
    topics: [
      'Is a good manager more valuable than a famous company name?',
      'Should freshers prioritise skills over salary?',
      'Should every team write down how decisions are made?',
      'Is confidence more important than perfect communication?',
      'Is a four-day workweek good for creativity?',
      'Pitch a subscription service that sends one mystery snack every week.',
      'Convince someone to buy a transparent umbrella.',
      'What would you do if your phone could only run three apps?',
      'Explain why pigeons would make terrible office managers.',
      'Create a business that only operates after midnight.',
      'Sell a chair designed for meetings that should have been emails.',
      'Imagine a world where everyone must wear the same colour on Mondays.',
      'Invent a device that makes boring tasks more fun.',
      'Describe the perfect vending machine for college students.',
      'What would happen if weekends were three days long?',
      'Invent a new sport that can be played inside a small room.',
    ],
  },

  'weird-imaginative': {
    categoryId: 'weird-imaginative',
    eyebrow: 'Weird & Imaginative',
    title: 'Choose your kind of weird.',
    description:
      'Big ideas, impossible situations, and mildly ridiculous arguments.',
    topics: [
      'Imagine your pet becoming your career advisor.',
      'Create a theme park based on everyday adult problems.',
      'Invent a harmless superpower for office life.',
      'Describe a museum dedicated to internet culture.',
      'What small habit has the biggest impact on a day?',
      'Should people celebrate small wins more often?',
      'Should hobbies remain unproductive?',
      'Is it better to set one big goal or several small goals?',
      'What is one skill everyone should learn before turning 25?',
      'Is consistency more impressive than talent?',
      'Is it okay to outgrow an old goal?',
      'Should everyone have a weekly reset ritual?',
    ],
  },

  'taarak-mehta': {
    categoryId: 'taarak-mehta',
    eyebrow: 'Taarak Mehta Ka Ooltah Chashmah',
    title: 'What if Gokuldham went completely off-script?',
    description:
      'Punchy TMKOC hypotheticals built around familiar characters — the kind of questions that make you think, "Wait, what WOULD happen?"',
    topics: [
      'What if Popatlal finally gets married?',
      'What if Bhide becomes richer than Jethalal for one day?',
      'What if the Tapu Sena starts their own business inside Gokuldham?',
      'What if Dr. Hathi retires and the society has to find a new doctor in 24 hours?',
      'What if Babita and Iyer swap houses with Jethalal and Daya for a week?',
      'What if Abdul becomes the building secretary instead of running the shop?',
      'What if Champaklal creates his account on Instagram?',
      'What if Anjali Bhabhi gets cast in a Bollywood film?',
      'What if Natu Kaka wins the lottery?',
      'What if Komal opens a gym right next to Jethalal\'s shop?',
      'What if Matka King becomes the building secretary instead of Bhide?',
      'What if Roshan Singh Sodhi was secretly running a substance lab?',
      'What if Abdul Bhai\'s dukaan turns into a shopping mall overnight?',
      'What if Gokuldham Society starts its own YouTube channel?',
      'What if Iyer quits his job to become a stand-up comedian?',
      'What if Jethalal opens a shirt business in another city?',
      'What if Sonu and Tapu start dating?',
      'What if Bhide accidentally goes viral as a social media influencer?',
      'What if Gokuldham Society hosts India\'s Got Latent?',
      'What if Daya finally wins a national cooking competition?',
      'What if Popatlal becomes a reporter for a national news channel?',
      'What if Tapu grows up overnight and takes over Jethalal\'s business?',
      'What if Dr. Hathi and Komal swap professions for a day?',
      'What if the entire society goes on a trip together and gets stranded?',
      'What if a richer new family moves into Gokuldham and challenges Jethalal\'s status as "sabse popular"?',
    ],
  },

  'marvel-pop-culture': {
    categoryId: 'marvel-pop-culture',
    eyebrow: 'Marvel & Pop-Culture',
    title: 'What if superheroes had normal problems?',
    description:
      'Speculative power, crossover, and pop-culture questions designed to spark arguments in the comments.',
    topics: [
      'What if Iron Man had to survive a day without his suit?',
      'Can Thor survive without his hammer?',
      'What if Batman and Iron Man swapped gadgets for a mission?',
      'Can Spiderman defeat Venom without using his powers?',
      'What if the Avengers had to work a 9-to-5 office job?',
      'Can Deadpool survive one normal, boring Monday?',
      'What if Doctor Strange lost his powers for 24 hours?',
      'Can Wolverine actually beat Superman in a fight?',
      'What if Thanos had to raise a toddler instead of snapping the universe?',
      'Can Captain America survive in 2026 without his shield?',
      'What if the Hulk had to give board exams?',
      'Can Black Panther\'s Wakandan tech out-power Iron Man\'s suit?',
      'What if Loki became a first-year college student at DU?',
      'Can Ant-Man survive getting flushed down a toilet?',
      'What if superheroes had to pay rent in Mumbai?',
      'Can Scarlet Witch fix a heartbreak with her powers?',
      'What if Batman joined the Avengers instead of the Justice League?',
      'Can Groot survive a forest fire?',
      'What if the Joker ran for public office?',
      'Can Spiderman swing through Mumbai traffic faster than a local train?',
      'What if superheroes had Instagram — who would get the most followers?',
      'Can Iron Man\'s suit survive a Delhi summer heatwave?',
      'What if Thanos snapped away Mondays instead of half the universe?',
      'Can Superman actually lift Thor\'s hammer?',
      'What if the X-Men had to sit for board exams like everyone else?',
    ],
  },

  'desi-parents-metaverse': {
    categoryId: 'desi-parents-metaverse',
    eyebrow: 'Desi Parents Ka Metaverse',
    title: 'What if desi family logic became reality?',
    description:
      'Everyday Indian household humour turned into ridiculous hypotheticals — instantly relatable and built for sharing.',
    topics: [
      'What if Indian moms launched a startup on guilt-tripping?',
      'What if dads ran a fact-checking department for WhatsApp forwards?',
      'What if "Padhai karo" became an actual government policy?',
      'What if relatives\' unsolicited advice was a paid subscription service?',
      'What if "Khaana khaya?" was the national anthem?',
      'What if Indian dads became superheroes with "bijli bill bachao" powers?',
      'What if moms had a tracking chip better than an Apple AirTag?',
      'What if "Log kya kahenge" was used as a courtroom defense?',
      'What if society aunties formed their own intelligence agency?',
      'What if the neighbor\'s topper kid was secretly a government-issued comparison bot?',
      'What if "Beta thoda aur kha lo" set a Guinness World Record?',
      'What if dads negotiated every purchase like it\'s a UN peace summit?',
      'What if every Indian wedding had an official referee for family drama?',
      'What if grandparents ran a stock market powered entirely by gossip?',
      'What if "Shaadi kab karoge" was now asked by an AI chatbot?',
      'What if the school parents\' WhatsApp group got its own reality show?',
      'What if the family group chat elected a CEO?',
      'What if "Compare karna band karo" became an actual law?',
      'What if parents got paid every time they gave unsolicited career advice?',
      'What if your tiffin box had a Zomato-style rating system?',
      'What if "Padosi ka beta IAS ban gaya" triggered a national emergency?',
      'What if desi guilt trips came with monthly subscription tiers?',
      'What if the family astrologer had to give real-time stock market predictions?',
      'What if every Indian household had a security guard just for saving electricity?',
      'What if report card day became an Olympic event?',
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