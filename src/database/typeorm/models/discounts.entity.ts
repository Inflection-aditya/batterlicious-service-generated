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
import { DiscountType } from '../../../domain.types/enums/discount.type.enum';
import { ProductCategories } from './product.categories.entity';
import { Products } from './products.entity';
import { Vendors } from './vendors.entity';
import { DiscountUsage } from './discount.usage.entity';
import { Order } from './order.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'discounts' })
export class Discounts {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    DiscountName : string;

    @Column({ type: 'enum', enum: DiscountType, nullable: false,  })
    DiscountType : DiscountType;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    DiscountValue : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    MaxDiscountAmount : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    MinPurchaseAmount : number;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ApplicableTo : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    CounponCode : string;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    UsageLimit : number;

    @Column({ type: 'timestamp', nullable: false,  })
    ValidFrom : Date;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ValidTo : string;


    @ManyToOne(() => ProductCategories)
@JoinColumn({ name: 'ProductCategoriesId', referencedColumnName: 'id' })
ProductCategories: ProductCategories;

@ManyToOne(() => Products)
@JoinColumn({ name: 'ProductsId', referencedColumnName: 'id' })
Products: Products;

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
