//emitting evants : emmiting events allows us to send data from one side(client/server) to the other. its a fundamental feature pf real-time communication
socket.emit('message', 'welcome to the server')
//emit==> send the data
socket.on('message', (message)=>{
  console.log(message)
})
//on==>catch/receive the data