require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Skill = require('../models/Skill');
const ExchangeRequest = require('../models/ExchangeRequest');
const Review = require('../models/Review');

const demoUsers = [
  {
    fullName: 'Admin User',
    email: 'admin@skillswap.com',
    password: 'Admin123!',
    bio: 'Platform administrator ensuring a safe and collaborative learning community.',
    institution: 'SkillSwap HQ',
    teachSkills: ['System Design', 'Node.js'],
    learnSkills: ['UI/UX Design'],
    experienceLevel: 'Expert',
    availability: 'Weekdays 9 AM - 5 PM',
    learningMode: 'Online',
    rating: 5.0,
    completedExchanges: 12,
    role: 'admin',
  },
  {
    fullName: 'Aarav Sharma',
    email: 'aarav@skillswap.com',
    password: 'Password123!',
    bio: 'CS undergrad passionate about Python, backend APIs, and learning visual design.',
    institution: 'IIT Delhi',
    teachSkills: ['Python', 'JavaScript', 'Node.js'],
    learnSkills: ['Figma', 'Graphic Design', 'UI/UX Design'],
    experienceLevel: 'Advanced',
    availability: 'Weekends & Evenings',
    learningMode: 'Online',
    rating: 4.8,
    completedExchanges: 6,
  },
  {
    fullName: 'Priya Patel',
    email: 'priya@skillswap.com',
    password: 'Password123!',
    bio: 'Product designer who loves Figma and Photoshop, looking to build full-stack web apps.',
    institution: 'NID Ahmedabad',
    teachSkills: ['Figma', 'Graphic Design', 'UI/UX Design', 'Photoshop'],
    learnSkills: ['Python', 'React', 'JavaScript'],
    experienceLevel: 'Advanced',
    availability: 'Evenings 6 PM - 9 PM',
    learningMode: 'Online',
    rating: 4.9,
    completedExchanges: 8,
  },
  {
    fullName: 'Rohan Verma',
    email: 'rohan@skillswap.com',
    password: 'Password123!',
    bio: 'Full-stack React developer eager to learn data science and machine learning.',
    institution: 'BITS Pilani',
    teachSkills: ['React', 'JavaScript', 'Tailwind CSS'],
    learnSkills: ['Data Science', 'Python', 'SQL'],
    experienceLevel: 'Intermediate',
    availability: 'Weekends',
    learningMode: 'Both',
    rating: 4.6,
    completedExchanges: 4,
  },
  {
    fullName: 'Ananya Iyer',
    email: 'ananya@skillswap.com',
    password: 'Password123!',
    bio: 'Data analyst & ML enthusiast wanting to sharpen frontend skills and video editing.',
    institution: 'NIT Trichy',
    teachSkills: ['Data Science', 'Python', 'SQL'],
    learnSkills: ['React', 'Video Editing'],
    experienceLevel: 'Advanced',
    availability: 'Mon, Wed, Fri Evenings',
    learningMode: 'Online',
    rating: 4.7,
    completedExchanges: 5,
  },
  {
    fullName: 'Kabir Mehta',
    email: 'kabir@skillswap.com',
    password: 'Password123!',
    bio: 'Filmmaker & Premiere Pro editor exploring digital marketing and SEO.',
    institution: 'Mumbai University',
    teachSkills: ['Video Editing', 'Photography', 'Premiere Pro'],
    learnSkills: ['Digital Marketing', 'SEO', 'Public Speaking'],
    experienceLevel: 'Advanced',
    availability: 'Flexible',
    learningMode: 'Both',
    rating: 4.5,
    completedExchanges: 3,
  },
  {
    fullName: 'Sneha Reddy',
    email: 'sneha@skillswap.com',
    password: 'Password123!',
    bio: 'Growth marketer & content strategist learning photography and Spanish.',
    institution: 'ISB Hyderabad',
    teachSkills: ['Digital Marketing', 'SEO', 'Public Speaking'],
    learnSkills: ['Photography', 'Spanish', 'Video Editing'],
    experienceLevel: 'Intermediate',
    availability: 'Weekends',
    learningMode: 'Online',
    rating: 4.8,
    completedExchanges: 5,
  },
  {
    fullName: 'Vikram Singh',
    email: 'vikram@skillswap.com',
    password: 'Password123!',
    bio: 'Cybersecurity researcher & ethical hacker who wants to learn acoustic guitar.',
    institution: 'IIIT Hyderabad',
    teachSkills: ['Cybersecurity', 'Linux', 'Network Security'],
    learnSkills: ['Guitar', 'Music Theory'],
    experienceLevel: 'Expert',
    availability: 'Weeknights after 8 PM',
    learningMode: 'Online',
    rating: 4.9,
    completedExchanges: 7,
  },
  {
    fullName: 'Meera Nair',
    email: 'meera@skillswap.com',
    password: 'Password123!',
    bio: 'Classical & acoustic guitarist interested in cybersecurity fundamentals and Python.',
    institution: 'Christ University',
    teachSkills: ['Guitar', 'Music Theory', 'Piano'],
    learnSkills: ['Cybersecurity', 'Python'],
    experienceLevel: 'Advanced',
    availability: 'Weekends & Tue/Thu',
    learningMode: 'Both',
    rating: 4.7,
    completedExchanges: 4,
  },
  {
    fullName: 'Arjun Kapoor',
    email: 'arjun@skillswap.com',
    password: 'Password123!',
    bio: 'Polyglot & business major teaching Spanish and financial modeling.',
    institution: 'Delhi University',
    teachSkills: ['Spanish', 'Business Strategy', 'Excel'],
    learnSkills: ['JavaScript', 'Digital Marketing'],
    experienceLevel: 'Intermediate',
    availability: 'Afternoons',
    learningMode: 'Online',
    rating: 4.4,
    completedExchanges: 2,
  },
];

