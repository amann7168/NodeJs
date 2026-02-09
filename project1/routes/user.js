const express=require("express")

const router=express.Router()

router.get("/", async (req, res) => {
    const alldbusers = await User.find({})
      return res.json(alldbusers);

})


router.route("/:id")

    .get(async (req, res) => {
        const user = await User.findById(req.params.id)

        return res.json(user)
    })
    .patch(async (req, res) => {
        await User.findByIdAndUpdate(req.params.id, { lastname: "Changed" })
        return res.json({ status: "Success" })
    })

    .delete(async (req, res) => {

        await User.findByIdAndDelete(req.params.id)
        return res.json({ status: "Success" })
    })

// router.get("/users", async (req, res) => {
//     const alldbusers = await User.find({})
//     const html = `
//     <ul>
//     ${alldbusers.map((user) => `<li>${user.first_name}- ${user.email}</li>`).join(" ")}
//     </ul>
//     `;
//     res.send(html);
// })



router.post("/", async (req, res) => {

    const body = req.body;
    //console.log("BODY ", body)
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
    return res.status(201).json({ msg: "Sucess" })

})

module.exports=router;