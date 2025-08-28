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
      
      const buffer = data.toString()
      console.log(buffer.trim());
      
    },
    close(socket, error) {
     // this block helps us if we want to do things when the connection is terminated by client,
     // most importantly it does not send the data to client
    },
  },
});
