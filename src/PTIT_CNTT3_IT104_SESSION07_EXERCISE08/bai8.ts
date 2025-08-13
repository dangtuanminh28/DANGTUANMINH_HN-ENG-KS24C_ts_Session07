class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, balance: number, status: string) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }

    deposit(amount: number): void {
        this.balance += amount;
        this.history.push(`Nạp tiền: +${amount}, Số dư: ${this.balance}`);
    }

    withdraw(amount: number): void {
        if (amount > this.balance) {
            console.log(`Số dư không đủ để rút`);
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút tiền: -${amount}, Số dư: ${this.balance}`);
    }

    showHistory(): void {
        console.log(`Lịch sử giao dịch của ${this.accountNumber}:`);
        this.history.forEach(s => console.log(s));
    }

    showBalance(): void {
        console.log(`Số dư hiện tại: ${this.balance}`);
    }
}

class SavingAccount extends Account {
    public interestRate: number;

    constructor(accountNumber: string, balance: number, status: string, interestRate: number) {
        super(accountNumber, balance, status);
        this.interestRate = interestRate;
    }

    withdraw(amount: number): void {
        if (amount > this.balance) {
            amount = this.balance;
        }
        this.balance -= amount;
        this.history.push(`Rút tiền: -${amount}, Số dư: ${this.balance}`);
    }
}
class CheckingAccount extends Account {
    public overdraftLimit: number;

    constructor(accountNumber: string, balance: number, status: string, overdraftLimit: number) {
        super(accountNumber, balance, status);
        this.overdraftLimit = overdraftLimit;
    }

    withdraw(amount: number): void {
        if (this.balance - amount < -this.overdraftLimit) {
            console.log(`Vượt quá số tiền đã rút!`);
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút tiền: -${amount}, Số dư: ${this.balance}`);
    }
}

let account = new SavingAccount("0374473926", 100, "active", 6);
account.deposit(4500);
account.showBalance();
account.withdraw(4200);
account.showBalance();
account.showHistory();

let checkAcc = new CheckingAccount("0395336228", 500, "active", 8);

checkAcc.deposit(300);
checkAcc.withdraw(600);
checkAcc.withdraw(1500);
checkAcc.withdraw(900);

checkAcc.showBalance();
checkAcc.showHistory();