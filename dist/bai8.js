var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Account = /** @class */ (function () {
    function Account(accountNumber, balance, status) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }
    Account.prototype.deposit = function (amount) {
        this.balance += amount;
        this.history.push("N\u1EA1p ti\u1EC1n: +".concat(amount, ", S\u1ED1 d\u01B0: ").concat(this.balance));
    };
    Account.prototype.withdraw = function (amount) {
        if (amount > this.balance) {
            console.log("S\u1ED1 d\u01B0 kh\u00F4ng \u0111\u1EE7 \u0111\u1EC3 r\u00FAt");
            return;
        }
        this.balance -= amount;
        this.history.push("R\u00FAt ti\u1EC1n: -".concat(amount, ", S\u1ED1 d\u01B0: ").concat(this.balance));
    };
    Account.prototype.showHistory = function () {
        console.log("L\u1ECBch s\u1EED giao d\u1ECBch c\u1EE7a ".concat(this.accountNumber, ":"));
        this.history.forEach(function (s) { return console.log(s); });
    };
    Account.prototype.showBalance = function () {
        console.log("S\u1ED1 d\u01B0 hi\u1EC7n t\u1EA1i: ".concat(this.balance));
    };
    return Account;
}());
var SavingAccount = /** @class */ (function (_super) {
    __extends(SavingAccount, _super);
    function SavingAccount(accountNumber, balance, status, interestRate) {
        var _this = _super.call(this, accountNumber, balance, status) || this;
        _this.interestRate = interestRate;
        return _this;
    }
    SavingAccount.prototype.withdraw = function (amount) {
        if (amount > this.balance) {
            amount = this.balance;
        }
        this.balance -= amount;
        this.history.push("R\u00FAt ti\u1EC1n: -".concat(amount, ", S\u1ED1 d\u01B0: ").concat(this.balance));
    };
    return SavingAccount;
}(Account));
var CheckingAccount = /** @class */ (function (_super) {
    __extends(CheckingAccount, _super);
    function CheckingAccount(accountNumber, balance, status, overdraftLimit) {
        var _this = _super.call(this, accountNumber, balance, status) || this;
        _this.overdraftLimit = overdraftLimit;
        return _this;
    }
    CheckingAccount.prototype.withdraw = function (amount) {
        if (this.balance - amount < -this.overdraftLimit) {
            console.log("V\u01B0\u1EE3t qu\u00E1 s\u1ED1 ti\u1EC1n \u0111\u00E3 r\u00FAt!");
            return;
        }
        this.balance -= amount;
        this.history.push("R\u00FAt ti\u1EC1n: -".concat(amount, ", S\u1ED1 d\u01B0: ").concat(this.balance));
    };
    return CheckingAccount;
}(Account));
var account = new SavingAccount("0374473926", 100, "active", 6);
account.deposit(4500);
account.showBalance();
account.withdraw(4200);
account.showBalance();
account.showHistory();
var checkAcc = new CheckingAccount("0395336228", 500, "active", 8);
checkAcc.deposit(300);
checkAcc.withdraw(600);
checkAcc.withdraw(1500);
checkAcc.withdraw(900);
checkAcc.showBalance();
checkAcc.showHistory();
