import React from "react"

function ProgressTracker({progress}){

return(

<div className="progress-bar">

<div
className="progress-fill"
style={{width:`${progress}%`}}
>
{progress}%

</div>

</div>

)

}

export default ProgressTracker