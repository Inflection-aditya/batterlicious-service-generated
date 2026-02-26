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
import { Vendors } from './vendors.entity';
import { DeliveryPartner } from './delivery.partner.entity';
import { Products } from './products.entity';
import { Order } from './order.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'user_reviews' })
export class UserReviews {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'uuid', nullable: false,  })
    UserId : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ReviewType : string;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    OverallRating : number;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    FoodQualityRating : number;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    PackagingRating : number;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    ValueRating : number;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    ServiceRating : number;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ReviewTitle : string;

    @Column({ type: 'text', nullable: false,  })
    @Max(64)
    @Min(0)
    ReviewText : string;


    @ManyToOne(() => Vendors)
@JoinColumn({ name: 'VendorsId', referencedColumnName: 'id' })
Vendors: Vendors;

@ManyToOne(() => DeliveryPartner)
@JoinColumn({ name: 'DeliveryPartnerId', referencedColumnName: 'id' })
DeliveryPartner: DeliveryPartner;

@ManyToOne(() => Products)
@JoinColumn({ name: 'ProductsId', referencedColumnName: 'id' })
Products: Products;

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
