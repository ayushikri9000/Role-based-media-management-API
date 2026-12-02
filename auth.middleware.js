const jwt = require("jsonwebtoken")
require("dotenv").config()

async function authArtist(req,res,next){
    const token = req.cookies.token
    if(!token){
        return res.json({
            message:"no token found"
        })  
    }
     try{
            const decoded= jwt.verify(token,process.env.JWT_SECRET)
            if(decoded.role!=="artist"){
                return res.status(403).json({
                    message:"unauthorised access"
                })
            }

            //creating a new property (key) using middleware(modifying the data)
            //now the request forwarded after using this middleware, the request will have a new property (key) called user whose value is decoded
            req.user=decoded

            next() //calling next() 

        }catch(err){
        res.status(400).json({
            message:"token invalid",
            error:err
        })
    }
}

//authenticating the user for the getAllMusic controller

async function authUser(req,res,next){
    const token= req.cookies.token
    if(!token){
        return res.status(400).json({
            message:"no token found"
        })
    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)

        if(decoded.role!=="user" && decoded.role!=="artist"){  //if the role is neither artist nor user then you can't access music 
            res.status(403).json({
                message:"unauthorised access"
            })
        }

        req.user=decoded //creating a new property in request

        next() //calling next 

    }catch(err){
        res.status(400).json({
            message:"invalid token"
        })
    }
}

module.exports={authArtist,authUser}