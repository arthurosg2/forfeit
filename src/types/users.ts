export interface UserLogin{
    email: string;
    password: string;
}

export interface UserRegister{
    email: string
    password: string
    confirmPassword: string
    username: string
    fullName: string
    age: number
    cpf: string
    phone: string
    acceptTerms: boolean
}

export type SessionPayload = {
    session_id: string;
    user_id: number;
    email: string;
    full_name: string;
    user_name: string;
    discriminator: string;
    bio: string;
    is_verified: boolean;
    is_banned: boolean;
}