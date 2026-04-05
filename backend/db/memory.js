// In-memory database for MVP testing (no external dependencies)
const bcrypt = require('bcryptjs');

const users = new Map();
const requests = new Map();
const reviews = new Map();
const payments = new Map();

let userId = 1;
let requestId = 1;
let reviewId = 1;
let paymentId = 1;

// Pre-load test users
const initializeTestUsers = async () => {
  const testUsers = [
    { name: 'Ali User', email: 'ali@gmail.com', password: 'password123', role: 'user', location: 'Casablanca', earnings: 0 },
    { name: 'Fatima User', email: 'fatima@gmail.com', password: 'password123', role: 'user', location: 'Rabat', earnings: 0 },
    { name: 'Ahmed Plumber', email: 'ahmed.plumber@gmail.com', password: 'password123', role: 'provider', location: 'Fes', earnings: 4500 },
    { name: 'Hassan Electrician', email: 'hassan.elec@gmail.com', password: 'password123', role: 'provider', location: 'Marrakech', earnings: 6200 },
    { name: 'Karim Carpenter', email: 'karim.carpenter@gmail.com', password: 'password123', role: 'provider', location: 'Tangier', earnings: 3800 },
    { name: 'Admin User', email: 'admin@gmail.com', password: 'password123', role: 'admin', location: 'Casablanca', earnings: 0 },
  ];

  for (const user of testUsers) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(user.password, salt);
    users.set(String(userId), {
      id: String(userId),
      name: user.name,
      email: user.email,
      password: hashedPassword,
      role: user.role,
      location: user.location,
      earnings: user.earnings,
      createdAt: new Date(),
    });
    userId++;
  }
  console.log('✅ Test users loaded:', users.size, 'users');
};

initializeTestUsers().catch(err => console.error('Error initializing test users:', err));

module.exports = {
  users,
  requests,
  reviews,
  payments,
  getNextUserId: () => userId++,
  getNextRequestId: () => requestId++,
  getNextReviewId: () => reviewId++,
  getNextPaymentId: () => paymentId++,
};
