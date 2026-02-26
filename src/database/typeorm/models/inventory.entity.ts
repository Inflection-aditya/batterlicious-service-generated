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
import { Inventorytype } from '../../../domain.types/enums/inventorytype.enum';
import { InventoryReferenceType } from '../../../domain.types/enums/inventory.reference.type.enum';
import { Products } from './products.entity';
import { ProductVariants } from './product.variants.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'inventories' })
export class Inventory {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'enum', enum: Inventorytype, nullable: false,  })
    ChangeType : Inventorytype;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    QuantityChange : number;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    QuantityBefore : number;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    QuantityAfter : number;

    @Column({ type: 'enum', enum: InventoryReferenceType, nullable: false,  })
    ReferenceType : InventoryReferenceType;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Notes : string;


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
