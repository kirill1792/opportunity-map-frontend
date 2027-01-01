export type Account = {
    id: number;
    username: string;
    role: "student" | "admin";
};

export type AuthSession = {
    access_token: string;
    token_type: "bearer";
    user: Account;
};
