import "dotenv/config";
import mongoose from "mongoose";

async function test() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ Connected Successfully");

    process.exit(0);
  } catch (err) {
    console.log(err);

    process.exit(1);
  }
}

test();