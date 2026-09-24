class product{
    constructor(product_id,product_name,price){
        this.product_id= product_id
        this.product = product_name
        this.price = price
        this.final_price = price
       
    }
    getdiscount(discount){
        this.final_price = this.price  - this.price*(discount/100)
        console.log("previous price was",price,"after discount product price is ",this.final_price)
    }
    static compair_product(s1 = new product(),s2 = new product()){
        if(s1.final_price >s2.final_price){
            console.log("This product have higher price",s1.final_price)
        }
        else{
            console.log("This product have higher price",s2.final_price)
        }
    }
}
class electonic extends product{
    constructor(product_id,product_name,price,warrenty,type="electronic"){
    super(product_id,product_name,price);
    if(type == "electronic"){
        console.log(this.product_name,"  product have warrenty")
    }
}
}
let s1  = new product(101,"comb",400)
let s2  = new product(102,"comb2",200)
let s3   = new electonic(103,"microwave",1000)
product.compair_product(s1,s2)