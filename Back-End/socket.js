let io;

module.exports={
    init:(httpserver)=>{
        io=require("socket.io")(httpserver,{
            cors:{
                origin:'http://localhost:3000',
                method:["GET","POST"]
            }
        })
        return io
    },
    getio:()=>{
        if (!io){
            throw new Error("IO there arenot")
        }
        return io
    }
}


