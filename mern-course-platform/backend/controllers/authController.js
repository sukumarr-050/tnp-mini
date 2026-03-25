const User = require("../models/User")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

exports.register = async (req,res)=>{

const {name,email,password,role}=req.body

const hashedPassword = await bcrypt.hash(password,10)

const user = new User({
name,
email,
password:hashedPassword,
role
})

await user.save()

res.json({message:"User created"})

}

exports.login = async(req,res)=>{

const {email,password}=req.body

const user = await User.findOne({email})

if(!user) return res.status(404).json("User not found")

const valid = await bcrypt.compare(password,user.password)

if(!valid) return res.status(401).json("Invalid password")

const token = jwt.sign({id:user._id}, "SECRET")

res.json({token,user})

}