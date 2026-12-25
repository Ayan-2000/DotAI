import jwt from "jsonwebtoken"

export const protect = async(req, res, next) =>{
    const token = req.cookies?.token
    if(!token){
        return res.status(400).json({message:"Session not found"})
    }
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch (error) {
        return res.status(500).json({message:"Middleware Protection issue"})
    }
}