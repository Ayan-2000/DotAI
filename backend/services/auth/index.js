import express from "express"
import dotenv from "dotenv"
import authRouter from "./routes/auth.route.js"
import connectDb from "./config/db.js"
dotenv.config()

const app = express()
const port = process.env.PORT || 3001

app.use(express.json())

app.use("/",authRouter)

app.get("/", async(req, res)=>{
    return res.status(200).json({message:"This is from auth service"})
})


app.listen(port, ()=>{
    connectDb()
    console.log(`Auth Server is running on ${port}`)
})