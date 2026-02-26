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


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'delivery_charges' })
export class DeliveryCharges {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ServiceType : string;

    @Column({ type: 'int', nullable: false, default: 0 })
    @Max(64)
    @Min(0)
    MinDistance : number;

    @Column({ type: 'int', nullable: false,  })
    @Max(64)
    @Min(0)
    MaxDistance : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    BaseCharge : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    PerKmCharge : number;


    
    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
