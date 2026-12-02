const userModel=require("../models/user.model")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs")
async function registerUser(req,res){
    const {username,email,password,role}=req.body

    // const isUserAlreadyExists=userModel.findOne([{email:email},{username:username}]) incorrect 

    const isUserAlreadyExists= await userModel.findOne({$or:[{email:email},{username:username}]})

    if(isUserAlreadyExists){
       return res.status(409).json({
            message:"user already exists"
        })
    }

    if(!email||!username||!password){
      return  res.status(400).json({
            message:"please fill all the credentials"
        })
    }
    const hash=await bcrypt.hash(password,10)
    const user=await userModel.create({  //not obj destructure ; we are creating a doc where val var names are same as key names 
        username,
        email,
        password:hash,
        role
    })

    const token=jwt.sign({
        id:user._id,  //unique data to create token 
        role:user.role // authorization of the user
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"user registered successfully"
    })
}

async function loginUser(req,res){
    const {username,email,password} =req.body
    const user= await userModel.findOne({$or:[{username:username},{email:email}]})

    if(!user){
        return res.status(400).json({
            message:"invalid user credential"
        })
    }
    const isPasswordValid=await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message:"invalid user credential"
        })
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET)
    
    res.cookie("token",token)

    res.status(200).json({
        message:" user logged in successfully "
    })
}

//logout 

async function logoutUser(req,res){
    res.clearCookie("token")
    res.status(200).json({
        message:"user logged out successfully"
    })
}
module.exports={registerUser,loginUser,logoutUser}