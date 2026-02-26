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
import { Discounts } from './discounts.entity';
import { Order } from './order.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'discount_usages' })
export class DiscountUsage {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    DiscountAmount : number;

    @Column({ type: 'timestamp', nullable: false,  })
    UsedAt : Date;


    @ManyToOne(() => Discounts)
@JoinColumn({ name: 'DiscountsId', referencedColumnName: 'id' })
Discounts: Discounts;

@ManyToOne(() => Order)
@JoinColumn({ name: 'OrderId', referencedColumnName: 'id' })
Order: Order;


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
