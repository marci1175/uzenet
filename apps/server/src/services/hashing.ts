import argon, { argon2d, argon2id } from "argon2";

/** hashes a given string via argon2id. This function does not verify whether the hash is valid. */
export async function hashPassword(password: string): Promise<string> {
    return await argon.hash(password, {
        type: argon2id
    });
}

/** Verifies if the hashed password is valid. Returns `true` if everything is in order. */
export async function verifyHash(password: string, hash: string): Promise<boolean> {
    return await argon.verify(hash, password);
}