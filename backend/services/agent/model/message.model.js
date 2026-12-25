import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
    conversationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Convo",
        required:true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true,
    },
    content: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["user", "assistant", "system"],
        required: true
    }
}, { timestamps: true })

messageSchema.index({ conversationId: 1, createdAt: 1 });

const Message = mongoose.model("Message", messageSchema)
export default Message