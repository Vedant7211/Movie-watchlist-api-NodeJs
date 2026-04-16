import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import genrateToken from "../utils/generateToken.js";


const register = async (req, res) => {  
  const {name , password , email} = req.body;

  const userExists = await prisma.user.findUnique({
    where: {email : email}
});

if(userExists){
    return res.status(400).json({message : "user already exists"})
}

const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password , salt);

//create User 

const user = await prisma.user.create({
    data: {
        name,
        email,
        password: hashedPassword
    }
})

    const token = genrateToken(user.id ,res);


res.status(200).json({
    status : "success",
    data : {
        user :{
            id: user.id,
            name: name,
            email: email
        },
        token
    }
})

}

const login = async (req , res) => {
    const {email , password} = req.body;

    const user  = await prisma.user.findUnique({
        where: {email : email}
    })

    if(!user){
        return res.status(401).json({error : "invalid email or password"})
    }

    const isPasswordvalid = await bcrypt.compare(password , user.password);

    if(!isPasswordvalid){
       return res.status(401).json({ error: "invalid email or password" });
    }

    const token = genrateToken(user.id ,res);

    res.status(200).json({
        status : "success",
        data : {
            user : {
                id: user.id,
                name: user.name,
                email: user.email
            },
            token
        }
    })

        
}

const logout = (req , res) => {
    res.cookie("jwt" ,"" , {
        expires: new Date(0)
    })
    res.status(200).json({
        status: "success",
        message : "logout successfully"
    })
}



export { register , login ,logout };
