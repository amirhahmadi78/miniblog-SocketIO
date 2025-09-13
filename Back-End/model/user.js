const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const UserSchema = new Schema(
  {
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    posts:[
        {
            type:Schema.Types.ObjectId,
            ref:"post"
        }
    ]
    
  }
);

module.exports=mongoose.model("user",UserSchema)