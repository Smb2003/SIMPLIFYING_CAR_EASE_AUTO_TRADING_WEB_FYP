const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        lowercase: true,
        unique: true,
        index: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true,
    },
    fullname: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    avatar: {
        type: String, //cloudnairy ka url..
        required: true
    },
    coverImage: {
        type: String,
    },
    password: {
        type: String,
        required: [true, "Password is required."]
    },
    refreshToken: {
        type: String
    }
},{timestamps: true})

userSchema.pre("save",async function (next) {
    if(!this.isModified("password")) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt);
    next();
});

userSchema.methods.isPasswordCorrect = async function (password) { 
    return await bcrypt.compare(password,this.password);
}
userSchema.methods.generateAccessToken =  function () {
    const payload = {
        _id: this._id,
        name: this.userName
    };
    const token = jwt.sign(payload,process.env.JWT_ACCESS_TOKEN,{expiresIn: process.env.JWT_TOKEN_EXPIRY});
    return token;
}
userSchema.methods.generateRefreshToken =  function () {
    const payload = {
        _id: this._id,
    };
    const token = jwt.sign(payload,process.env.JWT_REFRESH_TOKEN,{expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRY});
    return token;
}
const User = mongoose.model('User',userSchema);
module.exports = {User}
