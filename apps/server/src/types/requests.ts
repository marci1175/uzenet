export interface UserIdentification {
    // Display username this is also going to be used to log in.
    username: string,
    // The user's plaintext password, this is going to be hashed before putting it into storage.
    password: string,
}

export type StatusCode = number;