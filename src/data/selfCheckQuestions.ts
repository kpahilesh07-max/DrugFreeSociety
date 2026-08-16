// File: src/data/selfCheckQuestions.ts
// Non-clinical, informational self-reflection questionnaire.
// This is NOT a diagnostic tool. Each answer maps to a score (0-3);
// the total score buckets into Low / Moderate / High reflection levels.

export interface SelfCheckOption {
  label: string;
  score: number;
}

export interface SelfCheckQuestion {
  id: string;
  question: string;
  options: SelfCheckOption[];
}

export const selfCheckQuestions: SelfCheckQuestion[] = [
  {
    id: 'q1',
    question: 'How often are you around situations where drugs or alcohol are being used?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Rarely', score: 1 },
      { label: 'Sometimes', score: 2 },
      { label: 'Often', score: 3 },
    ],
  },
  {
    id: 'q2',
    question: 'Have you ever felt pressured by friends or classmates to try something you weren\u2019t comfortable with?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Once or twice', score: 1 },
      { label: 'A few times', score: 2 },
      { label: 'Regularly', score: 3 },
    ],
  },
  {
    id: 'q3',
    question: 'How confident do you feel saying "no" in a pressuring situation?',
    options: [
      { label: 'Very confident', score: 0 },
      { label: 'Somewhat confident', score: 1 },
      { label: 'Not very confident', score: 2 },
      { label: 'Not confident at all', score: 3 },
    ],
  },
  {
    id: 'q4',
    question: 'Have you used any substance (including vaping or alcohol) to cope with stress or emotions?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Rarely', score: 1 },
      { label: 'Sometimes', score: 2 },
      { label: 'Often', score: 3 },
    ],
  },
  {
    id: 'q5',
    question: 'Do you know where to find help or information if you or a friend needed it?',
    options: [
      { label: 'Yes, definitely', score: 0 },
      { label: 'I have some idea', score: 1 },
      { label: 'Not really', score: 2 },
      { label: 'No idea at all', score: 3 },
    ],
  },
  {
    id: 'q6',
    question: 'How often do you think about the risks before making a decision in a social setting?',
    options: [
      { label: 'Always', score: 0 },
      { label: 'Usually', score: 1 },
      { label: 'Sometimes', score: 2 },
      { label: 'Rarely', score: 3 },
    ],
  },
  {
    id: 'q7',
    question: 'Have you noticed changes in your sleep, mood, or grades that worry you or others around you?',
    options: [
      { label: 'No', score: 0 },
      { label: 'A little', score: 1 },
      { label: 'Somewhat', score: 2 },
      { label: 'Yes, significantly', score: 3 },
    ],
  },
];
