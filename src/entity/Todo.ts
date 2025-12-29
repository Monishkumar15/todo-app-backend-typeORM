import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "./User";

@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ nullable: true })
  discription!: string;

  @Column({
        type: "enum",
        enum: ["todo", "in-progress", "done"],
        default: "todo",
    })
    status!: "todo" | "in-progress" | "done";

  @ManyToOne(() => User, user => user.todos)
  user!: User;
}
