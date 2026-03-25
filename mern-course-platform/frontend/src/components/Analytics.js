import React from "react"
import { Bar } from "react-chartjs-2"
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js"

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
)

function Analytics(){

const data={
labels:["Jan","Feb","Mar"],
datasets:[
{
label:"Enrollments",
data:[30,50,80],
backgroundColor:"rgba(75,192,192,0.6)"
}
]
}

return(

<div style={{width:"600px",margin:"auto"}}>

<h2>Enrollment Analytics</h2>

<Bar data={data}/>

</div>

)

}

export default Analytics