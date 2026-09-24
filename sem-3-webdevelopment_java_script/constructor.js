// function student(name,roll,pincode,city){
//     this.name = name;
//     this.roll = roll;
//     this.pincode = pincode;
//     this.city=city;
//     this.display = function(){
//         console.log(this.name);
//     }
// }
// let s1= new student("vikas",101,201201,"modi");
// console.log(s1.roll)
class student {
    
    constructor(name,pincode){
           this.name = name;
           this.pincode = pincode;
    }
    display(){
        console.log(this.name);
        console.log(this.pincode);
    }
}
let s1 = new student ("viskas",201208);
s1.display();