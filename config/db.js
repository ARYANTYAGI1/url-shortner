const mongoose = require('mongoose');

async function connectDB() {
  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log('Database Connected Successfully');
  } catch (error) {
    console.log('Error in connecting DB', error);
    process.exit(1)
  }
}

module.exports = connectDB;