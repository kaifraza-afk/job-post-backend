const jwt = require("jsonwebtoken")
const JWT_SECRET = "jobboardsecret123"

module.exports = function(req, res, next){
    const token = req.headers.authorization
    if(!token) return res.json({message: "No token"})
    try{
        const decoded = jwt.verify(token, JWT_SECRET)
        req.user = decoded
        next()
    } catch(err){
        res.json({message: "Invalid token"})
    }
}