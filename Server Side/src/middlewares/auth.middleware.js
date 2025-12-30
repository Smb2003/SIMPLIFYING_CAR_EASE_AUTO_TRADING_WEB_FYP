const { User } = require("../models/user.model");
const { ApiError } = require("../utils/apiError");
const asyncHandler = require("../utils/asyncHandler");
const JWT = require('jsonwebtoken');

const verifyJWT = asyncHandler(async (req,res,next)=>{
    try {
        const token = req.cookies?.accessToken || req.header('Authorization')?.replace("Bearer ","");
        if(!token){
            throw new ApiError(401,"Unauthorized user");
        }
    
        const decodeToken = JWT.verify(token,process.env.JWT_ACCESS_TOKEN);
    
        const user = await User.findById(decodeToken?._id).select("-password -refreshToken");
    
        if(!user){
            throw new ApiError(401,"Invalid Access token")
        }
    
        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(401,error?.message || "Invalid Access token")
    }
})
module.exports = {verifyJWT};