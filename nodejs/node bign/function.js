function morning(name){
    console.log("good monrning",name);
    
}
morning("rahul");
// return
function sum(x,y){
    return x+y;
}
console.log("sum is ",sum(10,5));
// default arguments
function c(country="india",capital ="delhi"){
    return "country is "+country+"  live in "+capital;
}
console.log(c())