/** Draft copy — Dec 21 report action: help Preston clients judge fit, then narrow by practitioner experience. */

export const CHOOSE_CARE_SLUG = 'about' as const;

export const CHOOSE_CARE_HEADLINE = 'Choosing ongoing osteopathy or massage care in Preston';

export const CHOOSE_CARE_INTRO =
  'If you live in Preston or Melbourne’s north and want a regular clinic—not a one-off spa visit—these questions help you judge whether Soma Studio’s care setting and service mix fit your priorities, before you look at practitioner experience below.';

export type CareFitRow = {
  priority: string;
  whySomaFits: string;
};

export const CARE_SETTING_FIT: CareFitRow[] = [
  {
    priority: 'Hands-on assessment and a clear plan',
    whySomaFits:
      'Osteopathy and remedial massage are delivered as clinical allied-health care in a calm studio—not aroma-only pampering without clinical intent.',
  },
  {
    priority: 'Recurring maintenance or progress you can track',
    whySomaFits:
      'Many Preston and inner-north clients book ongoing care. We focus on how you move, recover, and feel week to week.',
  },
  {
    priority: 'Quiet, professional environment',
    whySomaFits:
      'Soma Studio sits inside Wellness Social Club at 6 Plenty Rd—a dedicated body-and-mind space with room for focused treatment.',
  },
  {
    priority: 'Easy access from Northcote, Thornbury, Reservoir, Coburg',
    whySomaFits:
      'One Preston address for osteopathy and massage, with online booking and extended weekday hours.',
  },
];

export type ServiceChoice = {
  name: string;
  path: string;
  chooseWhen: string;
  notIdealWhen: string;
};

export const SERVICE_MIX_CHOICES: ServiceChoice[] = [
  {
    name: 'Osteopathy',
    path: '/osteopathy',
    chooseWhen:
      'Stiffness, pain, or movement limits; you want whole-person hands-on care and exercise or lifestyle advice from an osteopath.',
    notIdealWhen:
      'You only want a full-body relaxation massage with no musculoskeletal assessment (see relaxation massage).',
  },
  {
    name: 'Remedial massage',
    path: '/massage',
    chooseWhen:
      'Tight muscles, training recovery, headaches linked to posture, or an area that needs targeted soft-tissue work.',
    notIdealWhen: 'You prefer light pressure only and no focus on a specific problem area.',
  },
  {
    name: 'Relaxation massage',
    path: '/massage',
    chooseWhen:
      'Stress relief, unwinding, or nurture-focused touch without a remedial treatment plan.',
    notIdealWhen:
      'You need deep assessment of injury, chronic pain, or sports-related restriction—start with osteopathy or remedial massage.',
  },
];

export type PractitionerMatch = {
  name: string;
  role: string;
  experienceSummary: string;
  bestFor: string;
};

/** Mirror CMS team (draft bios updated via scripts/seed-choose-care-draft.mjs). */
export const PRACTITIONER_MATCH_GUIDE: PractitionerMatch[] = [
  {
    name: 'Dr Charles Robinson',
    role: 'Osteopath',
    experienceSummary:
      'Registered osteopath focused on movement, pain, and sustainable recovery for north-Melbourne patients.',
    bestFor:
      'Ongoing structural care, exercise advice, and first visits when you are unsure osteopathy vs massage.',
  },
  {
    name: 'Matina Tsoukatos',
    role: 'Massage therapist',
    experienceSummary:
      'Experienced in therapeutic and restorative massage for clients who book regularly from Preston and nearby suburbs.',
    bestFor: 'Maintenance massage and clients who want consistent practitioner familiarity.',
  },
  {
    name: 'Jake Kidman',
    role: 'Remedial massage therapist',
    experienceSummary:
      'Remedial-focused soft-tissue work for restriction, training load, and problem areas.',
    bestFor: 'Targeted remedial sessions when you know the region or issue you want treated.',
  },
];

export const CHOOSE_CARE_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: 'Is Soma Studio a spa or a clinic?',
    answer:
      'Soma Studio is an allied-health studio offering osteopathy and massage in Preston. Care is hands-on and clinically oriented—closer to a treatment clinic than a day spa, in a calm wellness setting at Wellness Social Club.',
  },
  {
    question: 'I want regular massage in Preston—which service should I book?',
    answer:
      'Book remedial massage if you want targeted work on tight or painful areas; book relaxation massage if you want stress relief and lighter pressure. Unsure? Osteopathy can assess whether soft tissue, movement, or both will help.',
  },
  {
    question: 'How do I pick a practitioner at Soma Studio?',
    answer:
      'Match your goal first: osteopath for pain and movement plans; remedial therapist for specific soft-tissue issues; massage therapist for ongoing therapeutic or relaxation care. Practitioner bios on our About page document experience and who each practitioner suits best.',
  },
  {
    question: 'Do you treat people from outside Preston?',
    answer:
      'Yes. Many regular clients travel from Northcote, Thornbury, Reservoir, Coburg, Brunswick, Fairfield, and Heidelberg for ongoing osteopathy or massage at our Plenty Rd Preston studio.',
  },
];
