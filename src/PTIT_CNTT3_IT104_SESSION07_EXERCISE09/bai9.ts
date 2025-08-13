class User {
    public id: number;
    public posts: Post[];
    public followers: User[];

    private static postCounter = 1;
    private static commentCounter = 1;

    constructor(id: number) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }

    createPost(content: string): void {
        const post = new Post(User.postCounter++, this.id, content);
        this.posts.push(post);
    }

    comment(postId: number, commentContent: string): void {
        const post = this.findPostById(postId);
        if (post) {
            const comment = new Comment(User.commentCounter++, this.id, commentContent);
            post.addComment(comment);
        }
    }

    follow(user: User): void {
        if (!this.followers.includes(user)) {
            this.followers.push(user);
        }
    }

    likePost(postId: number): void {
        const post = this.findPostById(postId);
        if (post) {
            post.addLike(this.id);
        }
    }

    viewFeed(): void {
        console.log(`Phản hồi của User ${this.id}:`);
        this.followers.forEach(user => {
            user.posts.forEach(post => {
                console.log(`Post:${post.id} của User ${post.userId}: ${post.content}`);
            });
        });
    }

    private findPostById(postId: number): Post | undefined {
        for (const follower of this.followers.concat(this)) {
            const foundPost = follower.posts.find(p => p.id === postId);
            if (foundPost) return foundPost;
        }
        return undefined;
    }
}

class Comment {
    public id: number;
    public userId: number;
    public content: string;
    public replies: Comment[];

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }

    addReply(reply: Comment): void {
        this.replies.push(reply);
    }
}

class Post {
    public id: number;
    public likes: number[];
    public comments: Comment[];
    public userId: number;
    public content: string;

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.likes = [];
        this.comments = [];
        this.userId = userId;
        this.content = content;
    }

    addLike(userId: number): void {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
        }
    }

    addComment(comment: Comment): void {
        this.comments.push(comment);
    }
}

const user1 = new User(1);
const user2 = new User(2);
const user3 = new User(3);

user1.createPost("Xin chào!");
user1.createPost("Hôm nay trời đẹp quá!");

user2.follow(user1);
user2.viewFeed();

user2.likePost(1);
user2.comment(1, "Bài viết hay quá!");

user3.follow(user1);
user3.follow(user2);
user3.viewFeed();