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
import { Status } from '../../../domain.types/enums/status.enum';
import { UsersAddress } from './users.address.entity';
import { SubscriptionPlan } from './subscription.plan.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'user_subscriptions' })
export class UserSubscription {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'uuid', nullable: false,  })
    UserId : string;

    @Column({ type: 'timestamp', nullable: false,  })
    DeliveryTime : Date;

    @Column({ type: 'enum', enum: Status, nullable: false, default: Status.Active })
    Status : Status;

    @Column({ type: 'timestamp', nullable: false,  })
    StartDate : Date;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    EndDate : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    SubscriptionName : string;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    TotalAmount : number;


    @ManyToOne(() => UsersAddress)
@JoinColumn({ name: 'UsersAddressId', referencedColumnName: 'id' })
UsersAddress: UsersAddress;

@ManyToOne(() => SubscriptionPlan)
@JoinColumn({ name: 'SubscriptionPlanId', referencedColumnName: 'id' })
SubscriptionPlan: SubscriptionPlan;


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
