
const express = require("express");
const app = express();
app.use(express.json())

app.get("/", (req, res) => {
    res.send("I am at Root")
})

let courses = [
    { id: 1, name: "MERN", duration: "3 months" },
    { id: 2, name: "Cyber Security", duration: "2 months" }
]
let students = [
    { id: 1, name: "Amit", courseId: 1 },
    { id: 2, name: "Muddu", courseId: 2 },
    { id: 3, name: "Hina", courseId: 1 }
]
// Tasks
// Get All Courses
app.get("/courses", (req, res) => {
    res.status(200).json(courses);
});

// Get Single Course
app.get("/courses/:id", (req, res) => {
    const courseId = Number(req.params.id);
    const course = courses.find(c => c.id === courseId);
    if (!course) {
        return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json(course);
});
// Add new course
app.post("/courses", (req, res) => {
    const { name, duration } = req.body;
    if (!name || !duration) {
        return res.status(400).json({ message: "Name and duration are required" });
    }
    const newCourse = {
        id: courses.length + 1,
        name,
        duration
    };
    courses.push(newCourse);
    res.status(201).json(newCourse);
});
// Students APIs
// Get All Students
// Get Student By ID
// Add student
app.post("/students", (req, res) => {
    const { name, courseId } = req.body;
    if (!name || !courseId) {
        return res.status(400).json({ message: "Name and courseId are required" });
    }
    const courseExists = courses.some(c => c.id === courseId);
    if (!courseExists) {
        return res.status(400).json({ message: "Invalid courseId" });
    }
    const newStudent = {
        id: students.length + 1,
        name,
        courseId
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
})
// Update student
app.put("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    const { name, courseId } = req.body;
    if (!name || !courseId) {
        return res.status(400).json({ message: "Name and courseId are required" });
    }
    const courseExists = courses.some(c => c.id === courseId);
    if (!courseExists) {
        return res.status(400).json({ message: "Invalid courseId" });
    }
    students = students.map(s => s.id === studentId ? { ...s, name, courseId } : s);
    res.status(200).json({ message: "Student updated successfully" });
});
// Delete student
app.delete("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    students = students.filter(s => s.id !== studentId);
    res.status(200).json({ message: "Student deleted successfully" });
});
// Get Students of Particular Course
app.get("/students/course/:courseId", (req, res) => {
    const courseId = Number(req.params.courseId);
    const courseStudents = students.filter(s => s.courseId === courseId);
    res.status(200).json(courseStudents);
});

const port = 8000;
app.listen(port, () => {
    console.log(`Listening at port ${port}`);
});