
//packages
import express from "express"
import http from "http"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"
import { Server } from "socket.io"

//instance
const app = express();
const server = http.createServer(app);
const io = new Server(server);

//Serving HTML file
const _dirname = dirname(fileURLToPath(import.meta.url));
console.log(_dirname);
app.get('/', (req, res)=>res.sendFile(join(_dirname, 'index.html')))

//define a connection event handler
io.on('connection', (client) => {
  console.log("user connected to the server✅")
  // console.log(socket)

  //emit a message event to the client
  client.emit('message', 'i am from magura. and you?')
  client.on('new-message', (message) => {
    console.log(message)
  })
  client.on('disconnect', () => {
    console.log('user disconnect from server')
  })
})
//start the server
const PORT = 3000
server.listen(PORT, ()=>console.log(`server running on port: ${PORT}`))