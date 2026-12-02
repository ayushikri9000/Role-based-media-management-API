const express=require("express")
const cookieParser=require("cookie-parser")
const connectDB= require("./db/db")
const routes=require("./routes/auth.routes")
const musicRoutes=require("./routes/music.routes")

const app=express()

connectDB()


app.use(express.json())
app.use(cookieParser())

app.use("/auth",routes)
app.use("/music",musicRoutes)

app.listen(3000,()=>{
    console.log("server running on port no 3000")
})