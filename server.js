const express = require("express");
const app = express();
const port = process.env.PORT || 3000;


    console.log("server is running on port: https//localhost:" + port);
    console.log("I'm in server.js");
    console.log("I'm on earth");

    app.listen(port,function(){
        console.log("server is running on port: https://localhost:"+port)});
