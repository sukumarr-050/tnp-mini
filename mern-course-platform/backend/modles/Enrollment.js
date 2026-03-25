const mongoose=require("mongoose")

const EnrollmentSchema=new mongoose.Schema({

studentId:String,
courseId:String,
progress:Number,
completed:Boolean

})

module.exports=mongoose.model("Enrollment",EnrollmentSchema)