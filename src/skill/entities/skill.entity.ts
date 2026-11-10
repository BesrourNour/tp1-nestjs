import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
} from 'typeorm';

import { Cv } from '../../cv/entities/cv.entity';

@Entity()
export class Skill {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  designation: string;

  // Une Skill peut être utilisée dans plusieurs CV
  @ManyToMany(() => Cv, (cv) => cv.skills)
  cvs: Cv[];
}