class product {
    constructor(productID,productname,price,quantity){
        this.productID = productID
        this.productname = productname
        this.price = price
        this.quantity = quantity
    }
    totalprice(){
        console.log("total price is ",this.price*this.quantity)
    }
    updateprice(newprice){
       this.price = newprice
       console.log("new price is",this.price)
    }
    display(){
        console.log(this.productID)
        console.log(this.productname)
        console.log(this.price,"$")
        console.log(this.quantity)
    }
}
let p1 = new product(101,"comb",100,10000)
p1.display()
p1.totalprice()
p1.updateprice()
