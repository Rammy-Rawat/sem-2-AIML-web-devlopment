const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: 'amit', course: 'cse' },
    { id: 2, name: 'rahul', course: 'aiml' },
    { id: 3, name: 'ram', course: 'electronic' },
];

app.get('/students', (req, res) => {
    res.json(students);
});

app.post('/students', (req, res) => {
    const newStudent = {
        id:students.length + 1,
        name:req.body.name,
        course: req.body.course
    };

    students.push(newStudent);
    res.status(201).json({
        message: 'student added successfully',
        student: newStudent,
    });
});

app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: 'student not found'
        });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json({
        message: 'student updated',
        student: student
    });
});

app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.parseInt.id)
    student = student.filter(s=> s.id !==id)
    res.json({
        message:"student deleted successfuly",
        students : student
    });
})

app.listen(3000, () => {
    console.log('server running on port 3000');
});


