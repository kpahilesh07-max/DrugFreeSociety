// File: src/data/topics.ts
// Mock content layer for the "Learn" section.
// Structured so this array could later be swapped for an API response
// of the same shape, without changing any screen code.

export interface Topic {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
}

export const topics: Topic[] = [
  {
    id: 'what-are-drugs',
    title: 'What Are Drugs?',
    summary:
      'Drugs are substances that change how your body or mind works. Some are medicines used safely under a doctor\u2019s care, while others are misused and can seriously harm your health.',
    bullets: [
      'A drug is any substance that changes how the body or brain functions.',
      'Medicines prescribed by a doctor are drugs used for a specific health purpose, in controlled doses.',
      'Misuse means taking a substance in a way, amount, or situation it wasn\u2019t meant for.',
      'Some substances are illegal in most places specifically because of how harmful and addictive they are.',
      'Understanding the difference helps you make informed, safe choices.',
    ],
  },
  {
    id: 'common-substances',
    title: 'Common Substances to Know About',
    summary:
      'Being aware of commonly misused substances helps you recognize risky situations and make safer choices for yourself and your friends.',
    bullets: [
      'Alcohol and tobacco/nicotine are legal for adults in many places but still carry real health risks.',
      'Cannabis (marijuana) affects memory, coordination, and decision-making, especially in developing brains.',
      'Prescription medicines (like painkillers or sedatives) can be dangerous when taken without medical supervision.',
      'Stimulants and other illicit drugs carry high risks of addiction, overdose, and long-term harm.',
      'Vaping products can also contain nicotine or other harmful chemicals, despite sometimes being marketed as "safer."',
    ],
  },
  {
    id: 'effects-on-health',
    title: 'Effects on Health',
    summary:
      'Drug misuse can affect nearly every part of the body and mind, both in the short term and over many years.',
    bullets: [
      'Short-term effects can include impaired judgment, dizziness, nausea, or dangerous changes in heart rate.',
      'Long-term misuse can damage the brain, liver, heart, and lungs.',
      'Mental health can be affected too, including increased risk of anxiety, depression, or dependency.',
      'Physical dependence can develop, making it hard to stop without support.',
      'Recovery is possible with the right help \u2014 health effects are not the end of the story.',
    ],
  },
  {
    id: 'legal-consequences',
    title: 'Legal Consequences',
    summary:
      'Beyond health risks, using or possessing illegal substances can carry serious legal consequences that affect your future.',
    bullets: [
      'Laws vary by country and region, but possession, use, or sale of many substances is a criminal offense.',
      'A criminal record can affect education, jobs, and travel opportunities later in life.',
      'Driving or operating machinery under the influence is illegal almost everywhere and highly dangerous.',
      'Some countries have very strict penalties, so it\u2019s important to know local laws.',
      'Staying informed helps you protect your future as well as your health.',
    ],
  },
  {
    id: 'how-to-say-no',
    title: 'How to Say No',
    summary:
      'Peer pressure is one of the most common reasons people try drugs. Having a plan makes it easier to say no confidently.',
    bullets: [
      'Practice a simple, direct response like "No thanks, I\u2019m good" \u2014 you don\u2019t owe anyone an explanation.',
      'Suggest an alternative activity to change the direction of the moment.',
      'If it feels uncomfortable, it\u2019s okay to simply leave the situation.',
      'Surround yourself with friends who respect your choices.',
      'Remember: a real friend won\u2019t pressure you after you\u2019ve said no.',
    ],
  },
  {
    id: 'helping-a-friend',
    title: 'Helping a Friend',
    summary:
      'If you\u2019re worried about a friend, your support can make a real difference. You don\u2019t have to have all the answers.',
    bullets: [
      'Talk to them privately, calmly, and without judgment.',
      'Listen first \u2014 try to understand what they\u2019re going through.',
      'Encourage them to talk to a trusted adult, counselor, or helpline.',
      'Avoid ultimatums or shaming, which can push people away.',
      'If there\u2019s ever an immediate danger (like an overdose), seek emergency help right away.',
    ],
  },
];
