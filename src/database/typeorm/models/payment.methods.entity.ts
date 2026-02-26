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
import { PaymentMethod } from '../../../domain.types/enums/payment.method.enum';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'payment_methods' })
export class PaymentMethods {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'uuid', nullable: false,  })
    UserId : string;

    @Column({ type: 'enum', enum: PaymentMethod, nullable: false,  })
    MethodType : PaymentMethod;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    MethodName : string;

    @Column({ type: 'boolean', nullable: false, default: false })
    IsDefualt : boolean;

    @Column({ type: 'boolean', nullable: false, default: true })
    IsActive : boolean;


    
    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
