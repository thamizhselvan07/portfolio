export default [
  {
    name: 'VentureMind AI', category: 'Bilingual AI', art: 'model', repo: 'VentureMind-AI',
    description: 'I fine-tuned Qwen3.5-4B on 12,548 preference pairs to help founders test ideas, estimate costs and plan small experiments in English or Tamil.',
    stack: 'LoRA · DPO · Flask', demo: 'https://venturemind-ai-orpin.vercel.app/'
  },
  {
    name: 'MedHub+', category: 'Hospital accessibility', art: 'relay', repo: 'med_link',
    description: 'A patient queue simulator and a hospital check-in tool. Patients can describe what they need in English, Tamil or Tanglish and get a pass staff can read offline.',
    stack: 'React · FastAPI · Node.js', demo: 'https://med-link-ten.vercel.app/relay/'
  },
  {
    name: 'ZeroWasteX', category: 'Food rescue', art: 'rescue', repo: 'ZeroWasteX',
    description: 'Volunteers can find surplus meals nearby, reserve portions before the pickup deadline and confirm collection on a shared board.',
    stack: 'React · Flask · MongoDB', demo: 'https://zero-waste-x.vercel.app/', linkLabel: 'Live site'
  },
  {
    name: 'PredictEd', category: 'Adaptive learning', art: 'study', repo: 'PredictEd',
    description: 'After each quiz, this study planner checks which earlier topics a student may have missed and recommends what to practice next.',
    stack: 'React · FastAPI · SQLite',
    details: [
      'A single test score can hide a gap in an earlier topic. PredictEd tracks repeated mistakes and learning pace alongside a student’s goals.',
      'The React interface sends assessment results to a Python service. It compares weak topics with their prerequisites, revises the learning path and recommends the next practice session.'
    ]
  },
  {
    name: 'Tracksmith', category: 'Competitive intelligence', art: 'radar', repo: 'Tracksmith',
    description: 'An AI agent compares competitors’ websites and release notes to flag new features, pricing changes and shifts in messaging.',
    stack: 'Python · Flask · OpenAI',
    details: [
      'Product teams often track the same competitor across a homepage, release notes and a changelog. Tracksmith brings those updates together.',
      'The Flask app separates content collection from analysis. The agent compares updates and turns them into a brief for the team to review.'
    ]
  },
  {
    name: 'Fitness', category: 'Fitness analytics', art: 'weight', repo: 'fitness',
    description: 'Members can plan workouts around available equipment. Separate models help gym staff forecast busy hours and identify members at risk of leaving.',
    stack: 'Django · scikit-learn · pandas',
    details: [
      'Members need routines they can adjust, while gym staff need to plan for demand. The app keeps those workflows separate.',
      'Django handles workout requests, equipment and member records. Separate models estimate gym traffic and member churn. The repository includes sample data for trying the training workflow.'
    ]
  },
  {
    name: 'ReclaimAI', category: 'Payment recovery', art: 'recover', repo: 'ReclaimAI',
    description: 'I simulated failed payments to compare two recovery strategies. One follows fixed retry rules. The other uses an AI agent to choose when and how to retry.',
    stack: 'Go · FastAPI · XGBoost',
    details: [
      'An immediate retry may help after a brief service interruption. Other failures call for a delay or a different payment method.',
      'A Go API receives simulated events. XGBoost predicts the likely cause and an agent considers past attempts and gateway health. The dashboard compares its choices against fixed rules using simulated transactions.'
    ]
  }
];
