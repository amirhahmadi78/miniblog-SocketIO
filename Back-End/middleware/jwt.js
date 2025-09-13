const jwt=require("jsonwebtoken")

module.exports=async (req,res,next) => {
    try {
        const token=await req.get("Authorization")

        if (!token){
            const error=new Error
            error.statusCode = 401;

            error.message=("invalid token in header")
            console.log(error);
            throw error
        }
        const encodedtoken= jwt.verify(token,"amirhosein")
        if (!encodedtoken){
            const error=new Error
            error.statusCode = 401;

            error.message=("invalid token")
            console.log(error);
            throw error
        }



        req.userId=encodedtoken.userId
        
        
        next()
    } catch (error) {
         error.statusCode = error.statusCode || 500;
    next(error);
    console.log(error);
    
    }
    
}