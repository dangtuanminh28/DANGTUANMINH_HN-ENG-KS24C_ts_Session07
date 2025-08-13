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
        } else {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

class adminAcc extends Account {
    constructor(id: number, userName: string, password: string, role: string) {
        super(id, userName, password, role);
    }

    banUser(user: userAcc): void {
        user.status = "banned";
        console.log(`Tài khoản của ${user.userName} đã bị banned.`);
        if (user.isLogin) {
            user.logout();
        }
    }
}

let user1 = new userAcc(1, "MinhCell", "123456", "user", "active");
user1.login();

let admin = new adminAcc(100, "admin", "adminpass", "admin");
admin.banUser(user1);

user1.login();