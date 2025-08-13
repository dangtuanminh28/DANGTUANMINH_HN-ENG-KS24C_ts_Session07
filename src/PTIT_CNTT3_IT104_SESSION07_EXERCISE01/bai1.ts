class Employee {
    public name: string;
    protected company: string;
    private phone: number;

    constructor(name: string, company: string, phone: number) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    printInfo(): void {
        console.log(`Tên thành viên: ${this.name}, Tên công ty: ${this.company}, SĐT: ${this.phone}`);
    }
}
class Manager extends Employee {
    teamSize: number
    constructor(name: string, company: string, phone: number, teamSize: number) {
        super(name, company, phone)
        this.teamSize = teamSize
    }
    printInfo(): void {
        super.printInfo();
        console.log(`Số lượng nhân viên: ${this.teamSize}`);
    }
}

let manager = new Manager("Minh", "Rikkei", 24559522, 21);
manager.printInfo();