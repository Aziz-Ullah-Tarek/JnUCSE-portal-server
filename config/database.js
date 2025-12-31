const mongoose = require('mongoose');

const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverApi: {
        version: '1',
        strict: true,
        deprecationErrors: true,
      }
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Ping the database to confirm connection
    await mongoose.connection.db.admin().ping();
    console.log("✅ Pinged your deployment. Successfully connected to MongoDB!");
    
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDatabase;
