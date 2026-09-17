class hello{
    constructor(){
        console.log("hello ,i am parent constructor")
    }
}
class hi extends hello{
     constructor(){
        super()
        console.log("hello, i am child constructor")
     }
}
let h1= new hi()

class test{
    info(c){
        console.log("info hello")
    }
}
class hi extends hello(){
    info(){
        super()
        
    }
}
