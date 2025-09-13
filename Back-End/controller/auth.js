const UserModel=require("../model/user")
const {validationResult}=require("express-validator")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

exports.Postlogin=async (req,res,next)=>{
    try {

         const errors=validationResult(req)

    
    if(!errors.isEmpty()){
        const error=new Error("your entered data is invalid")
        error.statusCode=422
        throw error
    }
    
         const email=req.body.email
        const password=req.body.password
        
        const OneUser=await UserModel.findOne({email:email})
        const ComparePassword=await bcrypt.compare(password,OneUser.password)
        
        if (ComparePassword!==true) {
            return res.status(400).send({ message: "Invalid input provided." });
        }
        

        if (OneUser){
            console.log("finded user for login");
        }

        const token=jwt.sign({email:OneUser.email,userId:OneUser._id},"amirhosein",{
            expiresIn:"1h"
        })

            res.status(200).json({
        
            token:token,
            userId:OneUser._id.toString()
       
    })

        
        
    } catch (err) {
         if (!err.statusCode){
            err.statusCode=422
        }
          res.status(422)
     next(err)
    }

    }



exports.PutSignUp=async (req,res,next)=>{
    try {
        const name=req.body.name
        const email=req.body.email
        const firstpassword=req.body.password
        const password=await bcrypt.hash(firstpassword,12)


        if (name && email && password){
            const OneUser=new UserModel({
                name:name,
                email:email,
                password:password,
                posts:[]
            })
            const CreatedUser=await OneUser.save()
            res.status(200).json({
                user:CreatedUser
            })
        }
    } catch (error) {
        error.statusCode(422)
        throw error
    }
}