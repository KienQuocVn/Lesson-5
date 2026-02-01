const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017';
const dbName = process.env.DB_NAME || 'Course_Management';
const collectionName = process.env.COLLECTION_NAME || 'Courses';

let client;
let db;
let coursesCollection;

async function connectDB() {
  try {
    client = new MongoClient(uri);
    await client.connect();
    
    db = client.db(dbName);
    coursesCollection = db.collection(collectionName);
    
    
    return coursesCollection;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

function getCollection() {
  if (!coursesCollection) {
    throw new Error('Database not initialized. Call connectDB() first.');
  }
  return coursesCollection;
}

async function closeDB() {
  if (client) {
    await client.close();
    console.log('🔌 MongoDB connection closed');
  }
}

module.exports = {
  connectDB,
  getCollection,
  closeDB
};