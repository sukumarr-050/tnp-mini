const mongoose=require("mongoose")

const CourseSchema=new mongoose.Schema({

title:String,
description:String,
instructor:String,
modules:[String],
students:[String]

})

module.exports=mongoose.model("Course",CourseSchema)