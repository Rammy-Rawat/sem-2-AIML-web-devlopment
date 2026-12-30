
const express = require('express');
const app = express();

app.use(express.json());

let student = [
    {
        id: 1,
        name: "rahul",
        branch: "aiml"
    },
    {
        id: 2,
        name: "siya",
        branch: "cse"
    }
];

app.get('/student', (req, res) => {
    res.json(student);
});

app.post('/student', (req, res) => {
    const newstudent = {
        id: student.length > 0
            ? Math.max(...student.map(s => s.id)) + 1
            : 1,
        name: req.body.name,
        branch: req.body.branch,
        sem: req.body.sem
    };

    student.push(newstudent);

    res.status(201).json({
        message: 'student added successfully',
        student_record: newstudent
    });
});

app.put('/student/:id', (req, res) => {
    const find_id = parseInt(req.params.id);

    const foundStudent = student.find(s => s.id === find_id);

    if (!foundStudent) {
        return res.status(404).json({
            message: 'student not found'
        });
    }

    foundStudent.name = req.body.name ?? foundStudent.name;
    foundStudent.branch = req.body.branch ?? foundStudent.branch;
    foundStudent.sem = req.body.sem ?? foundStudent.sem;

    res.json({
        message: 'student updated successfully',
        student_record: foundStudent
    });
});

app.delete('/student/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const exists = student.find(s => s.id === id);

    if (!exists) {
        return res.status(404).json({
            message: 'student not found'
        });
    }

    student = student.filter(s => s.id !== id);

    res.json({
        message: 'student deleted successfully',
        student: student
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/student");
});
