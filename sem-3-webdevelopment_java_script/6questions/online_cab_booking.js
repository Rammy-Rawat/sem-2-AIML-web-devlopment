class vehicle {
    constructor(vehicle_NO,drivername,distance_km){
        this.vehicle_NO=vehicle_NO
        this.drivername = drivername
        this.distance_km = distance_km
    }
    calculate_fare(){
        console.log("your total fare is will be tell by the driver ",)
    }
    display_info(){
        console.log("welcome to online cab booking ")
        console.log("drive name is ",this.drivername)
    }

}
class car extends vehicle{
    constructor(vehicle_NO,drivername,distance_km){
        super(vehicle_NO,drivername,distance_km)
    }
    calculate_fare(){
        console.log("total fare is --", 15*this.distance_km)
    }
}
class bike extends vehicle{
    constructor(vehicle_NO,drivername,distance_km){
        super(vehicle_NO,drivername,distance_km)
    }
    calculate_fare(){
        console.log("total fare is --", 8*this.distance_km)
    }
}
let s1 = new car(10110,"jhon",10)
let s2 = new bike(10110,"jhon",10)
s1.calculate_fare()
s2.calculate_fare()