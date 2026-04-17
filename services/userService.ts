import { User } from "../config/database";

export interface UserInput {
    name: string;
    email: string;
    age: number;
}

export async function listUsers() {
    return User.findAll();
}

export async function getUserById(id: number) {
    return User.findByPk(id);
}

export async function createUser(input: UserInput) {
    return User.create(input as any);
}

export async function updateUser(id: number, input: UserInput) {
    const user = await User.findByPk(id);

    if (!user) {
        return null;
    }

    await user.update(input as any);
    return user;
}

export async function deleteUser(id: number) {
    const user = await User.findByPk(id);

    if (!user) {
        return false;
    }

    await user.destroy();
    return true;
}
