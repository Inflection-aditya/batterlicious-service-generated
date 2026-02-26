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
import { Shoppingcart } from './shoppingcart.entity';
import { OrderItems } from './order.items.entity';
import { Inventory } from './inventory.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'product_variants' })
export class ProductVariants {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    VariantName : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    VariantType : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    PriceAdjustments : string;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    StockQuantity : number;


    @ManyToOne(() => Products)
@JoinColumn({ name: 'ProductsId', referencedColumnName: 'id' })
Products: Products;





    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
