export default [
  {
    name: 'VentureMind AI', category: 'Bilingual AI', art: 'model', repo: 'VentureMind-AI',
    description: 'I fine-tuned Qwen3.5-4B on 12,548 preference pairs to help founders test ideas, estimate costs and plan small experiments in English or Tamil.',
    stack: 'LoRA · DPO · Flask', demo: 'https://venturemind-ai-orpin.vercel.app/'
  },
  {
    name: 'MedHub+', category: 'Hospital accessibility', art: 'relay', repo: 'med_link',
    description: 'I built a patient queue simulator and a bilingual desk tool. Relay turns English, Tamil or Tanglish requests into a pass staff can read offline.',
    stack: 'React · FastAPI · Node.js', demo: 'https://med-link-ten.vercel.app/relay/'
  },
  {
    name: 'ZeroWasteX', category: 'Food rescue', art: 'rescue', repo: 'ZeroWasteX',
    description: 'I built a pickup board where volunteers can find nearby surplus meals, reserve portions before a deadline and confirm collection.',
    stack: 'React · Flask · MongoDB', demo: 'https://zero-waste-x.vercel.app/demo'
  },
  {
    name: 'PredictEd', category: 'Adaptive learning', art: 'study', repo: 'PredictEd',
    description: 'I built a study planner that uses quiz results and missed prerequisites to recommend what a student should practice next.',
    stack: 'React · FastAPI · SQLite',
    details: [
      'A single test score can hide a gap in an earlier topic. PredictEd tracks repeated mistakes and learning pace alongside a student’s goals.',
      'The React interface sends assessment results to a Python service. It compares weak topics with their prerequisites, revises the learning path and recommends the next practice session.'
    ]
  },
  {
    name: 'Tracksmith', category: 'Competitive intelligence', art: 'radar', repo: 'Tracksmith',
    description: 'I built an agent that helps product managers spot new features, pricing changes and shifts in how competitors describe their products.',
    stack: 'Python · Flask · OpenAI',
    details: [
      'Product teams often track the same competitor across a homepage, release notes and a changelog. Tracksmith brings those updates together.',
      'The Flask app separates content collection from analysis. The agent compares updates and turns them into a brief for the team to review.'
    ]
  },
  {
    name: 'Fitness', category: 'Fitness analytics', art: 'weight', repo: 'fitness',
    description: 'I built a Django app that helps members plan workouts and gives gym staff forecasts of peak hours and membership drop-off.',
    stack: 'Django · scikit-learn · pandas',
    details: [
      'Members need routines they can adjust, while gym staff need to plan for demand. The app keeps those workflows separate.',
      'Django handles workout requests, equipment and member records. Separate models estimate gym traffic and member churn. The repository includes sample data for trying the training workflow.'
    ]
  },
  {
    name: 'ReclaimAI', category: 'Payment recovery', art: 'recover', repo: 'ReclaimAI',
    description: 'I built a simulator to compare fixed retry rules with an AI agent that decides how and when to retry failed payments.',
    stack: 'Go · FastAPI · XGBoost',
    details: [
      'An immediate retry may help after a brief service interruption. Other failures call for a delay or a different payment method.',
      'A Go API receives simulated events. XGBoost predicts the likely cause and an agent considers past attempts and gateway health. The dashboard compares its choices against fixed rules using simulated transactions.'
    ]
  }
];
