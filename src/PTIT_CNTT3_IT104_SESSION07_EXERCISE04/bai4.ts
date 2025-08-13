abstract class Person {
    public name: string;
    constructor(name: string) {
        this.name = name;
    }

    displayInfo (): void {
        console.log(`Tên: ${this.name}`);
    }
}

class Student extends Person {
    public id : number;
    constructor(id: number, name: string) {
        super(name)
        this.id=id;
    }
    displayInfo(): void {
        console.log(`ID: ${this.id}, Tên sinh viên: ${this.name}`);
    }
}

class Teacher extends Person {
    public subject: string;
    constructor(name: string, subject: string) {
        super(name)
        this.subject = subject;
    }
    displayInfo(): void {
        console.log(`Tên giáo viên: ${this.name}, Môn học: ${this.subject}`);
    }
}

let student = new Student (10011, "Minh Đặng");
student.displayInfo();

let teacher = new Teacher ("Duy Nguy", "Toán");
teacher.displayInfo();