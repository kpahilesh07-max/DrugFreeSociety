// File: src/data/tipsAndQuotes.ts
// Mock daily tips / motivational quotes.

export interface Tip {
  id: string;
  text: string;
}

export const tipsAndQuotes: Tip[] = [
  { id: 't1', text: 'Your future is worth more than a moment of pressure. Choose yourself.' },
  { id: 't2', text: 'Saying "no" today is saying "yes" to your goals tomorrow.' },
  { id: 't3', text: 'Real friends respect your choices \u2014 no explanation needed.' },
  { id: 't4', text: 'Small healthy choices, made daily, build a strong future.' },
  { id: 't5', text: 'It\u2019s okay to walk away from situations that don\u2019t feel right.' },
  { id: 't6', text: 'Asking for help is a sign of strength, not weakness.' },
  { id: 't7', text: 'You are more than any label or pressure placed on you.' },
  { id: 't8', text: 'Every day you choose a healthy path is a win worth celebrating.' },
  { id: 't9', text: 'Curiosity is natural \u2014 but so is knowing your limits and staying safe.' },
  { id: 't10', text: 'A clear mind today builds a stronger tomorrow.' },
];
