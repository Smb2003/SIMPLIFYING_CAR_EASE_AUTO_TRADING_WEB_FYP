const asyncHandler = require("../utils/asyncHandler.js");
const {apiError} = require('../utils/apiError.js') ;
const { User } = require("../models/user.model.js");
const {uploadToCloudinary} = require('../utils/cloudinary.js');
const {ApiResponse} = require('../utils/apiResponse.js');
const JWT = require('jsonwebtoken');
const { default: mongoose } = require("mongoose");
const { CarPost } = require("../models/CarPost.model.js");
const nodemailer = require("nodemailer");
const { json } = require("express");

const generateAccessAndRefreshToken = async (userID) => {
    try {
        const user = await User.findById(userID);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();    
        
        user.refreshToken = refreshToken;
        await user.save({validateBeforeSave: false} );
        return {
            accessToken,
            refreshToken
        }
    } catch (error) {
        throw new apiError(500,"Something went wrong while generating access and refresh token.");
    }
}

const generateOTP = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
};

const registerUser = asyncHandler(async (req,res)=>{
    
    const {email,username,fullname,password} = req.body; 
    console.log(email);
    
    if([fullname,email,username,password].some((field)=>{
        field?.trim() === ""
    })) {
        throw new apiError(404,"All fields are required");
    };
    // Step # 03: Check if user already exists or not... 
    const exsistingUser = await User.findOne({
        $or: [{username},{email}]
    });
    
    if(exsistingUser){
        throw new apiError(409,"User already exists");
    }
    // Step # 04: Check if images path find (Check avatar must bcz of required)... 
    const check = req.files;
    console.log("Check",check);
    const avatarLocalPath = req.files?.avatar[0]?.path;
    // const coverImageLocalPath = req.files?.coverImage[0]?.path;
    
    let coverImageLocalPath;
    if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0){
        coverImageLocalPath = req.files.coverImage[0].path;
    }
    if(!avatarLocalPath){
        throw new apiError(400,"Avatar is required");
    }
    
    // Step # 05: Upload the Images file in cloudinary... 
    
    const avatar = await uploadToCloudinary(avatarLocalPath);
    console.log("avatar image",avatar);

    const coverImage = await uploadToCloudinary(coverImageLocalPath);
    console.log("coverImage image",coverImage);

    // Step # 06: Again check the avatar file if its not empty... 

    if(!avatar){
        throw new apiError(400,"Avatar image is required");
    }

    // Step # 07: Create a new user... 

    const user = await User.create({
        fullname,
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        password,
        email,
        username
    })

    // Step # 08: Check if user created or not for authentication and Remove password and refreshToken field from the data ... 

    const createdUser= await User.findById(user._id).select("-password -refreshToken"); 

    if(!createdUser){
        throw new apiError(500,"Failed to create user")
    }

    res.status(201).json(
        new ApiResponse(200,createdUser,"User registered successfully")
    )
})

const loginUser = asyncHandler(async(req,res)=>{
    
    const {username,email, password} = req.body;
    if(!(username || email)){
        throw new apiError(400,"username and email are required.");
    }

    if([email,password].some((field)=>(
        field.trim() === ""
    ))){
        throw new apiError(400,"All fields are required.")
    }

    const user = await User.findOne({ $or: [{email},{username}]});

    if(!user){
        throw new apiError(404,"User does not exist.");
    }

    const checkPassword = await user.isPasswordCorrect(password);
    if(!checkPassword){
        throw new apiError(400,"Invalid user credentials.");
    }

    const {accessToken:ACToken,refreshToken:RFToken} = await generateAccessAndRefreshToken(user._id);

    const loggedUser = await User.findById(user._id).select("-password -refreshToken");


    const options = {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }

    return res
    .status(200)
    .cookie("accessToken",ACToken,options)
    .cookie('refreshToken',RFToken,options)
    .json(
        new ApiResponse(
            200,
            {
                user: loggedUser,
                ACToken,
                RFToken
            },
            "User Logged In successfully!"
        )
    )
    
})

const loggedOut = asyncHandler(async (req, res) =>{

    // Delete the refreshToken from the DataBase.
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshToken: undefined
        },
        },
        {
            new: true
        }   
    );

    // Also delete the accessToken and the refreshToken..
    const options = {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }

    res
    .status(200)
    .clearCookie("accessToken",options)
    .clearCookie("refreshToken",options) 
    .json(new ApiResponse(200,{},"User logged Out."));
})

