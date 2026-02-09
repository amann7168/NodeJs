const express = require("express")
const app = express();
const port = 8000;
 const { emit } = require("cluster");
const { route } = require("./routes/user");

const {connectMongoDb}=require('./connection')
const userRouter=require('./routes/user')

const{logreqres}=require("./middlewares")

connectMongoDb("mongodb://127.0.0.1:27017/youtube-nodejs")
    .then(() => console.log("mongodb connected"))
    .catch(() => console.log("mongo schema error"))

 
app.use(express.urlencoded({ extended: false }))
app.use(logreqres ("log.txt"))
app.use("/user",userRouter)
app.listen(port, () => console.log("Server started!!"))