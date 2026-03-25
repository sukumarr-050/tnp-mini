io.on("connection",(socket)=>{

socket.on("sendNotification",(data)=>{

io.emit("receiveNotification",data)

})

})