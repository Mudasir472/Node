const express = require("express");
const app = express();
app.use(express.json())

app.get("/", (req, res) => {
    res.send("I am at Root")
})

// RESTFUL APIs

// GET POST PUT DELETE
// CRUD OPNS

// READ
let users = [
    { id: 1, name: "PU", email: "pu@gmail.com" },
    { id: 2, name: "muntazir", email: "mun@gmail.com" }
]

app.get("/users", (req, res) => {
    res.json({ message: "Getting all the data of users", users })
});
app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id)
    const currUser = users.find((u) => u.id === id)

    if (!currUser) {
        res.json({ message: "User not found" })
    }
    res.json({ message: "User", currUser })
})
// CREATE
app.post("/users", (req, res) => {
    const { name, email } = req.body
    users.push({ id: users.length + 1, name, email })
    res.json({ message: "User created success", users })
})
// UPDATE
app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id)
    const { name, email } = req.body;
    const currUser = users.find((u) => u.id === id)
    if (!currUser) {
        res.json({ message: "User not found" })
    }
    currUser.name = name;
    currUser.email = email
    res.json({ message: "User updated success", users })
});
// DELETE
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id)
    const currUser = users.find((u) => u.id === id)
    users = users.filter((u) => u.id !== id)
    if (!currUser) {
        res.json({ message: "User not found" })
    }
    res.json({ message: "Delete success", users })
})
const port = 8000;
app.listen(port, () => {
    console.log(`Listening at port ${port}`);
});