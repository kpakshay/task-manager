import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config()


const connect= async () => {
  try {
    // mongodb://localhost:27017/
    await mongoose.connect(`${process.env.DATABASE_URL}`);
    // await mongoose.connect(`${process.env.DATABASE_URL}`);
    // await client.connect();
    console.log("Connected successfully");

    // return client;
  } catch (e) {
    console.error("Connection failed:", e);
  }
}
// connect()
export default connect;