const refreshAccessToken = asyncHandler(async (req,res)=>{
    
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;

    if(!incomingRefreshToken){
        throw new apiError(401,"Unauthorized User.");
    }

   try {
     
     const decodeRefreshToken = JWT.verify(incomingRefreshToken,process.env.JWT_REFRESH_TOKEN);
     const user = await User.findById(decodeRefreshToken?._id);
     if(!user){
         throw new apiError(401,"Invalid Refresh Token.");
     }
 
     if((incomingRefreshToken !== user?.refreshToken)){
         throw new apiError(401,"Invalid Refresh Token.")
     }
    const options = {
        hhtpOnly: true,
        secure: false,
        sameSite: 'lax'
     }
     const {accessToken,refreshToken} = generateAccessAndRefreshToken(user._id);
     
     res
     .status(200)
     .cookie("accessToken",accessToken,options)
     .cookie("refreshToken",refreshToken,options)
     .json(new ApiResponse(200,{
         refreshToken,
         accessToken
     },"Access Token refreshed."))
   } catch (error) {
       throw new apiError(401,error?.message || "Invalid Refresh and Access token.")
   }
})

// For changing password
const changeCurrentUserPassword =  asyncHandler(async (req,res) => {
    const {oldPassword,newPassword} = req.body;

    if([oldPassword,newPassword].some((field)=>{
        field?.trim() === "" 
    })){
        throw new apiError(400,"All fields are required.")
    }

    const user = await User.findById(req.user?._id);
    if(!user){
        throw new apiError(404,"User not found");
    }

    const cmpPassword = await user.isPasswordCorrect(oldPassword);
    if(!cmpPassword){
        throw new apiError(401,"Invalid old Password!");
    }

    const updatedUser = User.findByIdAndUpdate(user?._id,{
        $set:{
            password:newPassword
        }
    },
    {
        new: true
    }
    ).select("-password -refreshToken");

    return res
    .status(200)
    .json(new ApiResponse(
        200,
        updatedUser,
        "Password changed successfully."
    ))
})
//Fetching current loggedIn user...
const getCurrentUser = asyncHandler(async (req,res)=>{
    return res
    .status(200)
    .json(new ApiResponse(
        200,
        req.user,
        "Current user fetched successfully."
    ))
})
// Update account details...
const updateAccountDetails = asyncHandler(async (req,res)=>{
    const  {fullName,email} = req.body;

    if(!fullName || !email){
        throw new apiError(401,"All fields are required.");
    }
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set:{
                fullName,
                email
            }
        },
        {
            new: true
        }
    ).select("-password");
     
    return res
    .status(200)
    .json(new ApiResponse(
        200,
        user,
        "Account details updated successfully."
    ));
    
})
const changeAvatar = asyncHandler(async(req,res)=>{
    const localAvatarPath = req.file?.path;
    
    if(!localAvatarPath){
        throw new apiError(401,"Avatar not found.");
    }

    const avatar = await uploadToCloudinary(localAvatarPath);

    if(!avatar.url){
        throw new apiError(400,"Error occured while uploading avatar on cloudinary.")
    }

    const user = await User.findByIdAndUpdate(req.user?._id,
        {
            $set: {
                avatar: avatar.url
            }
        },
        {
            new:true
        }
    );

    return res
    .status(200)
    .json(new ApiResponse(
        200,
        {},
        "Avatar updated successfully."
    ))
})
const changeCoverImage = asyncHandler(async(req,res)=>{
    const localCoverImagePath = req.file?.path;
    
    if(!localCoverImagePath){
        throw new apiError(401,"Cover Image file not found.");
    }

    const coverImage = await uploadToCloudinary(localCoverImagePath);

    if(!coverImage.url){
        throw new apiError(400,"Error occured while uploading cover image on cloudinary.")
    }

    const user = await User.findByIdAndUpdate(req.user?._id,
        {
            $set: {
                coverImage: coverImage.url
            }
        },
        {
            new:true
        }
    ).select("-password -refreshToken");

    return res
    .status(200)
    .json(new ApiResponse(
        200,
        user,
        "CoverImage updated successfully."
    ))
})  
const forgotPassword = asyncHandler(async(req,res)=>{
    const {email} = req.body;

    if(!email){
        throw new apiError(400,"Email is required");
    }

    const user = await User.findOne({email});
    if(!user){
        throw new apiError(401,"User not found.");
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000;
    await user.save({validateBeforeSave:false});

    const transporter =  nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false,
        auth: {
            user: req?.user?.email,
            pass: process.env.SMTP_PASSWORD
        }

    })
    try {
        const info = await transporter.sendMail({
            from: `Auto Car Dealing App <${req?.user?.email}>`,
            to: req?.user?.email,
            subject: "Password Reset OTP",
            text: `Your OTP for password reset is ${req?.user?.otp}. It is valid for 5 minutes only.`,
        })
        res
        .status(200)
        .json(new ApiResponse(200,otp,"OTP has been sent to your email address."))
        
    } catch (error) {
        throw new apiError(500,error?.message || "Error occured while sending email. Please try again later.");
    }
})
const findPosts = asyncHandler(async (req,res) =>{  
    const pagination = req.query.pagination == "true";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sellerPost = await User.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(req.user?._id) 
            }
        },
        {
            $lookup:{
                from: "carposts",
                localField:"_id",
                foreignField:"owner",
                as: "carDetails"
            }
        },{
            $project: {
                password: 0,
                refreshToken: 0,
                __v: 0,
                "carDetails.__v": 0,
                "carDetails.owner": 0,
                "carDetails.createdAt": 0,
                "carDetails.updatedAt": 0
            },
        }
    ]);
    if(!sellerPost){
        throw new apiError(404,"No post found.");
    };
    console.log(sellerPost);
    res
    .status(200)
    .json(new ApiResponse(
        200,
        {
            sellerPost,
            ...(pagination && {
                count: sellerPost[0]?.carDetails?.length || 0,
                page: page,
                limit: limit
            })

        },
        "Posts has been fetched successfully."
    ))
})

