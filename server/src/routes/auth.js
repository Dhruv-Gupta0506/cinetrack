const router=require('express').Router();
const User=require('../models/users');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

//Register
router.post('/register',async(req,res)=>{
    try{
        const {userName,email,password}=req.body;
        const existingUser=await User.findOne({
            $or:[{userName},{email}]
        });
        if(existingUser){
            return res.status(400).json({message:"Username or email already exists."});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=new User({
            userName,
            email,
            password:hashedPassword
        });
        await user.save();
        res.status(201).json({message:"User registered successfully."});
    }
    catch(err){
        res.status(400).json({error:err.message});
    }
});

//Login
router.post('/login',async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid email or password."});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password."});
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1h'});
        res.cookie('token',token,{httpOnly:true,secure:false,maxAge:3600000});
        res.json({message:"Login successful."});
    }
    catch(err){
        res.status(400).json({error:err.message});
    }
});

//Logout
router.post('/logout',(req,res)=>{
    res.clearCookie('token',{httpOnly:true,secure:false,maxAge:0});
    res.json({message:"Logout successful."});
});

module.exports=router;