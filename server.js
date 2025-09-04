// import net from "node:net"


// const clients = []
// const server = net.createServer((socket) => {
//   console.log("Connected Successfully")

//   clients.push(socket)
//   console.log(`Total connected clients: ${clients.length}`)

//   socket.write("Welcome to the Coders TCP Chat!\n")
//   socket.write("Type your message and press Enter to Broadcast.\n")

//   socket.on("data", (chunk) => {
//     const message = chunk.toString().trim()

//     clients.forEach((client) => {
//       client.write(`Client Says: ${message}\n`)
//     })

//   })

//   socket.on("end", () => {
//     console.log("check")
//     const index = clients.indexOf(socket) //indexOf() fuction returns -1 if index of the given value is not found 
//     console.log("check")
//     if (index !== -1) {
//       clients.splice(index, 1)
//       console.log("check")
//     }
//     console.log("check")
//     console.log("A client disconnected")
//     console.log(`Total connected clients: ${clients.length}`)
//   })

//   socket.on("error", (err) => console.log("Error:", err))
// })

// server.listen(1137, () => console.log('Server listening on port 1137'))



//Optimized Code for errro Handlng and Not sending message to the sender again.

import net from "node:net";

const clients = [];
let messageCount = 0
const removeClient = (socket) => {
  const index = clients.indexOf(socket);
  if (index !== -1) {
    clients.splice(index, 1);
  }
  console.log("A client disconnected");
  console.log(`Total connected clients: ${clients.length}`);
};

const server = net.createServer((socket) => {
  console.log("Connected Successfully");

  clients.push(socket);
  console.log(`Total connected clients: ${clients.length}`);

  socket.write("Welcome to the Coders TCP Chat!\n");
  socket.write("Type your message and press Enter to Broadcast.\n");

  socket.on("data", (chunk) => {
    const message = chunk.toString().trim();
    messageCount += 1
    console.log("Total cunks up to now:", messageCount)

    clients.forEach((client) => {
      if (client !== socket) { // Optional: don't echo back to sender
        client.write(`Client Says: ${message}\n`);
      }
    });
  });

  socket.on("end", () => {
    removeClient(socket);
  });

  socket.on("error", (err) => {
    if (err.code === "ECONNRESET") {
      console.log("Client disconnected abruptly");
      removeClient(socket);
    } else {
      console.log("Socket error:", err);
    }
  });
});

server.listen(1137, () => console.log("Server listening on port 1137"));
