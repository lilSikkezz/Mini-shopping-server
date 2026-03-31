import express from "express";
import { products } from "../data/products.js";
import {checkProduct} from "../middleware/products.js";
import {checkProductId} from "../middleware/products.js"

const router = express.Router();
router.use(express.json());

router.get("/", (req,res)=> {
  res.json({products});
})

router.get("/:id", checkProductId,(req,res)=> {
  const id = Number(req.params.id);
  const product = products.find(n=> n.id === id);
  res.json({product});
})

router.post("/", checkProduct ,(req,res)=> {
 const {name,price} = req.body;
 const newProduct = {
  id: products.length + 1,
  name: name,
  price: price
 }
 products.push(newProduct);
 res.json({newProduct});
})

export default router;