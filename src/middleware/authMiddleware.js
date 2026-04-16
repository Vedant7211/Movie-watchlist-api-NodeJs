import jwt from "jsonwebtoken";
import {prisma} from "../config/db.js"

export const authMiddleware = async(req , res , next) =>{
    console.log("auth middleware");
    let token 

    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        token = req.headers.authorization.split(" ")[1];
    }else if (req.cookies?.jwt){
        token = req.cookies.jwt;
    }

    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }
    try{
        const decodedToken = jwt.verify(token , process.env.JWT_SECRET);
        const user  =await prisma.user.findUnique({
            where: {id : decodedToken.id}
        })

        if(!user){
            return res.status(401).json({message: "Unauthorized"});
        }

        req.user = user;
        next();
    }catch(error){
        console.log(error);
        return res.status(401).json({message: "Unauthorized"});
    }

}