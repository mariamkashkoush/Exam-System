export interface User {
    id: number;
    username: string;
    email: string;
    password: string;
    role: 'student' | 'admin';
    token?: string; // Optional token for authentication
}

export interface UserInfo {
    username: string;
    email: string;
    id: string;
    role:string[]; 
}