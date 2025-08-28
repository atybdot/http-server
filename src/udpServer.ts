/**
 * In Bun there are 2 methods of for UDP communication
 * `connect` method is used to create a UDP client that can send data to a UDP server.
 * `socket` is used to create a UDP server that can receive data from UDP clients.
 * 
 * Below is a simple UDP server that send user input to localhost:8080, 
 * which can be received by a UDP server running on the same machine.
 * using `nc -u -l 8080` to create a UDP server listening on port 8080
 */


const client = await Bun.udpSocket({
    connect: {
        port: 8080,
        hostname: "127.0.0.1",
    },
})
const prompt = "Type data to send over UDP: ";
process.stdout.write(prompt);
for await (const line of console) {
  client.send(line + "\n");
  process.stdout.write(prompt);
}