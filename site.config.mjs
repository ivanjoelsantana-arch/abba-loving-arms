// site.config.mjs: every word, colour and contact detail on the Abba Loving Arms site.
// Edit here, then run ./build.sh. Copy changes never need anything else.

// ---- SERVICE AREAS: edit this one list and every mention on the site follows. ----
const areas = ['Milton', 'Brampton', 'Mississauga', 'Georgetown'];
const list = and => areas.slice(0, -1).join(', ') + ` ${and} ` + areas.at(-1);

export default {
  areas,
  areaList: list('and'),
  slug: 'abba-loving-arms',
  wm: 'Abba Loving Arms',
  // Magdalena's tagline, word for word. Shows after her story and under the logo in the footer.
  tagline: 'Where Love, Care &amp; Compassion <em>Embrace Every Life.</em>',
  style: 'H',                      // H = "The Embrace" (templates/embrace), built from the logo

  // ---- CONTACT: fill these in before launch. Empty values show a clear placeholder. ----
  contact: {
    phone: '(365) 356-2527',                     // e.g. '905-555-0123'
    whatsapp: '13653562527',                  // digits only with country code, e.g. '19055550123'
    email: '',                     // e.g. 'magdalena@abbalovingarms.ca'
    hours: '8:00 AM to 6:00 PM',
    address: 'Marshall Dr, Brampton, ON L6V 3C8, Canada',
  },
  siteUrl: 'https://abbalovingarms.com',                             // the site's main address: used for Google, link previews and the canonical tag
  credit: { name: 'Valley Digital Co.', url: 'https://valleydigital.co' },  // "Designed by" line at the very bottom

  // ---- design: brand purple and gold, sampled from the logo ----
  // the font files live in templates/embrace/vendor/fonts and are named in embrace.css
  disp: "'Sorts Mill Goudy',Georgia,serif",
  sans: "'Jost','Century Gothic',sans-serif",

  meta: {
    title: `Abba Loving Arms | Companionship for Seniors in ${list('&')}`,
    desc: `When you can't be there, Magdalena is. One-on-one companionship for your mom or dad in ${list('and')}, Ontario, at home or in their care residence. The same warm face every visit.`,
    // shown under the picture when someone sends the link in a text or on WhatsApp; kept short so it fits on two lines
    linkTitle: 'Abba Loving Arms | One-on-One Companionship for Seniors',
    linkAlt: 'The Abba Loving Arms logo beside Magdalena Delgado smiling with her arm around an older woman',
  },

  nav: [['Magdalena', '#magdalena'], ['Visits', '#visits'], ['How it starts', '#start'], ['Testimonials', '#families'],
    ['Questions', '#questions'], ['Checklist', '#checklist'], ['Areas', '#map']],   // the bar on computers, in page order. Windows under 1240px show the first five
  // the slide-out menu
  menu: [['Why most help doesn\'t help', '#others'], ['Magdalena\'s story', '#magdalena'], ['What a visit looks like', '#visits'],
    ['How it starts', '#start'], ['What families say', '#families'], ['Your questions answered', '#questions'],
    ['A checklist to take with you', '#checklist'], ['Where to find us', '#map']],
  cta: 'Talk to Magdalena',
  ctaCall: 'Call Magdalena',           // the bar at the bottom on phones; dials the number above

  loader: ['Loved.', 'Valued.', 'Remembered.', 'Never forgotten.'],

  hero: {
    eye: `Senior companionship in <span>${list('&amp;')}</span>`,   // the towns stay together on their own line when it wraps
    h: 'When you can\'t be there, <em>Magdalena is.</em>',
    p: 'One-on-one company for your mom or dad, at home or in their care residence. The same warm face every visit, and no rushing off.',
    second: 'See <i>what </i>a visit<i> looks like</i>',   // small phones drop the <i> parts so both buttons fit side by side
    capK: 'She has had enough appointments.',
    capH: 'What she\'d like is <em>company.</em>',
    alt: 'Magdalena Delgado smiling with her arm around an older woman in a turquoise sweater',
  },

  problem: {
    lines: [
      'You call. She says she\'s fine.',
      'She always says she\'s fine. Then she asks what day you\'re coming, and you can hear the TV go back up before you\'ve hung up.',
      'So you work out who can go this week, between your job, your kids and the drive. Some weeks the answer is nobody.',
      'She\'s safe. She\'s fed. She\'s lonely. <em>And you know it.</em>',
    ],
    stat: '57%',
    statText: 'of Canadians aged 50 and older experience loneliness. That number hasn\'t improved since 2022.',
    statSrc: 'National Institute on Ageing, 2025 Ageing in Canada Survey',
    statUrl: 'https://niageing.ca/reports/perspectives-on-growing-older-in-canada-the-2025-nia-ageing-in-canada-survey/',
  },

  others: {
    h: 'Why most help <s>doesn\'t help</s>',
    p: 'You may have tried one of these already.',
    rows: [
      ['The flying visit', 'Fifteen minutes, in and out. The pills get taken. Nobody asks about her week.'],
      ['The revolving door', 'A new face on Tuesday, another on Friday. She explains herself from scratch every time, until she stops bothering.'],
      ['The warm body', 'Three hours in the same room as somebody on their phone.'],
      ['The long wait', '"We\'ll sort something out after the holidays." She has heard that one before.'],
    ],
  },

  story: {
    h: 'Magdalena noticed who <em>never got visitors.</em>',
    p: [
      'Magdalena Delgado worked in the cleaning industry for years, until her doctor told her that her hands had taken enough. So she started over and trained as a Personal Support Worker.',
      'Her clinical placement was in a retirement home. The residents had their meals, their medication and their beds made. What many of them didn\'t have was a regular visit from anyone.',
      'So she sat down. She asked about their lives and listened to the answers. She fixed their hair, did their nails, held their hands and danced with them. That is still the job today.',
    ],
    quote: 'I often thought about my own parents and how much I wished I had them here so I could care for them with the same love and tenderness.',
    sign: 'Magdalena Delgado, founder',
    nameK: 'About the name',
    nameP: '"Abba is inspired by my faith and the meaning of Abba, our Heavenly Father. Loving Arms represents the belief that a hug can communicate what words sometimes cannot."',
    alt: 'Magdalena Delgado with her arm around an older man in his room',
  },

  visits: {
    h: 'What an afternoon with Magdalena looks like',
    p: 'Pick one, mix them, or let your mom decide on the day.',
    hint: 'Keep scrolling',
    items: [
      { img: 'company', shape: 'wide', t: 'Company', h: 'Somebody to talk to', p: 'Coffee, photo albums, the story you\'ve heard forty times. Magdalena hasn\'t heard it yet.', alt: 'Magdalena leaning in beside an older woman in a bright turquoise turtleneck' },
      { img: 'party', shape: 'tall', t: 'Special events', h: 'She goes with him to the party', p: 'Birthdays, weddings, anniversaries. Magdalena stays by his side, so you can be a guest and not the caregiver.', alt: 'An older man laughing over a mug of coffee, wearing a birthday ribbon, with a hand on his shoulder' },
      { img: 'bingo', shape: 'tall', t: 'Social activities', h: 'A seat at the bingo table', p: 'Bingo, music afternoons, the craft table. Magdalena gets your mom there, sits beside her and helps her join in.', alt: 'An older woman with a colourful crocheted blanket in her lap at a bingo table' },
      { img: 'drawing', shape: 'tall', t: 'Cognitive stimulation', h: 'Good work for a busy mind', p: 'Drawing, puzzles, word games, the music of their twenties. It feels like fun because it is.', alt: 'An older woman sketching a portrait beside a window full of flowers and family photos' },
      { img: 'outing', shape: 'tall', t: 'Errands', h: 'Out of the house, properly', p: 'Groceries, the pharmacy, a haircut, some sun. Company there, company back, and no hurrying.', alt: 'Magdalena outdoors in the sun with an older man in a wheelchair' },
      { img: 'garden', shape: 'wide', t: 'Recreation', h: 'Something to look forward to', p: 'Crafts on the patio, cards, a walk around the garden, a dance in the living room.', alt: 'An older woman in a wide sun hat working on a craft in the garden, with Magdalena\'s hand helping' },
      { img: 'flowers', shape: 'tall', t: 'Pampering', h: 'Hair done. Nails done.', p: 'Because feeling looked after and feeling looked at are both good for a person.', alt: 'An older woman in glasses holding a large bouquet of flowers' },
    ],
  },

  band: {
    q: 'Everyone deserves to feel loved, valued, remembered, and <em>never forgotten.</em>',
    by: 'Magdalena Delgado',
    alt: 'An older couple in wheelchairs holding hands, wearing red roses',
    h: 'And you get to be her kid again.',
    list: [
      'Sundays that are a visit, not a chore list.',
      'A straight answer when you ask how she\'s doing.',
      'A Tuesday night where you aren\'t carrying it alone.',
    ],
  },

  start: {
    h: 'Let Mom <em>be the judge.</em>',
    p: 'You don\'t have to be sold on Magdalena. Your mom does. So here is how it works.',
    alt: 'An older woman in a wide sun hat, sitting in the garden with a teddy bear in her arms and looking straight at you',
    steps: [
      ['Call', 'Ten minutes on the phone. Tell Magdalena about your mom: what she used to love, what she has stopped doing, what still makes her laugh.'],
      ['Meet', 'Magdalena comes by to say hello while you\'re there. Tea, a chat, no paperwork on the kitchen table.'],
      ['Ask her', 'After the first visit, ask your mom one question: would you like her to come back? If it\'s a no, that\'s the end of it.'],
    ],
    warnH: 'There is only one Magdalena.',
    warnP: 'She works from 8:00 AM to 6:00 PM, and she won\'t squeeze your mom in between two other people. When her week is full, it\'s full.',
  },

  // ---- testimonials. Dwight's and Darren and Kendra's letters are as the families wrote them; please don't tidy them.
  // Laurie's came as a text message, so its spelling, punctuation and unclear "her"s were tidied. Nothing was added.
  // To add a family, copy one { ... } block below. `pull` is the one or two lines shown large beside their letter.
  // Short quotes can go in `items` instead: { q: 'their words', n: 'Name', r: 'Daughter, Milton' }
  words: {
    h: 'What families say',
    more: 'Read the whole letter', less: 'Close the letter',   // phones only
    letters: [
      {
        k: 'Dwight\'s letter',
        pull: [
          { q: 'She possesses a remarkable gift for drawing him out of his shell, consistently bringing out his laughter and conversation.', n: 'Dwight Egerter', r: 'On Magdalena\'s time with his father' },
          { q: 'Any family or care facility would be fortunate to have her, as she has earned our complete trust and highest recommendation.', r: 'After about six years with his parents' },
        ],
        p: [
          'I am pleased to wholeheartedly recommend Magdalena Delgado, who has served as a dedicated caregiver and companion to our parents for approximately six years.',
          'Early on, Magdalena demonstrated exceptional patience and skill when other personal support workers struggled to connect with our mother. Magdalena embraced the challenge with grace, building a genuine bond with our mom and providing steadfast companionship until her passing in October 2026.',
          'Today, Magdalena continues to care for our father. She is warm, proactive, encouraging and deeply engaging, regularly organizing stimulating activities to ensure he stays active and entertained. She possesses a remarkable gift for drawing him out of his shell, consistently bringing out his laughter and conversation.',
          'Magdalena is reliable, hardworking, and resilient under pressure. She worked through COVID-19 and flu outbreaks without hesitation and provided bedside support during our parents\' hospital stays. Notably, while our father was recovering from pneumonia, Magdalena used gentle physical activities—like tossing a beach ball—to help clear his lungs and significantly accelerate a recovery we once feared was unlikely.',
          'Magdalena has been an invaluable blessing to our family, greatly enriching our parents\' quality of life. Any family or care facility would be fortunate to have her, as she has earned our complete trust and highest recommendation.',
        ],
        close: 'Sincerely,', sign: 'Dwight Egerter',
      },
      {
        k: 'Darren and Kendra\'s letter',
        pull: [
          { q: 'She takes the time to ensure our Mom is beautifully groomed and totally engaged in social activities.', n: 'Darren &amp; Kendra', r: 'Mississauga, Ontario' },
          { q: 'She visits at least twice a week, takes her for walks and sends us progress reports each time she does.', r: 'On Magdalena\'s visits with their mom' },
        ],
        p: [
          'When my sister and I first met Magdalena she was a full time PSW at The Credit River Retirement Home where our Mother was a resident on the assisted living floor.',
          'She was easily one of our favourites due to her bright and cheery disposition and the extra attention she always paid to our Mom.',
          'When she left to become an independent contractor and our Mom\'s Alzheimer\'s progressed to the point where we required extra dedicated daily care, we jumped at the chance to hire her independent of the care already provided to her at the new long term care facility that we moved her to.',
          'Magdalena is a wonderful person.',
          'She takes the time to ensure our Mom is beautifully groomed and totally engaged in social activities. She visits at least twice a week, takes her for walks and sends us progress reports each time she does.',
          'We would not hesitate to recommend her as an enhancement to any personal care services that may already be provided by your caregivers.',
        ],
        sign: 'Darren &amp; Kendra', place: 'Mississauga, Ontario',
      },
      {
        k: 'Laurie\'s letter',
        pull: [
          { q: 'When we went away, Magdalena would work extra shifts so we wouldn\'t worry.', n: 'Laurie Egerter', r: 'Dwight\'s sister' },
          { q: 'Magdalena would take her out for fresh air and get her talking and smiling.', r: 'On Magdalena\'s time with their mom' },
        ],
        p: [
          'Magdalena looked after my mom for years in her facility as a PSW, with warmth and good humour. She would identify gaps and let us know what my mom needed.',
          'When my mom moved to a higher level of care, she became very blue and frequently suffered from delirium. She so looked forward to Magdalena\'s company and her lively manner.',
          'Magdalena would take her out for fresh air and get her talking and smiling. She would get my mom to leave her room and attend activities. When we went away, Magdalena would work extra shifts so we wouldn\'t worry.',
          'My mom was challenging, and they formed a bond. I would highly recommend her.',
        ],
        sign: 'Laurie Egerter',
      },
    ],
    items: [],
  },

  faq: {
    h: 'Ask the <em>awkward ones.</em>',
    p: 'These are the questions families ask each other when no one in the business is listening.',
    groups: [
      ['Trust', [
        ['I don\'t want a complete stranger in Mom\'s house. How do I know I can trust her?',
          'You don\'t yet, and a website can\'t fix that. So test her. Be in the room for the first visit. Ask for references, a police vulnerable sector check and proof of her training. Ask the same of anyone else you\'re considering, and be wary of whoever hesitates. Then watch your mom\'s face. You\'ll learn more in half an hour than any brochure could tell you.'],
        ['Will it be a different person every time?',
          'No. You\'re hiring Magdalena, so Magdalena comes. Your mom tells her the story about the cottage once, and the week after, Magdalena asks how it ended.'],
        ['Is she just going to sit there on her phone?',
          'Then you\'d be paying for a quieter version of the problem. Magdalena comes to talk, draw, walk, play cards, do hair, do nails and put the music on. After each visit, ask your mom what they did. If the answer is "nothing much" twice in a row, stop booking.'],
        ['What if something goes missing?',
          'Everyone thinks it and hardly anyone asks. Before any helper starts, this one included, put the good jewellery away, keep bank cards and PINs out of it, and write a short list of what\'s in the house. An honest companion will be glad you did, because it protects her too.'],
      ]],
      ['Mom and Dad', [
        ['Mom says she\'s fine and doesn\'t need anybody. What if she refuses?',
          'Plenty of parents do at first. She hears "caregiver" and thinks her independence is about to go. So don\'t hire her a caregiver. Introduce a friend who likes cards. Start with one short visit while you\'re there, with nothing to sign up for. And if she digs in, tell her it\'s for your peace of mind. She\'ll do for you what she won\'t do for herself.'],
        ['Mom\'s already in a care home. Isn\'t that their job?',
          'Their job is keeping a whole floor of residents safe, clean, fed and on their medication, and good staff are run off their feet doing it. Magdalena trained in a retirement home and saw what was left over: the long middle of the day with nobody in it. That\'s the part she comes for.'],
        ['Dad has dementia and some days he isn\'t easy. Can she handle a bad day?',
          'Tell Magdalena what a bad day looks like before she meets him: what sets it off, what settles it, which song works. She\'ll tell you honestly whether she\'s right for him. If he needs nursing, or two people to help him move, that\'s a different service and she\'ll say so.'],
        ['Will she give Mom her pills and a bath?',
          'No. This is companionship, not nursing or personal care. Magdalena is there for the hours when nothing medical is happening and your mom still needs somebody. If she already has a nurse or a PSW, keep them. Magdalena fits around them.'],
      ]],
      ['You', [
        ['I live an hour away. How will I really know what\'s going on?',
          '"She\'s fine" tells you nothing. Ask Magdalena for what you actually want to know: did she eat, did she laugh, did anything seem off. On the first call, tell her how you\'d like to hear it, by phone or by WhatsApp.'],
        ['How much is this going to cost me, and am I locked in?',
          'You\'ll have the hourly rate, the shortest visit she does and anything that costs extra on the first call, before anyone visits. Then start with one visit. If it isn\'t worth it to your mom, don\'t book a second.'],
        ['I feel guilty paying someone to spend time with my own mother.',
          'You aren\'t paying someone to love her for you. You already do that, usually while doing six other things. You\'re giving her an afternoon of somebody\'s full attention, so that when you walk in you can skip the chore list and sit down.'],
        ['Is this a religious thing?',
          'Magdalena\'s faith is why she does this, and it\'s where the name comes from. Your parent doesn\'t have to share it. The visit runs on their music, their stories and their beliefs.'],
      ]],
    ],
  },

  checklist: {
    h: 'Not ready to call? Take this with you.',
    p: 'Nine questions to ask before anyone sits down with your mom. Use them on every person you interview, Magdalena included.',
    items: [
      ['Will it be the same person every visit?', ''],
      ['Can I see a police vulnerable sector check, and how recent is it?', ''],
      ['Can I call two families you\'ve worked with?', ''],
      ['If you\'re a PSW, are you on Ontario\'s public register?', 'Registration is voluntary, so a "no" isn\'t a red flag. A "yes" means you can look them up at hscpoa.com.'],
      ['What will you and Mom actually do for two hours?', ''],
      ['What is the hourly rate, the shortest visit, and what costs extra?', ''],
      ['Who tells me how it went, and when?', ''],
      ['What happens when you\'re sick?', ''],
      ['Can I be there for the first visit?', ''],
    ],
    btn: 'Print the list',
  },

  close: {
    h: 'Give her something to look forward to <em>this week.</em>',
    p: 'A month from now, somebody could be sitting across from your mom, hearing all about the old neighbourhood. Or it could be one more month of meaning to call.',
    ps: '<b>P.S.</b> If you scrolled straight down here: Magdalena is one person who spends unhurried time with your mom or dad. Start with a phone call, meet her together, and let your parent decide whether she comes back.',
    btn: 'Ask Magdalena to call me',
  },

  place: {
    h: 'Where Magdalena visits',
    p: 'Not sure you\'re close enough? Ask. The worst answer is a friendly no.',
  },

};
