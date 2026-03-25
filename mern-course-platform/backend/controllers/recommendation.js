exports.recommendCourses = async (req,res)=>{

const interests=req.body.interests

const courses=await Course.find({
title:{$in:interests}
})

res.json(courses)

}