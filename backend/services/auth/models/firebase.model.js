import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firebaseUid:{
        type:String,
        unique:true
    },
    name:{
        type:String
    },
    email:{
        type:String
    },
    avatar:{
        type:String
    }
},{timestamps:true})

const GoogleAuth = mongoose.model("GoogleAuth", userSchema)
export default GoogleAuth