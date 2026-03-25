import React from "react"
import { motion } from "framer-motion"

function CourseCard({title}){

return(

<motion.div
whileHover={{scale:1.1}}
whileTap={{scale:0.95}}
className="course-card"
>

<h3>{title}</h3>
<p>Click to enroll</p>

<button>Enroll</button>

</motion.div>

)

}

export default CourseCard