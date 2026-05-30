import mongoose  from "mongoose";

const connectDB =  async ()=>{
    const conn =  await mongoose.connect(process.env.MONGOBD_URL)

    console.log(`mongoDB connected:${conn.connection.host}`);
}

export default connectDB