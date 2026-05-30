import  "dotenv/config"
import app from "./src/app.js"
import connectDB from "./src/common/config/db.js"

const PORT =  process.env.PORT||3000

const start  =  async ()=>{
    await connectDB()
    app.listen(PORT,()=>{
        console.log(`server is running on this ${PORT}`);

    })
}
start().catch((err)=>{
    console.log("failed to connect to server", err);
    process.exit(1)
})