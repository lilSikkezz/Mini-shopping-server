import express from "express";
import { users } from "../data/users.js";
import {checkUsers} from "../middleware/checkUser.js"

const router = express.Router();
router.use(express.json());

router.get("/", (req,res)=> {
    res.json({users:users});
});

router.get("/:id", (req,res)=> {
    const id = Number(req.params.id);
    const user = users.find(n=> n.id === id);
    res.json({user: user});
})

router.post("/",checkUsers, (req,res)=> {
    const name = req.body.name;
    const newUser = {
        id: users.length + 1,
        name: name
    }
    users.push(newUser);
    res.json({newUser});
})

export default router;