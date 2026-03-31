
const checkUsers = (req,res,next)=> {
    const name = req.body.name;
    const age = req.body.age;
    if(
        typeof name !== "string" || name.trim().length === 0 
    || isNaN(Number(age)) || age.trim().length === 0 || Number(age) < 0
){
        return res.status(400).json({error: "Datele introduse sunt invalide,va rugam reintroduceti-le"});
    }
    next();
}
export default checkUsers;