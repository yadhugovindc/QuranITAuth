const User=require('../modals/authSchema');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken')

exports.registerUser=async(req,res)=>{
  try {
    const {name,email,dob,password}=req.body;
    if(!name ||!email || !dob || !password){
      return res.status(400).json({message:"missing field"})
    }
    const existing = await User.findOne({ email });
    if(existing){
      return res.status(400).json({message: 'email already registered' });
    }
    const hashedPassword=await bcrypt.hash(password,10);
    const newUser= new User({
      name,
      email,
      dob,
      password:hashedPassword
    })
    await newUser.save();
   return res.status(201).json({message:`${name} is registered successfully`});

  } catch (error) {
     console.log("error registering user", error);
    return res.status(500).json({message:"internal error"});
  }
}

exports.loginUser=async(req,res)=>{
  const {name,password}=req.body;
  if(!name || !password){
    return res.status(400).json({message:"please fill all the fields"});
  }
  try {
    const user=await User.findOne({name});
    if(!user){
      return res.status(400).json({message:"User not found"});
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
      return res.status(400).json({message:"password incorrect"});
    }
    const token=jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET,
      {
        expiresIn: "2d",
      }
    );
    return res.status(200).json({
      success:true,
      message:"successfully logged in",
      user_data:{
        id:user._id,
        name:user.name,
        email:user.email,
        dob:user.dob
      },
      jwt_token:token
    })

  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"internal server error"});
  }
}