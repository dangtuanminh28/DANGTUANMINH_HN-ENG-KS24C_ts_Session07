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
var Vehicle = /** @class */ (function () {
    function Vehicle(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    Vehicle.prototype.slowDown = function () {
        return "Gi\u1EA3m t\u1ED1c \u0111\u1ED9: ".concat(this.speed -= 5);
    };
    Vehicle.prototype.speedUp = function () {
        return "T\u0103ng t\u1ED1c \u0111\u1ED9: ".concat(this.speed += 5);
    };
    Vehicle.prototype.showSpeed = function () {
        return "T\u1ED1c \u0111\u1ED9 hi\u1EC7n t\u1EA1i l\u00E0: ".concat(this.speed);
    };
    return Vehicle;
}());
var Bicycle = /** @class */ (function (_super) {
    __extends(Bicycle, _super);
    function Bicycle(name, speed, id, gear) {
        var _this = _super.call(this, name, speed, id) || this;
        _this.gear = gear;
        return _this;
    }
    Bicycle.prototype.showInfo = function () {
        console.log("T\u00EAn: ".concat(this.name, ", T\u1ED1c \u0111\u1ED9: ").concat(this.speed, ", ID: ").concat(this.id, ", S\u1ED1 b\u00E1nh r\u0103ng: ").concat(this.gear));
    };
    return Bicycle;
}(Vehicle));
var bicycle = new Bicycle("Xe đạp", 100, 2304, 12);
console.log(bicycle.speedUp());
console.log(bicycle.slowDown());
console.log(bicycle.showSpeed());
bicycle.showInfo();