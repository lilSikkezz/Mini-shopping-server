import {products} from "../data/products.js"

const checkId = (req,res,next)=> {
    const id = req.params.id;
    const product = products.find(n=> n.id === id);
    if(!product){
       return res.status(404).json({error: "User invalid"});
    } 
    next();
}
export default checkId 