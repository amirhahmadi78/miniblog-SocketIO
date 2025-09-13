const express=require("express")
const {body}=require("express-validator")
const router=express.Router()
const authController=require("../controller/auth")



router.post("/login",authController.Postlogin)

router.put("/signup",[
    body('email').isEmail(),
    body('password').isLength({min:5}),
    body('name').isLength({min:5}).trim()
],authController.PutSignUp)

module.exports=router