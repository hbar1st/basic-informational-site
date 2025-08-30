const http = require("node:http"); // you need this to create the server

// Create a local server to receive data from
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    
    /**
     * sample code to set header to plain text
      res.setHeader("Content-Type", "text/plain");
      
     * now we will write some text response
      res.write("hello hana!");
     * 
    
     * or we can send back some html like below
      res.setHeader("Content-Type", "text/html");
      res.write("<head><link rel="stylesheet" href="#"></head>")
      res.write("<p>feel free to write something here</p>")

     * ideally our html should be in a separate file that 
     * Node can send back instead
     */

    // res.end ends the response and sends it to the browser/client
  res.end(
    JSON.stringify({
      data: "Hello World!",
    })
  );
});

// this callback is one way to use it
// const port = process.env.PORT || 3000;
// or we can just say server.listen(port);
// or we can use the port from an .env setting
server.listen(3000, 'localhost', () => {
    console.log("server listening on port 3000")
});


http
  .get("http://localhost:3000/", (res) => {
    const { statusCode } = res;
    const contentType = res.headers["content-type"];

    let error;
    // Any 2xx status code signals a successful response but
    // here we're only checking for 200.
    if (statusCode !== 200) {
      error = new Error("Request Failed.\n" + `Status Code: ${statusCode}`);
    } else if (!/^application\/json/.test(contentType)) {
      error = new Error(
        "Invalid content-type.\n" +
          `Expected application/json but received ${contentType}`
      );
    }
    if (error) {
      console.error(error.message);
      // Consume response data to free up memory
      res.resume();
      return;
    }

    res.setEncoding("utf8");
    let rawData = "";
    res.on("data", (chunk) => {
      rawData += chunk;
    });
    res.on("end", () => {
      try {
        const parsedData = JSON.parse(rawData);
        console.log(parsedData);
      } catch (e) {
        console.error(e.message);
      }
    });
  })
  .on("error", (e) => {
    console.error(`Got error: ${e.message}`);
  });