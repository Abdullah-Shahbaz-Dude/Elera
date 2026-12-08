const R = '/assets/reports/';
const seq = (p: string, n: number, pad = false) =>
  Array.from({ length: n }, (_, i) =>
    R + p + '-' + (pad ? String(i + 1).padStart(2, '0') : i + 1) + '.jpg'
  );

export interface ReportDef {
  id: string;
  tab: string;
  title: string;
  lead: string;
  points: string[];
  pages: string[];
  caps: string[];
  foot?: string;
}

export interface ReportSet {
  [key: string]: ReportDef[];
}

export const REPORT_SETS: Record<'ms' | 'tos', ReportDef[]> = {
  ms: [
    {
      id: 'teacher',
      tab: 'Individual teacher report',
      title: 'The individual teacher report.',
      lead: "Every teacher receives their own report from the assessment. It is private to them and not shared with anyone else in the school.",
      points: [
        'A six domain snapshot of their inclusive practice.',
        'Two clear strengths, with practical examples of what those strengths do for pupils.',
        'Two focus areas, with next steps they can try this week.',
        'Further reading on the areas that matter most to them.',
      ],
      pages: [1, 2, 3, 4, 5, 8].map((i) => R + 'ms-teacher-' + i + '.jpg'),
      caps: [
        'Cover',
        'Your snapshot',
        'What you are already doing',
        'What is working well',
        'Two areas worth focusing on',
        'Further reading',
      ],
    },
    {
      id: 'whole',
      tab: 'Whole school report',
      title: 'The whole school report.',
      lead: 'One report, written for senior leadership, that is mapped to the Ofsted inclusion framework.',
      points: [
        'Executive summary for governors.',
        'Ofsted inclusion descriptor map.',
        'Staff capability across six inclusion domains.',
        'Pupil and parent feedback.',
        'Where staff, pupils and parents see things differently.',
        'Prioritised whole school action plan, tied to the evidence.',
      ],
      pages: [1, 3, 4, 9, 13, 17, 21, 27].map(
        (p) => R + 'ms-whole-p' + p + '-' + String(p).padStart(2, '0') + '.jpg'
      ),
      caps: [
        'Cover',
        'Brief: what stands out',
        'What gets in the way',
        'How teachers see their practice',
        'Pupils and parents on the same moments',
        'Pupil voice: what 100 pupils told us',
        'Parent voice',
        'Evidence for the DfE inclusive mainstream fund',
      ],
      foot: 'Two versions are available. The full report brings together all three voices. A staff only version is available for schools that start with staff alone.',
    },
  ],
  tos: [
    {
      id: 'talk',
      tab: 'Ready to Talk guide',
      title: 'The Ready to Talk guide.',
      lead: 'Every pupil receives their own guide to read before the conversation. It is written for them, in simple words.',
      points: [
        'Their main message, in their own words.',
        'How they felt, and what may have made things harder that day.',
        '"Teachers are people too": thinking about what might have been going on for the member of staff.',
        'Ideas to try next time, linked to the feelings they described.',
        'Tips for the conversation, and space to write what they want to say.',
      ],
      pages: seq('tos-talk', 5),
      caps: [
        'Hi Jordan',
        'Your feelings',
        'The other side',
        'Seeing it from both sides',
        'Tips you looked at',
      ],
    },
    {
      id: 'staff',
      tab: 'Staff Support Guide',
      title: 'The Staff Support Guide.',
      lead: "The member of staff who will talk it through, and the member of staff involved, receive a short guide by secure email to help them prepare. It gives the pupil's account. It does not decide what happened.",
      points: [
        "The pupil's main message, in their own words.",
        'Anything to act on now, such as a safety concern, hunger or tiredness.',
        "What the pupil says made things harder, with options to talk about.",
        'A five step plan for a calm conversation.',
        'A short record ready to copy into CPOMS, Arbor, Bromcom or SIMS.',
        'After the talk, staff record what was agreed in two clicks.',
      ],
      pages: seq('tos-staff', 4),
      caps: [
        "Jordan's account",
        'Options to discuss',
        'For your school system',
        'Full answers',
      ],
    },
    {
      id: 'insights',
      tab: 'School Insights',
      title: 'School Insights.',
      lead: 'One report each term, written for senior leaders and governors. No pupil names are shown.',
      points: [
        'A one page decision brief for leaders.',
        'Why pupils used The Other Side, and what they said made things harder.',
        'Patterns for groups of pupils, such as those on the SEN register.',
        'Up to three priorities, each with an owner and a review date.',
        'Whether things are improving from one term to the next.',
        'Evidence for the school\'s Ofsted self evaluation and inclusion strategy.',
      ],
      pages: seq('tos-insights', 10, true),
      caps: [
        'Cover',
        'Decision brief',
        'What is working',
        'What pupils told us',
        'Where and when',
        'Pupil groups',
        'Priorities and tracking disruption',
        'Ofsted self evaluation',
        'Evidence for inclusion',
        'The plan',
      ],
    },
  ],
};

export const THREE_RS: { big: string; small: string }[] = [
  {
    big: 'Recognise that neurodivergent children may experience and understand a situation differently.',
    small: 'A pupil who looks defiant may be overwhelmed. A pupil who calls out may be eager, not rude. The first step is noticing that there could be more going on.',
  },
  {
    big: 'Reflect on how I am seeing the situation, and what I might be missing.',
    small: 'Before acting, staff take a moment to check their own reading of the moment, and what the pupil might be trying to tell them.',
  },
  {
    big: "Respond to the child's needs, not just the behaviour.",
    small: 'The response meets the need underneath, to help stop the same moment happening again.',
  },
];

