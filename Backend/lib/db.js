// import mongoose from pacakage
import mongoose from "mongoose";

//  function to connect  MongoDB database
export const connectDB = async () => {
  try {
    //get the MONGO_URI from environment variables (.env) and connect to database
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected at: ${conn.connection.host} host`); // display connected host (kun connection ayo)
  } catch (error) {
    // display error message if connection fails in console
    console.error(`Error while connecting to MongoDB: ${error.message}`);
    process.exit(1); // exit process with failure status (1 means failure and 0 means success)
  }
};
