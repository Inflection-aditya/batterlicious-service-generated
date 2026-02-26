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
import { UserSubscription } from './user.subscription.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'subscription_plans' })
export class SubscriptionPlan {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    PlanName : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Description : string;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    Duration : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    PricePerDay : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    TotalPrice : number;


    

    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