export const RS_IMAGES = [
  '/assets/overwhelm-class.jpg',
  '/assets/teacher-standing.jpg',
  '/assets/one-to-one.jpg',
];

export const FILMS: { num: string; title: string; blurb: string; situation: string; idea: string; img: string }[] = [
  { num: 'Film 1', title: 'The Three Second Pause', blurb: 'What if the pupil who won’t can’t, right now? A short pause before you respond can stop a small moment turning into a stand off.', img: '/assets/wtt-film-1.jpg', situation: 'Daniel, in Year 9, goes quiet at the back of an English lesson. When Ms Patel asks him to get his book out, he says he can’t. Repeating the instruction more firmly, in about a second, turns a small moment into a stand off.', idea: 'Pause for three seconds before you respond, then ask one calm question.' },
  { num: 'Film 2', title: 'Don’t Break What’s Working', blurb: 'A pupil doodling in a lesson may be doing the very thing that keeps them listening.', img: '/assets/wtt-film-2.jpg', situation: 'Hannah, in Year 9, draws while her maths teacher explains, and her doodles are the maths. Taking her pad away in front of the class ends with her being removed from the lesson.', idea: 'Before you remove something a pupil is doing, check whether it is the thing keeping them in the lesson.' },
  { num: 'Film 3', title: 'Say What You Mean', blurb: 'Some pupils hear exactly what we say, not what we mean. A literal answer is often an honest one.', img: '/assets/wtt-film-3.jpg', situation: 'Bilal, in Year 8, is autistic and often takes language exactly as it is said. Sarcasm, idioms and rhetorical questions get honest, literal answers that can look like cheek from the front of the room.', idea: 'Say what you mean, in plain words.' },
  { num: 'Film 4', title: 'Hold That Thought', blurb: 'For the pupil whose answers burst out before they can stop them, enthusiasm needs somewhere to go.', img: '/assets/wtt-film-4.jpg', situation: 'Amara, in Year 7, loves space, and the answers burst out of her before she can stop them. When she is shut down in front of the class, she switches off.', idea: 'Give enthusiasm somewhere to go: mini whiteboards for the whole class, and a simple “hold that thought”.' },
  { num: 'Film 5', title: 'Before the Label', blurb: 'You don’t need a diagnosis or a plan to make one small change for a pupil who is struggling today.', img: '/assets/wtt-film-5.jpg', situation: 'Kai, in Year 8, finds writing very hard, but he has no diagnosis or plan yet. Waiting for a referral and a meeting can cost him weeks of lessons. The referral still matters; it just does not have to come first.', idea: 'Make one small change you could undo in a minute, and tell someone what you did.' },
  { num: 'Film 6', title: 'One Thing at a Time', blurb: 'When instructions come all at once, some pupils lose the thread. Giving one step at a time can change the whole lesson.', img: '/assets/wtt-film-6.jpg', situation: 'In a practical Science lesson, Miss Fletcher gives four instructions in one sentence. Reuben and two others get the first part right, then stop.', idea: 'Say, Show, Wait: one instruction at a time, written on the board, and wait until it is done before giving the next.' },
  { num: 'Film 7', title: 'Borrow My Calm', blurb: 'When a pupil is overwhelmed, an adult’s steady voice and calm presence can help them settle.', img: '/assets/wtt-film-7.jpg', situation: 'A pupil in a Design and Technology lesson has gone past the point of being able to use words. Mr Hart does everything kind and helpful, but every question and every solution adds to what she is carrying.', idea: 'Lower, Slower, Alongside: stay calm, close and quiet, use fewer words, and wait.' },
  { num: 'Film 8', title: 'Laughing to Belong', blurb: 'The class clown may be trying to fit in, not trying to cause trouble.', img: '/assets/wtt-film-8.jpg', situation: 'Luke, in Year 8, has ADHD and is left out by his friends at lunch. In History he plays to the room to win them back, until sarcasm from his teacher turns the laughter against him.', idea: 'See the need under the jokes. Protect his standing and give his energy a job.' },
  { num: 'Film 9', title: 'When It Feels Personal', blurb: 'A pupil and a teacher can get stuck seeing each other as the problem. The adult is the one who can break the cycle.', img: '/assets/wtt-film-9.jpg', situation: 'Theo, in Year 8, feels unfairness very deeply. Three consequences in one lesson, each fair on its own, add up to one story at home: this teacher hates me.', idea: 'Step out of the cycle with one quiet conversation after class.' },
  { num: 'Film 10', title: 'Trying to Belong', blurb: 'A new Year 7 pupil chases attention from older pupils. Taking the audience away can calm things down faster than confronting him in front of them.', img: '/assets/wtt-film-10.jpg', situation: 'Toby, in Year 7, is six weeks into secondary school. He throws his water bottle higher and higher near a group of Year 11 boys, hoping to be noticed, but they are laughing at him. Confronting him only grows the audience.', idea: 'Take the audience away first, wait at a safe distance, then follow up with the people who support him.' },
  { num: 'Film 11', title: 'Before the Bell', blurb: 'What we bring into the classroom from our own morning shapes the lesson, and a moment to reset helps.', img: '/assets/wtt-film-11.jpg', situation: 'Mr Smith, a Geography teacher and single parent, carries a rushed morning at home straight into his first lesson. The class picks up on it quickly.', idea: 'Take five minutes to settle before the classroom, and have one honest conversation with a colleague.' },
];
