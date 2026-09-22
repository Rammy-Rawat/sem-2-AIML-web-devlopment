class emplyoee{
    constructor(id,name,salary){
        this.id = id;
        this.name = name
        this.salary = salary
    }
    calculate_salary(){
        return this.salary
    }

}
class manager  extends emplyoee{
    constructor(id,name,salary,inc){
        super(id,name,salary)
        this.salary = this.salary +inc;
    }
    calculate_salary_employe(){
        return this.salary
    }
}
let s = new emplyoee(101,"rr",100000)
let s2 = new manager (102,"pk",200000,1000)
console.log(s.calculate_salary())
console.log(s2.calculate_salary())


