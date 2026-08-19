/**
 * Reading plans.
 *
 * A plan has a `dayCount` (its real length) but only the days written below
 * exist as content. That isn't a shortcut — it's how a daily plan works: you
 * can't read Day 20 on Day 6, so later days are locked until you reach them.
 * `getPlanDay` returns null for a day that hasn't been written, and the day
 * view treats that as "not unlocked yet" rather than as an error.
 *
 * Each day: { day, title, reference, translation, passage, reflection }
 */
export const readingPlans = [
  {
    slug: 'advent-light-in-the-waiting',
    title: 'Advent: Light in the Waiting',
    dayCount: 25,
    description:
      'Twenty-five days through the promises Israel waited on, and the night they were answered.',
    days: [
      {
        day: 1,
        title: 'A Promise Made in the Dark',
        reference: 'Genesis 3:15',
        translation: 'ESV',
        passage: 'I will put enmity between you and the woman, and between your offspring and her offspring.',
        reflection:
          'The first promise of rescue is spoken in the same breath as the first curse. Advent begins here, not in Bethlehem.',
      },
      {
        day: 2,
        title: 'The Long Silence',
        reference: 'Isaiah 9:2',
        translation: 'ESV',
        passage: 'The people who walked in darkness have seen a great light.',
        reflection: 'Isaiah writes in the perfect tense about something that has not happened yet. Faith often speaks that way.',
      },
      {
        day: 3,
        title: 'A Shoot from a Stump',
        reference: 'Isaiah 11:1',
        translation: 'ESV',
        passage: 'There shall come forth a shoot from the stump of Jesse.',
        reflection: 'A stump is what is left when a tree has been cut down. The image assumes the loss before it promises the growth.',
      },
      {
        day: 4,
        title: 'Bethlehem, Too Little',
        reference: 'Micah 5:2',
        translation: 'ESV',
        passage: 'But you, O Bethlehem Ephrathah, who are too little to be among the clans of Judah.',
        reflection: 'God names the town\'s insignificance before He announces its significance. He does not pretend it is impressive.',
      },
      {
        day: 5,
        title: 'The Waiting Priest',
        reference: 'Luke 1:13',
        translation: 'ESV',
        passage: 'Do not be afraid, Zechariah, for your prayer has been heard.',
        reflection: 'A prayer he had almost certainly stopped praying. Answered anyway, decades late, on time.',
      },
      {
        day: 6,
        title: 'The Lamp That Did Not Go Out',
        reference: '1 Samuel 3:3',
        translation: 'ESV',
        passage: 'The lamp of God had not yet gone out, and Samuel was lying down in the temple of the LORD.',
        reflection:
          'The narrator wants you to notice both facts at once: it was nearly dark, and the light was still burning.',
      },
      {
        day: 7,
        title: 'Mary\'s Yes',
        reference: 'Luke 1:38',
        translation: 'ESV',
        passage: 'Behold, I am the servant of the Lord; let it be to me according to your word.',
        reflection: 'She asks one question, receives one answer, and consents to a life that will cost her everything.',
      },
      {
        day: 8,
        title: 'Joseph, Quietly',
        reference: 'Matthew 1:24',
        translation: 'ESV',
        passage: 'When Joseph woke from sleep, he did as the angel of the Lord commanded him.',
        reflection: 'Not one recorded word from Joseph in any gospel. Only obedience, which turns out to be enough.',
      },
    ],
  },
  {
    slug: 'through-romans-in-30-days',
    title: 'Through Romans in 30 Days',
    dayCount: 30,
    description: "Paul's longest argument, read a section a day, start to finish.",
    days: [
      {
        day: 1,
        title: 'Not Ashamed',
        reference: 'Romans 1:16',
        translation: 'ESV',
        passage: 'For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes.',
        reflection: 'The letter\'s thesis, stated in a single sentence before the argument that will take fifteen chapters.',
      },
      {
        day: 2,
        title: 'No One Is Exempt',
        reference: 'Romans 3:23',
        translation: 'ESV',
        passage: 'For all have sinned and fall short of the glory of God.',
        reflection: 'Paul spends two chapters closing every exit before he opens the only door.',
      },
      {
        day: 3,
        title: 'Justified by Faith',
        reference: 'Romans 5:1',
        translation: 'ESV',
        passage: 'Therefore, since we have been justified by faith, we have peace with God.',
        reflection: 'Peace here is not a feeling. It is a change in standing, and it has already happened.',
      },
      {
        day: 4,
        title: 'Dead to Sin',
        reference: 'Romans 6:4',
        translation: 'ESV',
        passage: 'We were buried therefore with him by baptism into death.',
        reflection: 'The argument turns from what is true of you to what should therefore be true of your Tuesday.',
      },
      {
        day: 5,
        title: 'The War Inside',
        reference: 'Romans 7:15',
        translation: 'ESV',
        passage: 'For I do not do what I want, but I do the very thing I hate.',
        reflection: 'The most quoted verse by people who assumed they were the only ones.',
      },
      {
        day: 6,
        title: 'No Condemnation',
        reference: 'Romans 8:1',
        translation: 'ESV',
        passage: 'There is therefore now no condemnation for those who are in Christ Jesus.',
        reflection: 'Chapter seven ends in a cry for help. Chapter eight opens with the answer, already given.',
      },
      {
        day: 7,
        title: 'All Things',
        reference: 'Romans 8:28',
        translation: 'ESV',
        passage: 'And we know that for those who love God all things work together for good.',
        reflection: 'Read in context it is not a consolation for small disappointments. It is a claim about suffering.',
      },
      {
        day: 8,
        title: 'Nothing Can Separate',
        reference: 'Romans 8:38–39',
        translation: 'ESV',
        passage: 'For I am sure that neither death nor life... will be able to separate us from the love of God.',
        reflection: 'A list long enough to include whatever you were about to suggest as the exception.',
      },
    ],
  },
  {
    slug: 'a-week-in-the-psalms-of-lament',
    title: 'A Week in the Psalms of Lament',
    dayCount: 7,
    description: 'Seven days in the psalms that complain, and what the complaining is for.',
    days: [
      {
        day: 1,
        title: 'How Long?',
        reference: 'Psalm 13:1',
        translation: 'ESV',
        passage: 'How long, O LORD? Will you forget me forever?',
        reflection: 'The question is addressed to God, not about Him. That is what makes it prayer and not despair.',
      },
      {
        day: 2,
        title: 'Out of the Depths',
        reference: 'Psalm 130:1',
        translation: 'ESV',
        passage: 'Out of the depths I cry to you, O LORD!',
        reflection: 'The psalmist does not wait to climb out before he speaks. He calls from where he actually is.',
      },
      {
        day: 3,
        title: 'My God, My God',
        reference: 'Psalm 22:1',
        translation: 'ESV',
        passage: 'My God, my God, why have you forsaken me?',
        reflection: 'Quoted from a cross, centuries later, by someone who meant every word of it.',
      },
      {
        day: 4,
        title: 'Tears in a Bottle',
        reference: 'Psalm 56:8',
        translation: 'ESV',
        passage: 'You have kept count of my tossings; put my tears in your bottle.',
        reflection: 'An image of a God who does not merely permit grief but keeps a record of it.',
      },
      {
        day: 5,
        title: 'Near to the Brokenhearted',
        reference: 'Psalm 34:18',
        translation: 'ESV',
        passage: 'The LORD is near to the brokenhearted and saves the crushed in spirit.',
        reflection: 'Nearness is the promise. Repair is not mentioned, and its absence is not an oversight.',
      },
      {
        day: 6,
        title: 'Why Are You Cast Down?',
        reference: 'Psalm 42:11',
        translation: 'ESV',
        passage: 'Why are you cast down, O my soul, and why are you in turmoil within me?',
        reflection: 'The psalmist interrogates himself and then preaches to himself. Both halves are the practice.',
      },
      {
        day: 7,
        title: 'Wait for the LORD',
        reference: 'Psalm 27:14',
        translation: 'ESV',
        passage: 'Wait for the LORD; be strong, and let your heart take courage; wait for the LORD!',
        reflection: 'The command is repeated at both ends because the middle of a wait is where it is hardest to keep.',
      },
    ],
  },
]

export function getPlan(slug) {
  return readingPlans.find((plan) => plan.slug === slug)
}

/** The written day, or null when that day hasn't been reached/written yet. */
export function getPlanDay(planSlug, day) {
  return getPlan(planSlug)?.days.find((entry) => entry.day === Number(day)) ?? null
}

/** How far a plan has been written — the last day a reader can currently reach. */
export function lastAvailableDay(planSlug) {
  const plan = getPlan(planSlug)
  return plan ? plan.days.length : 0
}
