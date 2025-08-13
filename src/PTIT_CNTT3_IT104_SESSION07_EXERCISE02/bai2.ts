class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;
    constructor(name: string, speed: number, id: number) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown() {
        return `Giảm tốc độ: ${this.speed -= 5}`;
    }
    speedUp() {
        return `Tăng tốc độ: ${this.speed += 5}`;
    }

    showSpeed() {
        return `Tốc độ hiện tại là: ${this.speed}`;
    }
}

class Bicycle extends Vehicle {
    private gear: number;
    constructor(name: string, speed: number, id: number, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Tên: ${this.name}, Tốc độ: ${this.speed}, ID: ${this.id}, Số bánh răng: ${this.gear}`)
    }
}

let bicycle = new Bicycle ("Xe đạp", 100, 2304, 12);
console.log(bicycle.speedUp());
console.log(bicycle.slowDown());
console.log(bicycle.showSpeed());
bicycle.showInfo();