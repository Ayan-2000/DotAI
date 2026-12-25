import mongoose from "mongoose"

const connectDb = async() =>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`Agent DB is connected`)
    } catch (error) {
        console.log(`Agent DB connection issue ${error}`)
    }
}

export default connectDb