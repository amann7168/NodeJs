const express = require("express")
const app = express();
const port = 8000;

const {connectMongoDb}=require('./connection')
const userRouter=require('./routes/user')

const{logreqres}=require("./middlewares")

//MongoDB Connection
connectMongoDb("mongodb://127.0.0.1:27017/youtube-nodejs")
    .then(() => console.log("Mongodb connected"))
    .catch(() => console.log("mongo schema error"))

//MiddleWares:
app.use(express.urlencoded({ extended: false }))
app.use(logreqres ("log.txt"))

//Routes
app.use("/api/users",userRouter)


app.listen(port, () => console.log("Server started at port 8000!!")) 