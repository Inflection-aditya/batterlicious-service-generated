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
import { TransactionType } from '../../../domain.types/enums/transaction.type.enum';
import { PaymentMethod } from '../../../domain.types/enums/payment.method.enum';
import { PaymentStatus } from '../../../domain.types/enums/payment.status.enum';
import { UserWallets } from './user.wallets.entity';
import { Order } from './order.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'wallet_transactions' })
export class WalletTransactions {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'enum', enum: TransactionType, nullable: false,  })
    TransactionType : TransactionType;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    Amount : number;

    @Column({ type: 'text', nullable: false,  })
    @Max(64)
    @Min(0)
    Description : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    ReferenceOrderId : string;

    @Column({ type: 'enum', enum: PaymentMethod, nullable: false,  })
    PaymentMethod : PaymentMethod;

    @Column({ type: 'enum', enum: PaymentStatus, nullable: false,  })
    TransactionStatus : PaymentStatus;


    @ManyToOne(() => UserWallets)
@JoinColumn({ name: 'UserWalletsId', referencedColumnName: 'id' })
UserWallets: UserWallets;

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
