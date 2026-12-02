const express=require("express")
const router=express.Router()
const {createMusic}=require("../controller/music.controller")
const {createAlbum}=require("../controller/music.controller")
const {getAllMusic}=require("../controller/music.controller")
const {getAllAlbums}=require("../controller/music.controller")
const {getAlbumById}=require("../controller/music.controller")
const {authArtist}=require("../middleware/auth.middleware")
const {authUser}=require("../middleware/auth.middleware")

const multer=require("multer")
const upload=multer({
    storage:multer.memoryStorage()
})
router.post("/create-music",authArtist, upload.single("file"),createMusic) //running the middleware
router.post("/album",authArtist, createAlbum)
router.get("/get-music",authUser,getAllMusic)
router.get("/get-albums",authUser,getAllAlbums) //using the custom middleware 
router.get("/get-albums/:albumId",authUser,getAlbumById)

module.exports=router
