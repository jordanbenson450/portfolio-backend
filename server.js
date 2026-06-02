const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── DATA ─────────────────────────────────────────────────────────────────────
const skills = [
  { name: 'Python', category: 'Language' },
  { name: 'R', category: 'Language' },
  { name: 'SQL', category: 'Language' },
  { name: 'TensorFlow', category: 'ML Framework' },
  { name: 'PyTorch', category: 'ML Framework' },
  { name: 'Scikit-learn', category: 'ML Framework' },
  { name: 'Pandas', category: 'Data Analysis' },
  { name: 'NumPy', category: 'Data Analysis' },
  { name: 'Matplotlib', category: 'Visualization' },
  { name: 'Tableau', category: 'Visualization' },
  { name: 'Power BI', category: 'Visualization' },
  { name: 'Apache Spark', category: 'Big Data' },
  { name: 'AWS SageMaker', category: 'Cloud ML' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Git', category: 'DevOps' },
  { name: 'PostgreSQL', category: 'Database' },
];

const projects = [
  {
    title: 'Customer Churn Prediction',
    type: 'Machine Learning',
    description: 'Built a gradient boosting model to predict customer churn for a telecom company, achieving 91% accuracy. Reduced churn by 18% after deployment.',
    stack: ['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'AWS']
  },
  {
    title: 'Real-Time Sentiment Dashboard',
    type: 'NLP · Data Engineering',
    description: 'Developed a pipeline that streams Twitter/X data, runs sentiment analysis using a fine-tuned BERT model, and displays live results on an interactive dashboard.',
    stack: ['Python', 'Hugging Face', 'Apache Kafka', 'Plotly Dash']
  },
  {
    title: 'Sales Forecasting System',
    type: 'Time Series Analysis',
    description: 'Designed a multi-step LSTM model to forecast monthly sales across 50+ product categories. Deployed as an internal API used by the finance team.',
    stack: ['Python', 'TensorFlow', 'Flask', 'PostgreSQL', 'Docker']
  },
  {
    title: 'Medical Image Classification',
    type: 'Computer Vision',
    description: 'Trained a CNN to classify skin lesion images into 7 categories. Achieved 89% accuracy on the HAM10000 dataset and presented findings at a university seminar.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'ResNet-50']
  },
  {
    title: 'Housing Price Predictor',
    type: 'Regression · EDA',
    description: 'End-to-end regression pipeline on Dar es Salaam housing data: cleaning, feature engineering, model selection, and a Streamlit app for interactive price estimates.',
    stack: ['Python', 'Scikit-learn', 'Streamlit', 'Matplotlib']
  },
  {
    title: 'Recommendation Engine',
    type: 'Collaborative Filtering',
    description: 'Built a hybrid recommender system combining collaborative filtering and content-based methods for an e-commerce client, increasing click-through rates by 23%.',
    stack: ['Python', 'Surprise', 'FastAPI', 'Redis']
  }
];

// ─── ROUTES ───────────────────────────────────────────────────────────────────

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'Jordan Benson — Portfolio API',
    status: 'running',
    endpoints: ['/api/skills', '/api/projects', '/api/contact', '/api/profile']
  });
});

// Get all skills
app.get('/api/skills', (req, res) => {
  res.json({ skills });
});

// Get all projects
app.get('/api/projects', (req, res) => {
  res.json({ projects });
});

// Get profile info
app.get('/api/profile', (req, res) => {
  res.json({
    name: 'Jordan Benson',
    title: 'Data Scientist',
    location: 'Dar es Salaam, Tanzania',
    email: 'jordan.benson@email.com',
    bio: 'Data Scientist with 3+ years of experience building ML models and data pipelines.'
  });
});

// Handle contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Validate inputs
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // In a real app you'd send an email here (e.g. with Nodemailer / SendGrid)
  console.log(`\n📩 New message from: ${name} <${email}>\n${message}\n`);

  res.json({ success: true, message: 'Message received! Jordan will get back to you soon.' });
});

// ─── START ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Portfolio API running on port ${PORT}`);
});
