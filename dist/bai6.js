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
    function Account(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    Account.prototype.login = function () {
        console.log("Phương thức login của Account");
    };
    Account.prototype.logout = function () {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    };
    return Account;
}());
var userAcc = /** @class */ (function (_super) {
    __extends(userAcc, _super);
    function userAcc(id, userName, password, role, status) {
        var _this = _super.call(this, id, userName, password, role) || this;
        _this.status = status;
        return _this;
    }
    userAcc.prototype.login = function () {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        }
        else {
            console.log("Tài khoản đã bị khóa");
        }
    };
    return userAcc;
}(Account));
var adminAcc = /** @class */ (function (_super) {
    __extends(adminAcc, _super);
    function adminAcc(id, userName, password, role) {
        return _super.call(this, id, userName, password, role) || this;
    }
    adminAcc.prototype.banUser = function (user) {
        user.status = "banned";
        console.log("T\u00E0i kho\u1EA3n c\u1EE7a ".concat(user.userName, " \u0111\u00E3 b\u1ECB banned."));
        if (user.isLogin) {
            user.logout();
        }
    };
    return adminAcc;
}(Account));
var user1 = new userAcc(1, "MinhCell", "123456", "user", "active");
user1.login();
var admin = new adminAcc(100, "admin", "adminpass", "admin");
admin.banUser(user1);
user1.login();
