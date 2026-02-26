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
import { Order } from './order.entity';
import { Products } from './products.entity';
import { ProductVariants } from './product.variants.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'order_items' })
export class OrderItems {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    Quantity : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    UnitPrice : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    TotalPrice : number;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ItemName : string;


    @ManyToOne(() => Order)
@JoinColumn({ name: 'OrderId', referencedColumnName: 'id' })
Order: Order;

@ManyToOne(() => Products)
@JoinColumn({ name: 'ProductsId', referencedColumnName: 'id' })
Products: Products;

@ManyToOne(() => ProductVariants)
@JoinColumn({ name: 'ProductVariantsId', referencedColumnName: 'id' })
ProductVariants: ProductVariants;


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