const createPost = async (req,res) => {
    const {title,description,model,engineType,engineCC,cplcClear,color,capacity,make} = req.body;
   
    
    if([title,description,model,engineType,engineCC,cplcClear,color,capacity,make].some((field)=> !field || field.trim() === "")){
        throw new apiError(400,"All fields are required.")
    }

    const photoLocalPaths = req.files?.photos?.map((file) => file.path);

    if(!photoLocalPaths || photoLocalPaths.length === 0){
        throw new apiError(400,"Car Photo is required");
    }


    const uploadedPhotos = await Promise.all(
        photoLocalPaths.map((path) => uploadToCloudinary(path))
    );
    // console.log(uploadedPhotos);
    const photoUrls = uploadedPhotos
        .filter((photo) => photo !== null)
        .map((photo) => photo.secure_url);

    if(photoUrls.length === 0){
        throw new apiError(400,"Photos are required");
    }

    const post = await CarPost.create({
        title,
        description,
        model,
        engineType,
        engineCC,
        cplcClear,
        color,
        capacity,
        make,
        photos: photoUrls,   
        owner: req.user?._id
    });

    if(!post){
        throw new apiError(500,"Failed to Post");
    }

    res.status(201).json(
        new ApiResponse(200,post,"Posted successfully")
    );
};
const deletePost = asyncHandler(async (req,res) =>{
    const {postID} = req.params;
    console.log(postID)
    if(!mongoose.Types.ObjectId.isValid(postID)){
        throw new apiError(400,"Invalid postID.");
    }

    const post = await CarPost.findById(postID);
    if(!post){
        throw new apiError(404,"Post not found.");
    }

    if(post.owner.toString() !== req.user?._id.toString()){
        throw new apiError(403,"You are not allowed to delete this post.");
    }

    await CarPost.findByIdAndDelete(postID);

    return res
    .status(200)
    .json(new ApiResponse(200,{},"Post deleted successfully."));
});

const searchCarByBrand = asyncHandler(async (req,res)=>{
    const {brand} = req.query;
    console.log(brand);
    if(!brand || brand.trim() === ""){
        throw new apiError(400,"Brand is required.")
    };

    const cars = await CarPost.find({make: {$regex: brand, $options: 'i'}});

    if(!cars || cars.length === 0){
        throw new apiError(404,"No car found.");
    }
    res
    .status(200)
    .json(new ApiResponse(200,[cars,{count:cars.length,}],"Cars fetched successfully."));
});

const filterCars = asyncHandler(async (req,res)=>{
    const query = req.query;
    
    const filterCarByquery = await CarPost.find(query);

    if(!filterCarByquery || filterCarByquery.length === 0){
        throw new apiError(404,"No car found.");
    }

    res
    .status(200)
    .json(new ApiResponse(200,[filterCarByquery,{count: filterCarByquery.length}],"Cars fetched successfully."));

});

const getAllPost = asyncHandler(async(req,res)=>{
    if(req.user){
        const allPost = await CarPost.find();
        if(!allPost || allPost.length==0){
            throw new apiError(404,"No Post found!");
        }

        
        res
        .status(200)
        .json(new ApiResponse(
            200,
            allPost,
            "All Post fetched successfully"
        ))
    }
});
module.exports = {registerUser,
    loginUser,
    loggedOut, 
    refreshAccessToken,
    changeCurrentUserPassword,
    getCurrentUser,
    updateAccountDetails,
    changeAvatar,
    changeCoverImage,
    forgotPassword,
    findPosts,
    createPost,
    deletePost,
    searchCarByBrand,
    filterCars,
    getAllPost
};