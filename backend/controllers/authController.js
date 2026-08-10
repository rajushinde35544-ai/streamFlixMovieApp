const {User} = require('../Model/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// controller for register
const register = async (req,res)=>{
    try{
        let {name,email,password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                message:"First fill all the fields"
            })
        }
        // check if user is already register
        let userExist = await User.findOne({email});
        if(userExist){
            return res.status(400).json({
                message:"User already Registered"
            })
        }
        // securing password
        const hashedPassword = bcrypt.hashSync(password,10);

        // generate jwt token
        const token = jwt.sign({email},process.env.SECRET_KEY,{expiresIn:'365d'})

        // create new user
        await User.create({
            name,
            email,
            password:hashedPassword,
            token,
            role:'user'
        })
        return res.status(200).json({
            message:"User created Successfully"
        }) 
    }catch(error){
        return res.status(500).json({
            message : "Server error",
            error:error.message
        })
    }
}

// controller for login
const login = async(req,res)=>{
    try{
        let {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                message:"All fields are required"
            })
        }

        // check user exist
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"User not found.Please register first"
            })
        }

        // compare password
        const isMatch = bcrypt.compareSync(password,user.password);

        if(!isMatch){
            return res.status(400).json({
                message:"Password Invalid"
            })
        }

        return res.status(200).json({
            message:"user login successfully",
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
            token:user.token
        })


    }catch(error){
        return res.status(500).json({
            message:"Server error",
            error:error.message
        })
    }
}

module.exports = {register,login};