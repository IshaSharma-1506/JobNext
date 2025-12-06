//yha database connect krenge

import mongoose from "mongoose";
const connectDB = async() => {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("Mongodb connected successfully")
    }catch(err){
      console.error(err)
    }
}
export default connectDB;