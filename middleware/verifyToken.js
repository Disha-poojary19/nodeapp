const jwt = require("jsonwebtoken");//package
// Middleware to verify token
const verifyToken = (req, res, next) => {   //next is same like promise
  const authHeader = req.headers["authorization"];


  if (!authHeader) return res.status(403).json({ message: "Token missing" });


  const token = authHeader.split(" ")[1]; // Format: Bearer <token>


  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid Token" });


    req.user = decoded; // store decoded user info
    next();
  });
};
module.exports = verifyToken;
