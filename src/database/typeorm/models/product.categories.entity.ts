// import { IsUrl } from "class-validator";
import "reflect-metadata";
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    OneToOne,
    ManyToOne,
    OneToMany,
    ManyToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    JoinTable,
} from 'typeorm';
import { uuid } from "../../../domain.types/miscellaneous/system.types";
import { IsEmail, Max, Min , IsUrl } from "class-validator";
import { Products } from './products.entity';
import { Discounts } from './discounts.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'product_categories' })
export class ProductCategories {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'text', nullable: false,  })
    @Max(64)
    @Min(0)
    CategoryName : string;

    @Column({ type: 'text', nullable: true,  })
    @Max(64)
    @Min(0)
    CategoryImage : string;

    @Column({ type: 'boolean', nullable: false, default: true })
    IsActive : boolean;


    


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
