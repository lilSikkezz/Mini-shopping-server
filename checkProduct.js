
const checkProducts = (req,res,next)=> {
    const name = req.body.name;
    const price = req.body.price;
    if(
        typeof name !== "string" || name.trim().length === 0 
    || isNaN(Number(price)) || price.trim().length === 0 || Number(price) < 0
){
return res.status(400).json({error: "Formatul datelor introduse sunt invalide,va rugam reintroduceti-le"});
}
next()
}
export default checkProducts;