const mongoose=require('mongoose');
const movieSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    tmdbId:{
        type:Number,
        required:true
    },
    title:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true
    },
    posterPath:{
        type:String,
        required:true
    },
    releaseDate:{
        type:String,
        required:true
    },
    isWatched:{
        type:Boolean,
        default:false
    }
},{timestamps:true}
);

movieSchema.index({userId:1,tmdbId:1},{unique:true});
const Movie=mongoose.model('Movie',movieSchema);    
module.exports=Movie;