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
import { Vendors } from './vendors.entity';
import { ProductVariants } from './product.variants.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'shoppingcarts' })
export class Shoppingcart {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'uuid', nullable: false,  })
    UserId : string;

    @Column({ type: 'int', nullable: false, default: 1 })
    @Max(64)
    @Min(0)
    Quantity : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    UnitPrice : number;

    @Column({ type: 'varchar', length: 64, nullable: true,  })
    @Max(64)
    @Min(0)
    SpecialInstructions : string;

    @Column({ type: 'timestamp', nullable: false,  })
    AddedAt : Date;


    @ManyToOne(() => Products)
@JoinColumn({ name: 'ProductsId', referencedColumnName: 'id' })
Products: Products;

@ManyToOne(() => Vendors)
@JoinColumn({ name: 'VendorsId', referencedColumnName: 'id' })
Vendors: Vendors;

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
