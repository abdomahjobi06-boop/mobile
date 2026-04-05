const connectDB = async () => {
  console.log('✅ Using in-memory database (MVP testing mode)');
  console.log('💾 All data is stored in RAM - resets on server restart');
  return Promise.resolve();
};

module.exports = connectDB;
