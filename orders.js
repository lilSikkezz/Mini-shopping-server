import express from "express";
import { orders } from "../data/orders.js";
import { users } from "../data/users.js";
import { products } from "../data/products.js";
import {checkOrder} from "../middleware/checkOrder.js"

const router = express.Router();
router.use(express.json());

router.post("/", checkOrder,(req,res)=> {
    const userId = Number(req.body.userId);
    const productId = Number(req.body.productId);
    const newOrder = {
        id: orders.length + 1,
        userId: userId,
        productId: productId
    }
    orders.push(newOrder);
    res.status(200).json({newOrder})
})

router.get("/", (req,res)=> {
    const displayOrders = orders.map(o => ({
  id: o.id,
  user: users.find(u => u.id === o.userId)?.name,
  product: products.find(p => p.id === o.productId)?.name
}));

res.status(200).json(displayOrders);
})

router.delete("/:id", (req,res)=> {
const id = Number(req.params.id);
const user = orders.find(n=> n.id === id);
const index = orders.findIndex(n=> n.id === id);
orders.splice(index,1);
res.status(200).json({message: "Comanda a fost stearsa cu succes", user});
})

export default router;