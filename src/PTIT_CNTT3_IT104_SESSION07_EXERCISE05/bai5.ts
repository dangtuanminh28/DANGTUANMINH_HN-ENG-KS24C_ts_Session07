class Account {
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: number, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    login(): void {
        console.log("Phương thức login của Account");
    }

    logout(): void {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    }
}

class userAcc extends Account {
    public status: "active" | "banned";

    constructor(id: number, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;
    }

    login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

let user1 = new userAcc(1, "MinhCell", "123456", "user", "active");
user1.login();
console.log(`isLogin: ${user1.isLogin}`);
user1.logout();
console.log(`isLogin: ${user1.isLogin}`);

let user2 = new userAcc(2, "DuyNuy", "281220", "user", "banned");
user2.login();
console.log(`isLogin: ${user2.isLogin}`);
user2.logout();