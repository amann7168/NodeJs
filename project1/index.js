const express=require("express")
const app=express();
const port=8000;
//const users= require("./MOCK_DATA.json")
const fs=require("fs")
const mongoose=require("mongoose");
const { emit } = require("cluster");

mongoose.connect("mongodb://127.0.0.1:27017/youtube-nodejs")
.then(()=>console.log("mongodb connected"))
.catch(()=>console.log("mongo schema error"))

const userSchema=new mongoose.Schema({
    first_name:{
        type:String,
        required:true
    },
    lastname:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    jobtitle:{
        type:String
    },
    gender:{
        type:String

    }

},{timestamps:true})

const User=mongoose.model("user",userSchema)

app.use(express.urlencoded({extended:false}))

// app.use((req,res,next)=>{
//     console.log("hello from middleware 1")
//   // return res.json({mgs:"hello from middleware 1"})

//    next()
// })

// app.use((req,res,next)=>{
//     console.log("hello from middleware 2")
//    return res.end("heyyy!!!" )

//    next()
// })


app.use((req,res,next)=>{
    fs.appendFile("log.txt",`\n${Date.now()}:${req.ip} ${req.method}:${req.path}\n`,
    (err,data)=>{
        next();
    }
)
 })

app.get("/api/users" , async (req,res)=>{
    const alldbusers=await User.find({})
    //console.log(req.headers)
    res.setHeader("myname","amann")
    return res.json(alldbusers);

})

app.route("/api/users/:id")
 
.get( (req,res)=>{
    const id =Number(req.params.id);
    const user=users.find((user)=>user.id===id)

    return res.json(user)
})
.patch ((req,res)=>{
    //todo
    return res.json({status:"PENDING"})
})

.delete((req,res)=>{
    //todo
    return res.json({status:"PENDING"})
})

app.get("/users" ,async (req,res)=>{
    const alldbusers=await User.find({})
    const html=`
    <ul>
    ${alldbusers.map((user)=>`<li>${user.first_name}- ${user.email}</li>`).join(" ")}
    </ul>
    `;
    res.send(html); 
})



app.post("/api/users", async(req,res)=>{

    const body=req.body;
    //console.log("BODY ", body)
    if(!body || !body.first_name || !body.lastname ||!body.email||!body.gender||!body.jobtitle ){
        return res.status(400).json({msg:"All fields are required "})
    }
    // users.push({...body,id:users.length+1});
    // fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
    //     return res.json ({status :"success",id:users.length})

    //  })

    const result= await User.create({
        first_name:body.first_name,
        lastname:body.last_name,
        email:body.email,
        gender:body.gender,
        jobtitle:body.jobtitle
    })
    console.log(result)
    return res.status(201).json({msg:"Sucess"})

})

app.listen(port,()=>console.log("Server started!!"))