import { BUFFER_SIZE } from "../constants";
import { parseRequestLineChunk } from "./parseStreamRequest";
import { ChunkReader } from "./utils/chunkReader";

const server = Bun.listen({
  hostname: "localhost",
  port: 8080,
  socket: {
    open(socket) {
      socket.write("conn open\n")
      // console.log(socket.localPort);
      
    },
    async data(socket, data) {
      /*
       * using Ncat to establish connection
       * run : nc -v <address> <port> 
       * to send data
       * just enter your data and press ENTER
       * 
       * below program just take the input data and strip any additional '\n' or spaces and log it to console
       */
      
      // const buffer = data.toString()
      // console.log(new TextDecoder().decode(buffer).trim());
      
      // const bufferStream = new ChunkReader(buffer, 4).createReadableStream();
      const result= await parseRequestLineChunk({data, bufferSize: BUFFER_SIZE});
      console.log(result);
    
    
      // const customParse = parseRequestLineChunk(data)
    },
    close(socket, error) {
     // this block helps us if we want to do things when the connection is terminated by client,
     // most importantly it does not send the data to client
    },
  },
});
