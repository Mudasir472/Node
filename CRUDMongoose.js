
// Express application setup
const express = require('express');
const app = express();
app.use(express.json())

const mongoose = require('mongoose');

app.get('/', (req, res) => {
    res.send(`<h1>Welcome to the Express Application!</h1>`);
});

// MongoDB connection
// getting-started.js

main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/AIDB');
}
// Schema and Model definition
const { Schema } = mongoose;

const aidsSchema = new Schema({
    name: String,
    email: String,
    phone: Number,
    address: String
});
const AIDS = mongoose.model('AIDS', aidsSchema);
// CRUD operations

// Create
// AIDS.insertOne({
//     name: "John Doe",
//     email: "john.doe@example.com",
//     phone: 1234567890,
//     address: "123 Main St, City, Country"
// }).then((res)=>{
//     console.log("Document Inserted:", res);
// })
// .catch((err)=>{
//     console.log("Insertion Error:", err);
// });

// AIDS.insertMany([
//     {
//         name: "Alice Smith",
//         email: "alice.smith@example.com",
//         phone: 9876543210,
//         address: "456 Oak Ave, Town, Country"
//     },{
//         name: "Bob Johnson",
//         email: "bob.johnson@example.com",
//         phone: 5551234567,
//         address: "789 Pine St, Village, Country"
//     }
// ])
// .then((res)=>{
//     console.log("Documents Inserted:", res);
// })
// .catch((err)=>{
//     console.log("Insertion Error:", err);
// });


// Read
// AIDS.find({ _id:"69731f9790b07d497cbae7ab"}).then((res)=>{
//     console.log("Documents Found:", res);
// })
// .catch((err)=>{
//     console.log("Find Error:", err);
// });

// AIDS.findById("69731f9790b07d497cbae7ab").then((res)=>{
//     console.log("Document Found:", res);
// })
// .catch((err)=>{
//     console.log("Find Error:", err);
// });


// AIDS.findOneAndUpdate({ name:"Alice Smith"}, {
//     email: "alice.smith@UPDATETwiceexample.com",
//     phone: 9876543210,
//     address: "456 Oak Ave, Town, iNIDA"
// },{ new: true }).then((res)=>{
//     console.log("Document Updated:", res);
// })
// .catch((err)=>{
//     console.log("Update Error:", err);
// });
// AIDS.findByIdAndUpdate("69731f9790b07d497cbae7aa", {
//     email: "alice.smit@gmail.com"
// },{ new: true }).then((res)=>{
//     console.log("Document Updated:", res);
// })
// .catch((err)=>{
//     console.log("Update Error:", err);
// });

// AIDS.findOneAndDelete({ name:"Bob Johnson"}).then((res)=>{
//     console.log("Document Deleted:", res);
// })
// .catch((err)=>{
//     console.log("Delete Error:", err);
// });

AIDS.findByIdAndDelete("69731f9790b07d497cbae7ac").then((res) => {
    console.log("Document Deleted:", res);
})
    .catch((err) => {
        console.log("Delete Error:", err);
    });


// Start the server
const port = 8080;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})
