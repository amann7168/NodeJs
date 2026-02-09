const User = require("../models/user");

async function handleGetAllUsers(req,res) {
    const alldbusers=await User.find({})
    return res.json(alldbusers )    
}


module.exports={
    handleGetAllUsers
}