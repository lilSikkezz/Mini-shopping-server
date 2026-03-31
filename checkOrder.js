
const checkOrder = (req,res,next)=> {
    const userId = req.body.userId;
    const productId = req.body.productId;
    if(
        isNaN(Number(userId)) || isNaN(Number(productId)) || userId.length === 0 || productId.length === 0 ){
 return res.status(400).json({error: "Date invalide,va rugam reintroduceti datele!"});
}
next()
}
export default checkOrder;