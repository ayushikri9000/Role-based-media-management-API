const mongoose=require("mongoose")

const albumSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    musics:[{  //musics is array as it will contain more than one item as album contains multiple songs/music
        type:mongoose.Schema.Types.ObjectId,  //_id of music created in the artist collection
        ref:"music"
    }],
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
})

const albumModel= mongoose.model("album",albumSchema)

module.exports=albumModel