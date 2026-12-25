import express from "express"
import dotenv from "dotenv"
import aiRoute from "./routes/chatAgent.route.js"
import connectDb from "./config/db.js"
dotenv.config()

const app = express()
const port = process.env.PORT

app.use(express.json())

app.use("/", aiRoute)

app.get("/", (req, res)=>{
    return res.status(200).json({message:"This is from Agent server"})
})

app.listen(port, ()=>{
    connectDb()
    console.log(`Server is running on ${port}`)
})