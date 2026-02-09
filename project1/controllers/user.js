const User = require("../models/user");

async function handleGetAllUsers(req, res) {
    const alldbusers = await User.find({})
    return res.json(alldbusers)
}

async function handlegetUserByid(req, res) {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ error: "User not found" })
    return res.json(user)
}

async function updateUserbyID(req, res) {
    await User.findByIdAndUpdate(req.params.id, { lastname: "Changed" })
    return res.json({ status: "Success" })

}

async function handleDeletebyID(req, res) {
    await User.findByIdAndDelete(req.params.id)
    return res.json({ status: "Success" })


}


async function handleCreateUser(req, res) {

const body = req.body;
if (!body || !body.first_name || !body.lastname || !body.email || !body.gender || !body.jobtitle) {
   return res.status(400).json({ msg: "All fields are required " })
}
// users.push({...body,id:users.length+1});
// fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
//     return res.json ({status :"success",id:users.length})

//  })

const result = await User.create({
   first_name: body.first_name,
   lastname: body.last_name,
   email: body.email,
   gender: body.gender,
   jobtitle: body.jobtitle
})
console.log(result)
return res.status(201).json({ msg: "Sucess" ,id:result._id})

}

module.exports = {
    handleGetAllUsers,
    handlegetUserByid,
    updateUserbyID,
    handleDeletebyID,
    handleCreateUser
}