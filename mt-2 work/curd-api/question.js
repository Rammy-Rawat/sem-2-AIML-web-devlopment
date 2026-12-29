const express = require('express');
const app = express();

app.use(express.json())

let student_record = [
    { id: 1, name: 'amit', branch: 'cse',sem: '3' },
    { id: 2, name: 'prince', branch: 'aiml',sem: '4' },
    { id: 3, name: 'rahul', branch: 'data science',sem: '1' },
]
app.get('/student_record', (req, res) => {
    res.json(student_record);
});

app.post('/student_record',(req,res)=>{
    const newstudent = {
        id:student_record.length+1,
        name:req.body.name,
        branch:req.body.branch,
        sem:req.body.sem
    };
    student_record.push(newstudent);
    res.status(201).json({
        message: 'student added successfully',
        student_record: newstudent,
    });
});

app.put('/student_record/:id',(req,res)=>{
    const find_id = parseInt(req.params.id)
    const student = student_record.find(s => s.id === find_id);
    if (!student){
            return res.status(404).json({
            message: 'student not found'
        });
        console.log("error student not found  !!!")
    }
    student.name = req.body.name || student.name;
    student.branch = req.body.branch || student.branch;
    student.sem = req.body.sem || student.sem;
        res.json({
        message: 'student updated',
        student_record: student
    });
})

app.delete('/student_record/:id', (req, res) => {
    const id = parseInt(req.parseInt.id)
    student = student_record.filter(s=> s.id !==id)
    res.json({
        message:"student deleted successfuly",
        student_record : student
    });
})


app.listen(3000, () => {
    console.log('server running on port 3000');
});
