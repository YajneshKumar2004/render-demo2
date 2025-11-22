// install package dotenv
const env = require("dotenv")
const express = require("express")
const fs = require("fs");
const app = express()
env.config({path: "../.env"})
// console.log(process);

// const port = process.env.SERVER_PORT || 3000;
const port = 9000;

// adding middleware -- static
// This is a built-in middleware function in Express
// It serves static files and is based on serve-static.
app.use(express.static("../public"))
// how it works - loclhost:8000/about.html

// middleware
app.use((req, res, next) => {
    console.log('Middleware 1...');
    req.name = "Yajnesh";
    next();
});

app.use((req, res, next) => {
    console.log('Middleware 2');
    req.lastName = "Kumar"
    // res.send("Hello from middleware 2...")
    next();
});

app.use((req, res, next) => {
    fs.appendFile(
        "log.txt", 
        `${Date.now()} : ${req.method} : ${req.path}\n`,
        (err, data) => {
            if(err) console.error(err)
            next();
        }
    );
});

app.get('/home', (req, res) => {
    console.log(req.name + " " + req.lastName);
    res.send("Welcome to home page\nMy name is " + req.name + " " + req.lastName);
});

app.listen(port, () => {
    console.log(`Server is running in port ${port}`);
});


