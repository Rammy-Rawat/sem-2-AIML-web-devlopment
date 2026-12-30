const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();

    // Create/select database 'studentDB'
    const db = client.db("studentDB");

    // Create collection 'students'
    await db.createCollection("students");

    console.log("Database 'studentDB' and collection 'students' created successfully!");
  } finally {
    await client.close();
  }
}

run().catch(console.error);
