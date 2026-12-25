import mongoose from "mongoose"

const convoSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    title:{
        type:String,
        default:"New Chat"
    }
},{timestamps:true})

convoSchema.index({ userId: 1, updatedAt: -1 });

const Convo = mongoose.model("Convo", convoSchema)
export default Convo