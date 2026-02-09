const express = require("express")

const router = express.Router()

const { handleGetAllUsers, handlegetUserByid, updateUserbyID, handleDeletebyID, handleCreateUser } = require('../controllers/user')
// router.get("/", async (req, res) => {
//     const alldbusers = await User.find({})
//       return res.json(alldbusers);

// })

router.get("/", handleGetAllUsers)

router.route("/")
    .get(handleGetAllUsers)
    .post(handleCreateUser)


    
router.route("/:id")

    .get(handlegetUserByid)

    .patch(updateUserbyID)

    .delete(handleDeletebyID)








// router.get("/users", async (req, res) => {
//     const alldbusers = await User.find({})
//     const html = `
//     <ul>
//     ${alldbusers.map((user) => `<li>${user.first_name}- ${user.email}</li>`).join(" ")}
//     </ul>
//     `;
//     res.send(html);
// })

module.exports = router;