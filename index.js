const http = require("node:http"); // you need this to create the server
const fs = require('fs'); //alternatively could have done this: const fs = require('node:fs/promises');

// Create a local server to receive data from
const server = http.createServer((req, res) => {
  // what does writeHead do??
  res.writeHead(200, { "Content-Type": "text/html" });
  // res.statusCode = 200;
  //res.setHeader("Content-Type", "text/plain");

  let path = "./";
  switch (req.url) {
    case '/':
      path += 'index.html';
      break;
    case '/about':
      path += 'about.html';
      break;
    case '/contact-me':
      path += 'contact-me.html';
      break;
    default:
      path += "404.html";
      break;
  }
  console.log("request: "+ req.url + "\n"+path);
  //send an html file
  // readFile is asynchronous, so res.end has to be placed inside the callback
  fs.readFile(path, (err, data) => {
    if (err) {
      console.log(err);
      res.end();
    } else {
      res.write(data, (v) => {
        console.log("write is done");
      }); 
      res.end();
    }
  });

  /*
  // Create a readable stream from the file and pipe it to the response
  const readStream = fs.createReadStream("./index.html");
  readStream.pipe(res);

  // Handle potential errors during file reading
  readStream.on("error", (streamErr) => {
    console.error("Error reading file:", streamErr);
    res.end("Server error");
  });
*/
  //res.end();
});

// this callback is one way to use it
// const port = process.env.PORT || 3000;
// or we can just say server.listen(port);
// or we can use the port from an .env setting
server.listen(8080, 'localhost', () => {
  console.log("server listening on port 8080")
});

/**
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

**/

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
/*
res.setHeader('Content-Type', 'application/json');


res.end(
JSON.stringify({
data: "Hello World!",
})
);
*/