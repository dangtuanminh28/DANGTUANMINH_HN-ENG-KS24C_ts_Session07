abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    printName(): void {
        console.log(`Tên động vật là: ${this.name}`);
    }
}

class Cat extends Animal {
    constructor(name: string) {
        super(name)
    }

    makeNoise(): void {
        console.log(`meo meo`);
    }
}

class Dog extends Animal {
    constructor(name: string) {
        super(name)
    }

    makeNoise(): void {
        console.log(`gâu gâu`);
    }
}

let cat = new Cat("Mèo Quác");
cat.printName();
cat.makeNoise();

let dog = new Dog("Chó Bắp");
dog.printName();
dog.makeNoise();