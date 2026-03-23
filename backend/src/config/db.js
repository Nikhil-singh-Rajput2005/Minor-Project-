const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log(`\n📝 Make sure MongoDB is running:`);
    console.log(`   • Windows: mongod --version`);
    console.log(`   • Or use MongoDB Atlas: ${process.env.MONGODB_URI}`);
    process.exit(1);
  }
};

module.exports = connectDB;