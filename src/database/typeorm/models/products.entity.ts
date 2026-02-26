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
import { ProductCategories } from './product.categories.entity';
import { Shoppingcart } from './shoppingcart.entity';
import { OrderItems } from './order.items.entity';
import { Vendors } from './vendors.entity';
import { ProductVariants } from './product.variants.entity';
import { UserReviews } from './user.reviews.entity';
import { Inventory } from './inventory.entity';
import { Discounts } from './discounts.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'products' })
export class Products {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ProductName : string;

    @Column({ type: 'varchar', length: 64, nullable: true,  })
    @Max(64)
    @Min(0)
    ProductDescription : string;

    @Column({ type: 'text', nullable: true,  })
    @Max(64)
    @Min(0)
    ProductImage : string;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    Price : number;

    @Column({ type: 'boolean', nullable: false, default: true })
    IsAvailable : boolean;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ProductType : string;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    Quantity : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    Weight : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    FinalPrice : number;


    @ManyToOne(() => ProductCategories)
@JoinColumn({ name: 'ProductCategoriesId', referencedColumnName: 'id' })
ProductCategories: ProductCategories;



@ManyToOne(() => Vendors)
@JoinColumn({ name: 'VendorsId', referencedColumnName: 'id' })
Vendors: Vendors;






    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
