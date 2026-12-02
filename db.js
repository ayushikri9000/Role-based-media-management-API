const mongoose=require("mongoose")
require("dotenv").config()

async function connectDB(){

    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("mongodb connected")

    }catch(err){
        console.log("failed to connect with mongodb",err)
    }
} 

module.exports=connectDB