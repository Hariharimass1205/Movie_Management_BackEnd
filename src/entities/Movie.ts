import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "movies" })
export class Movie {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 255 })
  title!: string;

  @Column({
    type: "enum",
    enum: ["Movie", "TV Show"],
    default: "Movie",
  })
  type!: "Movie" | "TV Show";

  @Column({ length: 255 })
  director!: string;

  @Column({ nullable: true })
  budget?: string;

  @Column({ nullable: true })
  location?: string;

  @Column({ nullable: true })
  duration?: string;

  @Column({ nullable: true })
  year?: string;

  @CreateDateColumn({ type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updatedAt!: Date;
}
