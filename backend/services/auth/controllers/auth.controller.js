import mongoose from "mongoose"
import User from "../models/user.model.js"
import bcrypt from "bcrypt"
import genToken from "../utils/genToken.js"
import {getAuth} from "firebase-admin/auth"
import { app } from "../config/firebase.js"
import GoogleAuth from "../models/firebase.model.js"
import redis from "../../../shared/redis.js"



export const signup = async(req, res) =>{
    try {
        const {fullname, email, password} = req.body
        let user = await User.findOne({email})
        if(user){
            return res.status(400).json({message:"Account already exist"})
        }

        const hashedPass = await bcrypt.hash(password, 10)

        user = await User.create({
            fullname,
            email,
            password:hashedPass
        })
        
        const token = await genToken(user._id)

        await redis.set(`user:${user._id}`, JSON.stringify(user), 'EX', 7 * 24 * 60 * 60) 

        res.cookie("token", token,{
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000,
            httpOnly:true
        })
        
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message:`Signup issue:${error}`})
    }
}

export const signin = async(req, res) =>{
    try {
        const {email, password} = req.body
        let user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Account not exist"})
        }

        const checkPass = await bcrypt.compare(password, user.password)

        if(!checkPass){
            return res.status(400).json({mesage:"Incorrect Password"})
        }
        
        const token = await genToken(user._id)

        await redis.set(`user:${user._id}`, JSON.stringify(user), 'EX', 7 * 24 * 60 * 60) // Store user data in Redis with a 7-day expiration

        res.cookie("token", token,{
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000,
            httpOnly:true
        })
        
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message:`Signin issue:${error}`})
    }
}

export const signout = async(req, res) =>{
    try {
        res.clearCookie("token")

        await redis.del(`user:${req.user._id}`) 
        
        return res.status(200).json({message:"Sign out Successfully"})
    } catch (error) {
        return res.status(500).json({message:`Sign out issue: ${error}`})
    }
}


export const googleAuth = async(req, res) => {
    try {
        const {token} = req.body
        const decoded = await getAuth(app).verifyIdToken(token)
        let user = await GoogleAuth.findOne({firebaseUid:decoded.uid})
        if(!user){
            user = await GoogleAuth.create({
                firebaseUid:decoded.uid,
                name:decoded.name,
                email:decoded.email,
                avatar:decoded.picture
            })
        }
        
        const appToken = await genToken(user._id)

        await redis.set(`user:${user._id}`, JSON.stringify(user), 'EX', 7 * 24 * 60 * 60) 

        res.cookie("token", appToken, {
            httpOnly: true,
            secure: false,
            sameSite:"strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message:`Google Auth issue: ${error} `})
    }
}