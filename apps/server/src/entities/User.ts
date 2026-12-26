import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class User {
    /** Unique identification number given to every user. */
    @PrimaryGeneratedColumn()
    id!: number

    /** Describes seconds since epoch. (utc+0) */ 
    @Column({ type: "integer" })
    registration_date!: number

    /** Public username. */
    @Column({ type: "text", unique: true })
    username!: string

    /** Plaintext password hashed via argon2. */
    @Column({ type: "text" })
    hashed_password!: string

    constructor(username: string, hashed_password: string) {
        this.registration_date = Math.floor(Date.now() / 1000)
        this.username = username
        this.hashed_password = hashed_password
    }
}
