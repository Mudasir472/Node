// app.get("/users", async (req, res) => {
//     const users = await User.find({});
//     console.log(users);
//     res.status(200).json({ message: "Data printed success", users });
// })
// app.get("/users/:id", async (req, res) => {
//     const { id } = req.params;
//     const currUser = await User.findById(id);
//     if (!currUser) {
//         return res.status(402).json({ message: "user not found" })
//     }
//     console.log(currUser);
//     res.status(200).json({ message: "user printed success", currUser });
// })

// app.post("/users", (req, res) => {
//     const { name, email, age } = req.body;
//     const newUser = new User({
//         name, email, age
//     });
//     newUser.save().then((res) => console.log(res));
//     res.status(200).json({ message: "Data created success", newUser })
// })

app.put("/users/:id", async (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body;
    const user = await User.findById(id);
    if (!user) {
        return res.json({ message: "User not found" })
    }
    const updatedUser = await User.findByIdAndUpdate(id, {
        name, email, age
    })
    res.status(200).json({ message: "data updated success", updatedUser })
})

app.delete("/users/:id", async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
        return res.json({ message: "User not found" })
    }
    const deletedUser = await User.findByIdAndDelete(id);
    res.status(200).json({ message: "data deleted success", deletedUser })
})