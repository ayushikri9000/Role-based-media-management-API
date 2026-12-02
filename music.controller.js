const artistModel=require("../models/music.model")
const jwt= require("jsonwebtoken")
const albumModel=require("../models/album.model")
require("dotenv").config()
const {uploadFile}=require("../src/storage.services")


async function createMusic(req,res){
    const {title}=req.body
    const file =req.file

    const result=await uploadFile(file.buffer.toString("base64"))

    const music = await artistModel.create({
        url:result.url,
        title,
        artist:req.user.id //using the new property created by the middleware
    })
    
    res.status(201).json({
        message:"music created by artist",
        music:music
        
    })
 
}

//creating album function

async function createAlbum(req,res){
    const token=req.cookies.token
    
        const {title,musicIds}=req.body
        const album= await albumModel.create({ //has to be same as the albumSchema {the keys}
            title,
            artist:req.user.id, //artist is the key name for the object not a variable 
            musics:musicIds
        })
        res.status(201).json({
            album:album,
        
            message:`album is created successfully`
        })
    
}

//function to fetch all music used by the user

async function getAllMusic(req,res){
    const musics=await artistModel.find().populate("artist","username email") //populate used to get all the details of the artist and not just their id as defined in the schema
    res.status(200).json({
        message:"music fetched successfully",
        music:musics
    })
}

//function to get all albums

async function getAllAlbums(req,res){
    const albums= await albumModel.find().select("title artist").populate("artist","username email")
    res.status(200).json({
        message:"albums fetched successfully",
        albums:albums
    })
}

//getting albumns by ids 
async function getAlbumById(req,res){
    const albumId=req.params.albumId
    const album= await albumModel.findById(albumId).populate("artist","username email")
    res.status(200).json({
        message:"album music fetched successfully",
        album:album
    })
}

module.exports= {createMusic,createAlbum,getAllMusic,getAllAlbums,getAlbumById}