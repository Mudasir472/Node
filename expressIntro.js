
// Express application setup
const express = require('express');
const app = express();
app.use(express.json())

app.get('/', (req, res) => {
    res.send(`<h1>Welcome to the Express Application!</h1>`);
});

let users = [
    { id: 1, name: "Rahul", email: "rahul@gmail.com" },
    { id: 2, name: "Ankit", email: "ankit@gmail.com" }
];
// Routing examples
app.get("/fruits", (req, res) => {
    res.send(`<h1>Fruits page</h1>
        ${['Apple', 'Mango', 'Banana'].join(', ')}
        `);
})
app.get("/players", (req, res) => {
    const obj = { name: 'Virat Kohli', team: 'India' };
    res.send(`<h1>Players page</h1>
        ${obj}
        `);
})

// Path parameter example
app.get("/insta/:username", (req, res) => {
    console.log(req.params);
    const { username } = req.params;
    res.send(`<h1>Profile page for ${username}</h1>`);
})


//Post request example

app.post("/login", (req, res) => {
    console.log(req.body);
    const { name, password } = req.body;
    res.send("Welcome " + name);
})

const port = 8080;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})
