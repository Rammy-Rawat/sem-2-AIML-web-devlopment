class hello1{
    // constructor(){
    //     console.log("hello ,i am constrctor");
    // }
    
    constructor(name){
        let yourname;
        this.yourname = name;
        console.log("hello ,you are",this.yourname);
    }
}



let h1 = new hello1("rr")

class hello{
     faculity = "vikas";
}
let n = new hello()
console.log(n.faculity)

// class hello {
//   constructor(name) {
//     let yourname;
//     this.yourname = name;
//     console.log("hello, you are", this.yourname);
//   }
// }

// let h1 = new hello("rr");

class student3{


         rollnumber = 101;
         name = "vikas";
         year=2005;
         display(){
        console.log(this.rollnumber)
        console.log(this.name)
        console.log(this.year)
        }
    
}
// let p1 = new student3()
// let p2= new student3("101","vikas",2005)
let s4 = new student3
s4.display();