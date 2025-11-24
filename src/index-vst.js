
class Car{
    constructor(brand,color){
        this.brand=brand;
        this.color=color;
    } 
    drive(){
        console.log(`I'm driving a ${this.color} ${this.brand}`)
    }
} 
let myCar = new Car("Lexus", "Red");
myCar.drive();

console.log('hello world');

//Process.on('exit',function(){})
