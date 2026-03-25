const mongoose=require("mongoose")

const BadgeSchema=new mongoose.Schema({

name:String,
criteria:String,
icon:String

})

module.exports=mongoose.model("Badge",BadgeSchema)