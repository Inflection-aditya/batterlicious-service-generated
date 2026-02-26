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
import { AddressType } from '../../../domain.types/enums/address.type.enum';
import { Vendors } from './vendors.entity';
import { UserSubscription } from './user.subscription.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'users_addresses' })
export class UsersAddress {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'uuid', nullable: false,  })
    UserId : string;

    @Column({ type: 'enum', enum: AddressType, nullable: false,  })
    AddressType : AddressType;

    @Column({ type: 'text', nullable: false,  })
    @Max(64)
    @Min(0)
    AddressLine1 : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    City : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    PostalCode : string;

    @Column({ type: 'boolean', nullable: false, default: false })
    IsDefault : boolean;

    @Column({ type: 'text', nullable: false,  })
    @Max(64)
    @Min(0)
    AddressLine2 : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    State : string;


    


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
