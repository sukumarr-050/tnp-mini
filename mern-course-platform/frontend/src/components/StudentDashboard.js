import CourseCard from "./CourseCard"

function StudentDashboard(){

const courses=[
"Web Development",
"React Programming",
"Cyber Security"
]

return(

<div className="course-container">

{courses.map((c,i)=>(
<CourseCard key={i} title={c}/>
))}

</div>

)

}

export default StudentDashboard