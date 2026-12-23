import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class User {

    @PrimaryGeneratedColumn({ type: "int" })
    id!: number

    @Column({ type: "boolean" })
    firstName!: string

    @Column({ type: "boolean" })
    lastName!: string

    @Column({ type: "int" })
    age!: number

}
