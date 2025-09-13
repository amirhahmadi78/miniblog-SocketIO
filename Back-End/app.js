const express=require("express")
const feedsRouter=require("./router/feeds")
const authRouter=require("./router/auth")
const app=express()
const BodyParser=require("body-parser")
const mongoose=require("mongoose")
const path=require("path")
const { error } = require("console")
const multer=require("./util/multer")
app.use("/images",express.static(path.join(__dirname,"images")) )


app.use((req,res,next)=>{
    res.setHeader('Access-Control-Allow-Origin','http://localhost:3210')
    res.setHeader('Access-Control-Allow-Methods','GET,POST,DELETE,PUT,PATCH')
    res.setHeader('Access-Control-Allow-Headers','Content-Type,Authorization')
    next()
})
app.use(BodyParser.json())

app.use(multer.single("image"))
app.use(authRouter)
app.use("/feeds",feedsRouter)



app.use((error,req,res,next)=>{
    const status=error.statusCode || 500
    const message=error.message
    res.status(status).json({
        message:message
    })

})

mongoose.connect("mongodb://localhost:27017/miniblog",).then(result=>{
const server=app.listen(8080,"localhost",()=>{
    console.log("maked server on 8080");

const io=require("./socket").init(server)
io.on('connection',()=>{
    console.log("a client connect to Socket IO");
    
})
    
})

}).catch(err=>console.log(err))

