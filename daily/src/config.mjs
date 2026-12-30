export const SITE = {
  name: 'AuraClicker Daily', origin: 'https://auraclicker.online',
  repository: 'https://github.com/VulcanEon/openkrillion.com-service',
  description: 'Mine the Aura Mines in AuraClicker Daily. Seven prompts, 25 seconds each. Rare answers dig deeper.',
  title: 'AuraClicker Daily — Mine the Aura Mines',
  languages: ['en', 'zh'], gameplayLanguage: 'en',
  price: { amount: 0, currency: 'USD', label: 'Free to play', checkout: false },
  rounds: 7, previewSeconds: 3, answerSeconds: 25, maxScore: 700, metresPerPoint: 10,
  models: [], credits: false, accounts: false,
  modes: ['daily', 'practice'],
  features: ['Daily seven-prompt trivia', 'Practice dives', 'Six rarity tiers', 'Typo correction with confirmation', 'Animated pixel-art mine descent', 'Synthesized sound effects', 'Score and depth report', 'Answer review', 'Local history and streaks', 'Shareable results', 'Low-power and colorblind modes'],
  analytics: { plausible: 'https://analytics.howtosurvive.ai/js/pa-TN8noFWTdpdOXZHfj4hrX.js' },
};
export const publicConfig = site => ({ name: site.name, origin: site.origin, repository: site.repository, price: site.price, rounds: site.rounds, previewSeconds: site.previewSeconds, answerSeconds: site.answerSeconds, maxScore: site.maxScore, metresPerPoint: site.metresPerPoint, models: site.models, credits: site.credits, accounts: site.accounts, modes: site.modes, features: site.features, languages: site.languages, gameplayLanguage: site.gameplayLanguage });
