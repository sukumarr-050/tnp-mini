const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(
"mongodb+srv://Sukumar:Sukumar%402005@cluster0.ttushw5.mongodb.net/merncourse?retryWrites=true&w=majority&appName=Cluster0"
)

.then(()=>console.log("MongoDB Atlas Connected"))
.catch(err=>console.log("Database Connection Error:",err))

app.get("/",(req,res)=>{
res.send("Backend running successfully")
})

app.listen(5000,()=>{
console.log("Server running on port 5000")
})