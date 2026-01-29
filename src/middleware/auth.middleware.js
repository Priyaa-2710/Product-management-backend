const jwt=require("jsonwebtoken")

function authMiddleWare(req,res,next){
  const token=req.cookies?.token;

  if(!token){
    return res.status(401).json({
        message:"unauthorized"
       })
  }

  try{
    const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);
    req.user=decoded;
    next()
  }
  catch(err){
    return res.status(401).json({
        message:"Secret key doesnot match!"
    })
  }

}

module.exports= authMiddleWare;