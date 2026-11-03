function Vehicle(color) {
    this.color = color;
    this.speed = 0;
    this.go = function (speed) {
        this.speed = speed;
    }
    this.print=function(){
        console.log(`The ${this.color} car is going ${this.speed} MPH`);
    };
}

const car = new Vehicle('red');
const van = new Vehicle('grey');
car.go(50);
car.print();
car.go(70);
car.print();
van.go(50);
van.print();
van.go(70);
van.print();
/////////////////////////////////////////


function Plane(color) {
    Vehicle.call(this, color);
    Plane.prototype = Object.create(Vehicle.prototype);
    Plane.prototype.constructor = Plane;
    this.print = function () {
        console.log(`The ${this.color} plane is now flying ${this.speed} MPH`);
    };
};

const boeing787 = new Plane('white');
boeing787.go(400);
boeing787.print();
//////////////////////////////////////////

