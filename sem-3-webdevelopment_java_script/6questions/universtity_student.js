
class student{
    static count =0;
    constructor(name,roll,marks){
        this.name = name;
        this.marks = marks
        this.roll = roll;
        student.count++;
    }
    display(){
        console.log(this.name);
        console.log(this.roll);
        console.log(this.marks);
        if(this.marks>=35){
            console.log("pass")
        }
        else{
            console.log("fail")
        }
    }

    
}
let s1 = new student("rr",121,50)
let s2= new student("ra",122,40)
let s3= new student("rb",123,30)
s1.display()
s2.display()
s3.display()
console.log(student.count)