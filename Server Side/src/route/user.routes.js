const express = require('express');
const {registerUser, loginUser, loggedOut, refreshAccessToken, changeCurrentUserPassword, createPost,getAllPost , findPosts, deletePost, searchCarByBrand, filterCars, getCurrentUser} = require('../controllers/user.controller.js');
const { upload } = require('../middlewares/multer.middleware.js');
const router =  express.Router();
const {verifyJWT} = require('../middlewares/auth.middleware.js');

router.route("/register").post(
    upload.fields([
        {
            name: 'avatar',
            maxCount:1
        },
        {
            name: 'coverImage',
            maxCount: 1
        }
    ]),
    registerUser)
 
router.route("/login").post(loginUser);
// secured routes...
router.route("/logOut").post(verifyJWT,loggedOut);    
router.route("/refreshToken").post(refreshAccessToken);
router.route("/getCurrentUser").get(verifyJWT,getCurrentUser)
router.route("/changePassword").post(verifyJWT,changeCurrentUserPassword);
router.route("/personalPosts").get(verifyJWT,findPosts);
router.route("/deletePost/:postID").delete(verifyJWT,deletePost);
router.route("/searchByBrand").get(verifyJWT,searchCarByBrand);
router.route("/filterCarACToNeed").get(verifyJWT,filterCars);
router.route("/getAllPost").get(verifyJWT,getAllPost);
router.route("/Post").post(
    upload.fields([
        {
            name: 'photos',
            maxCount:10
        },
    ]),
    verifyJWT,
    createPost)
module.exports = {router};