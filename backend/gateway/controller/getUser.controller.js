import redis from "../../shared/redis.js"

export const getCurrentUser = async(req, res) =>{
    try {
        const user = await redis.get(`user:${req.user.userId}`);
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        return res.status(200).json(JSON.parse(user))
    } catch (error) {
        return res.status(500).json({message:`Get current user error: ${error}`})
    }
}