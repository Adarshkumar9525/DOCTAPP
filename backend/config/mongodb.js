// import mongoose from "mongoose"

// const connectDB =async()=>{
//     mongoose.connection.on('connected',()=> console.log("database connected"))
//  await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`)
// }
// export default connectDB

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB connection FAILED:", error.message);
  }
};

export default connectDB;
