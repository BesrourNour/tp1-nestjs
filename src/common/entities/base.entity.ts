
import {
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

// abstract = ma n7ottouch "new BaseEntity()", nestaamlouha ken lel héritage
export abstract class BaseEntity {
   @CreateDateColumn({
    update: false,
  })
  createdAt: Date;

  // TypeORM ybaddelha wa7dou f kol save/update
  @UpdateDateColumn()
  updatedAt: Date;

  // Soft delete: el ligne ma tetn7ach mel table, bark yet3ammer deletedAt b date.
  @DeleteDateColumn({ nullable: true })
  deletedAt: Date | null;
}
