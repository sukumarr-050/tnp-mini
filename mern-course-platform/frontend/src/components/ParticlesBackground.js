import React from "react"
import Particles from "react-tsparticles"

function ParticlesBackground(){

return(

<Particles
options={{
background:{color:"transparent"},
particles:{
number:{value:60},
size:{value:3},
move:{enable:true,speed:2}
}
}}
/>

)

}

export default ParticlesBackground