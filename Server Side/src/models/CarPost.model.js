const mongoose = require('mongoose');
const mongooseAggregatePipeline = require('mongoose-aggregate-paginate-v2');
const CarPostSchema = new mongoose.Schema({ 
    videoFile: {
        type: String, // cloudinary url
    },
    photos: [
        {
            type: String,
            required: true      
        }
    ],
    title: {
        type: String,
        required: true 
    },
    description: {
        type: String,
        required: true 
    },
    model: {
        type: String,
        required:true
    },
    color: {
        type: String,
        required:true
    },
    make: {
        type: String,
        required:true
    },
    capacity: {
        type: String,
        required:true
    },
    engineType: {
        type: String,
        required:true
    },
    engineCC: {
        type: String,
        required:true
    },
    cplcClear: {
        type: String,
        required:true
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'sold'],
        default: 'active'
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
},{timestamps:true});

CarPostSchema.plugin(mongooseAggregatePipeline);

const CarPost = mongoose.model('CarPost',CarPostSchema);
module.exports = {CarPost}