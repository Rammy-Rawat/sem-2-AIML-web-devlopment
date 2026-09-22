class bankaccount{
    constructor(accountno,name,balance){
        this.accountno= accountno
        this.balance = balance
        this.name = name
    }
    deposite(amount){
        this.balance = this.balance + amount
    }
    withdraw(amounttaking){
        if(amounttaking> this.balance){
            console.log("you are taking more than you have ,please try again")
        }
        else{
            console.log("you have succesfully withdraw -",amounttaking)
            this.balance= this.balance - amounttaking
            // console.log("now you have - ",this.balance)
        }
    }
    displaybalance(){
        console.log("your balance is ",this.balance)
    }
    // static displayinfo() ?? how ,check 
    info(){

        console.log("your bank account name is ", this.name)
        console.log("your  account number is ",  this.accountno)


    }
    static displayinfo( accountno,name ){

        console.log("your bank account name is ", name)
        console.log("your  account number is ",  accountno)


    }
}
let p1 = new bankaccount(12321,"rahul",5000)
let p2= new bankaccount(12322,"ram",4000)
p1.withdraw(3000)
p1.displaybalance()
p1.deposite(4000)
p1.displaybalance()
bankaccount.displayinfo(123321,"rahul")
p1.info()
