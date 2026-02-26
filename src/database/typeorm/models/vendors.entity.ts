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
import { Order } from './order.entity';
import { UserReviews } from './user.reviews.entity';
import { UsersAddress } from './users.address.entity';
import { Discounts } from './discounts.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'vendors' })
export class Vendors {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    BusinessName : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    BusinessType : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Description : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Logo : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ContactPhone : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ContactEmail : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    OpeningHours : string;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    Rating : number;


    



@ManyToOne(() => UsersAddress)
@JoinColumn({ name: 'UsersAddressId', referencedColumnName: 'id' })
UsersAddress: UsersAddress;



    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
