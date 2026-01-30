// Express application setup
const express = require('express');
const monoose = require('mongoose');
const app = express();
app.use(express.json())

// MongoDB connection setup
main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));
async function main() {
    await monoose.connect('mongodb://127.0.0.1:27017/school')
}

// Schemas
const { Schema } = monoose;
const studentsSchema = new Schema({
    name: String,
    age: Number,
    email: String,
    cgpa: Number
});
const Student = monoose.model('Student', studentsSchema);

// const newStudent = new Student({
//     name: 'John Doe',
//     age: 20,
//     email: 'john.doe@example.com',
//     cgpa: 3.5
// })
// newStudent.save();

// Student.insertOne({
//     name: 'Jane Smith',
//     age: 22,
//     email: 'jane.smith@example.com',
//     cgpa: 3.8
// })
//     .then((res) => console.log('Student inserted', res))
//     .catch(err => console.log(err));
// Student.insertMany([
//     {
//         name: 'Alice Johnson',
//         age: 21,
//         email: 'alice@gmail.com',
//         cgpa: 4.9
//     },
//     {
//         name: 'Bob Brown',
//         age: 23,
//         email: 'bob@gmail.com',
//         cgpa: 3.2
//     }
// ])
//     .then((res) => { console.log('Students inserted', res) })
//     .catch(err => console.log(err));

// Student.find({}).then((res) => {
//     console.log(res)
// }).catch((err) => { console.log(err) })
// Student.findById('697c3a17acc5e97169cc9295')
//     .then((res) => console.log(res))
//     .catch((err) => console.log(err))

// Student.updateOne({ name: "Bob Brown" }, {
//     age: 32, cgpa: 4.3
// }, { new: true })
//     .then((res) => console.log("Updated Success", res))
//     .catch((err) => console.log(err))



const delData = async () => {
    await Student.deleteOne({ name: "Jane Smith" })
        .then((res) => console.log(res))
        .catch((err) => console.log(err))
}
delData()


// Start the server
const port = 8080;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})
