// Seed an admin user and a few sample jobs.
// Usage: npm run seed
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Job = require('./models/Job');

const run = async () => {
  await connectDB();

  const adminEmail = 'admin@recruit.com';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: 'System Admin',
      email: adminEmail,
      password: 'Admin@123',
      role: 'admin',
    });
    console.log('Created admin user:', adminEmail, '/ password: Admin@123');
  } else {
    console.log('Admin user already exists:', adminEmail);
  }

  const count = await Job.countDocuments();
  if (count === 0) {
    await Job.insertMany([
      {
        title: 'Frontend Engineer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        experienceLevel: 'Mid',
        salaryMin: 60000,
        salaryMax: 90000,
        description: 'Build delightful user interfaces for our recruitment platform.',
        responsibilities: ['Ship React features', 'Collaborate with design', 'Write tests'],
        requirements: ['2+ years React', 'Strong CSS skills', 'Git'],
        status: 'Open',
        postedBy: admin._id,
      },
      {
        title: 'HR Coordinator',
        department: 'Human Resources',
        location: 'Jaipur, India',
        type: 'Full-time',
        experienceLevel: 'Entry',
        salaryMin: 25000,
        salaryMax: 35000,
        description: 'Support the recruitment lifecycle from sourcing to onboarding.',
        responsibilities: ['Screen candidates', 'Schedule interviews', 'Maintain records'],
        requirements: ['Excellent communication', 'Detail oriented'],
        status: 'Open',
        postedBy: admin._id,
      },
      {
        title: 'Backend Engineer (Node.js)',
        department: 'Engineering',
        location: 'Bengaluru, India',
        type: 'Full-time',
        experienceLevel: 'Senior',
        salaryMin: 120000,
        salaryMax: 160000,
        description: 'Design and scale our Node.js/Express APIs and MongoDB data layer.',
        responsibilities: ['Own API design', 'Mentor engineers', 'Improve reliability'],
        requirements: ['4+ years Node.js', 'MongoDB', 'System design'],
        status: 'Open',
        postedBy: admin._id,
      },
    ]);
    console.log('Seeded sample jobs');
  }

  process.exit(0);
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
