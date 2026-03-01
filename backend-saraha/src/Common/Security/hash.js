import { hash, compare } from 'bcrypt';
export async function hashOperation({plainValue,rounds = SALT_ROUNDS}) {

    return await hash(plainValue, rounds);
}

export async function compareOperation({plainValue,hashvalue}) {

    return await compare(plainValue, hashvalue);
}