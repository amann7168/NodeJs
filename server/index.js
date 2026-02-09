const http=require("http");
const fs=require("fs")
const url=require("url")
const express =require("express")

const app=express();

app.get("/" ,(req,res)=>{
    return res.send("Hello from home page")
})

app.get("/about" ,(req,res)=>{
    return res.send("Hello from about page")

})


app.listen(5001,()=> console.log("Server Started!!!"))
//  const myserver=http.createServer(app);
// myserver.listen(5001, ()=> console.log("Server Running!"))






//TRADITIONAL WAY:
   
    
    //  const myserver=http.createServer(myhandler)
    // myserver.listen(5001,()=>console.log("server started"));
    


   // function myhandler(req,res){

    // if(res.url=== "/favicon.ico") return res.end();
    //     const log=`${Date.now()}:${req.url}:New Req Rec\n`
    //     const myurl=url.parse(req.url,true );
    //     console.log(myurl)
    //     fs.appendFile('log.txt',log,(err,data)=>{

    //         switch(myurl.pathname){
    //             case "/":
    //                 if(req.method==="GET") res.end("Home Page")
    //                 res.end("Home Page")
    //                 break;
        //         case "/about":
        //             const username= myurl.query.myname;
        //             res.end(`Hello form ${username}`)
        //             break;
        //         case "/search":
        //             const search = myurl.query.search_query
        //             res.end("Here is your result for"+search)
        //             break;
                
        //         case "/signup":
        //             if(req.method=== "GET") res.end("This is a signup page");
        //             else if (req.method==="POST") res.end("Success")
        //             break;

        //             default:
        //                 res.end("404 Not Found")
        //     }
        //     //res.end("Hello from server!!")
        // })

//}