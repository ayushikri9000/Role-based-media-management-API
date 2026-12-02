const mongoose=require("mongoose")

const artistSchema=new mongoose.Schema({
    url:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true,
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,  //id of the artist {they are user also so use the id from user collection}
        ref:"user",  //collection name used as reference 
        required:true
    }
})

const artistModel= mongoose.model("artist",artistSchema)

module.exports=artistModel