const skillsTemplate = [
  { name: 'Python', category: 'Programming', experienceLevel: 'Advanced', description: 'Core Python, data structures, scripting, and automation.', learningObjectives: ['Syntax & OOP', 'APIs & Scripting', 'Real projects'] },
  { name: 'JavaScript', category: 'Programming', experienceLevel: 'Intermediate', description: 'Modern ES6+, async/await, DOM manipulation, and closures.', learningObjectives: ['ES6+ Features', 'Async JS', 'Browser APIs'] },
  { name: 'React', category: 'Web Development', experienceLevel: 'Intermediate', description: 'Component architecture, hooks, state management, and routing.', learningObjectives: ['Hooks & Context', 'API Integration', 'SPA Routing'] },
  { name: 'Node.js', category: 'Web Development', experienceLevel: 'Advanced', description: 'REST APIs with Express, JWT auth, and MongoDB integration.', learningObjectives: ['Express Middleware', 'Auth & Security', 'MongoDB'] },
  { name: 'Tailwind CSS', category: 'Web Development', experienceLevel: 'Intermediate', description: 'Rapid responsive UI design with utility-first CSS.', learningObjectives: ['Responsive Layouts', 'Custom Themes', 'Components'] },
  { name: 'Figma', category: 'UI/UX Design', experienceLevel: 'Advanced', description: 'Wireframing, auto-layout, design systems, and prototyping.', learningObjectives: ['Auto-Layout', 'Design Systems', 'Interactive Prototypes'] },
  { name: 'UI/UX Design', category: 'UI/UX Design', experienceLevel: 'Intermediate', description: 'User research, information architecture, and usability heuristics.', learningObjectives: ['User Flows', 'Wireframing', 'Usability Testing'] },
  { name: 'Graphic Design', category: 'Graphic Design', experienceLevel: 'Advanced', description: 'Typography, color theory, branding, and social media creatives.', learningObjectives: ['Brand Identity', 'Typography', 'Layout Balance'] },
  { name: 'Photoshop', category: 'Graphic Design', experienceLevel: 'Intermediate', description: 'Photo retouching, compositing, and digital illustration.', learningObjectives: ['Layers & Masks', 'Color Grading', 'Composites'] },
  { name: 'Data Science', category: 'Data Science', experienceLevel: 'Advanced', description: 'Pandas, NumPy, data visualization, and predictive modeling.', learningObjectives: ['Data Cleaning', 'EDA', 'Scikit-Learn'] },
  { name: 'SQL', category: 'Data Science', experienceLevel: 'Intermediate', description: 'Complex queries, joins, aggregations, and schema design.', learningObjectives: ['Joins & Subqueries', 'Window Functions', 'Indexing'] },
  { name: 'Video Editing', category: 'Video Editing', experienceLevel: 'Advanced', description: 'Storytelling through cuts, color grading, and sound design.', learningObjectives: ['Timeline Pacing', 'Color Correction', 'Audio Mixing'] },
  { name: 'Premiere Pro', category: 'Video Editing', experienceLevel: 'Intermediate', description: 'Professional editing workflow, keyframes, and export presets.', learningObjectives: ['Keyframing', 'Transitions', 'Effects'] },
  { name: 'Photography', category: 'Photography', experienceLevel: 'Intermediate', description: 'Composition, manual exposure triangle, and portrait lighting.', learningObjectives: ['Exposure Triangle', 'Framing', 'Lightroom Basics'] },
  { name: 'Digital Marketing', category: 'Digital Marketing', experienceLevel: 'Intermediate', description: 'Social media growth, paid acquisition, and content funnels.', learningObjectives: ['Content Strategy', 'Analytics', 'Ad Campaigns'] },
  { name: 'SEO', category: 'Digital Marketing', experienceLevel: 'Beginner', description: 'On-page optimization, keyword research, and technical SEO.', learningObjectives: ['Keyword Research', 'On-Page SEO', 'Search Console'] },
  { name: 'Cybersecurity', category: 'Cybersecurity', experienceLevel: 'Expert', description: 'Web app security, OWASP Top 10, and ethical hacking basics.', learningObjectives: ['OWASP Top 10', 'Vulnerability Assessment', 'Defense'] },
  { name: 'Linux', category: 'Cybersecurity', experienceLevel: 'Intermediate', description: 'Shell scripting, permissions, networking, and server admin.', learningObjectives: ['Bash Scripting', 'Process Mgmt', 'Permissions'] },
  { name: 'Guitar', category: 'Music', experienceLevel: 'Advanced', description: 'Chords, fingerstyle, rhythm patterns, and song arrangement.', learningObjectives: ['Barre Chords', 'Fingerpicking', 'Strumming'] },
  { name: 'Music Theory', category: 'Music', experienceLevel: 'Intermediate', description: 'Scales, intervals, chord progressions, and ear training.', learningObjectives: ['Circle of Fifths', 'Chord Voicings', 'Harmony'] },
  { name: 'Spanish', category: 'Languages', experienceLevel: 'Intermediate', description: 'Conversational Spanish, grammar essentials, and pronunciation.', learningObjectives: ['Everyday Phrases', 'Verb Conjugation', 'Listening'] },
  { name: 'Business Strategy', category: 'Business', experienceLevel: 'Intermediate', description: 'Competitive analysis, lean canvas, and go-to-market planning.', learningObjectives: ['Market Sizing', 'Lean Canvas', 'Pitch Decks'] },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Promise.all([
      User.deleteMany({}),
      Skill.deleteMany({}),
      ExchangeRequest.deleteMany({}),
      Review.deleteMany({}),
    ]);

    const createdUsers = [];
    for (const u of demoUsers) {
      const user = await User.create(u);
      createdUsers.push(user);
    }

    const skillsWithOwners = skillsTemplate.map((s, idx) => ({
      ...s,
      createdBy: createdUsers[(idx % (createdUsers.length - 1)) + 1]._id,
    }));
    await Skill.insertMany(skillsWithOwners);

    // Create sample exchange requests
    const req1 = await ExchangeRequest.create({
      sender: createdUsers[1]._id, // Aarav
      receiver: createdUsers[2]._id, // Priya
      senderSkill: 'Python',
      receiverSkill: 'Figma',
      message: 'Hey Priya! I would love to learn Figma auto-layout and can help you with Python.',
      status: 'Accepted',
    });

    const req2 = await ExchangeRequest.create({
      sender: createdUsers[3]._id, // Rohan
      receiver: createdUsers[4]._id, // Ananya
      senderSkill: 'React',
      receiverSkill: 'Data Science',
      message: 'Hi Ananya, happy to teach React hooks in exchange for Data Science basics!',
      status: 'Completed',
    });

    await ExchangeRequest.create({
      sender: createdUsers[7]._id, // Vikram
      receiver: createdUsers[8]._id, // Meera
      senderSkill: 'Cybersecurity',
      receiverSkill: 'Guitar',
      message: 'Would love to trade cybersecurity fundamentals for acoustic guitar lessons!',
      status: 'Pending',
    });

    // Sample review for completed exchange
    await Review.create({
      reviewer: createdUsers[3]._id,
      reviewee: createdUsers[4]._id,
      exchangeRequest: req2._id,
      rating: 5,
      comment: 'Ananya explained Pandas and data cleaning super clearly. Amazing exchange!',
    });

    console.log('✅ Seeded 10 users, 22 skills, 3 exchange requests, and 1 review.');
    console.log('Demo User: aarav@skillswap.com / Password123!');
    console.log('Admin User: admin@skillswap.com / Admin123!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
})();
