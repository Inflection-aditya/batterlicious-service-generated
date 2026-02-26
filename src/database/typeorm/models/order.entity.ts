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
import { OrderStatus } from '../../../domain.types/enums/order.status.enum';
import { PaymentMethod } from '../../../domain.types/enums/payment.method.enum';
import { PaymentStatus } from '../../../domain.types/enums/payment.status.enum';
import { OrderItems } from './order.items.entity';
import { Vendors } from './vendors.entity';
import { DeliveryPartner } from './delivery.partner.entity';
import { OrderHistory } from './order.history.entity';
import { UserReviews } from './user.reviews.entity';
import { WalletTransactions } from './wallet.transactions.entity';
import { DeliverySlots } from './delivery.slots.entity';
import { DeliverySlotsOrderAssociation } from './order.delivery.slots.association.entity';
import { DiscountUsage } from './discount.usage.entity';
import { Discounts } from './discounts.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'orders' })
export class Order {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'uuid', nullable: false,  })
    UserId : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    OrderNumber : string;

    @Column({ type: 'uuid', nullable: false,  })
    DeliveryAddressId : string;

    @Column({ type: 'enum', enum: OrderStatus, nullable: false, default: OrderStatus.Pending })
    OrderStatus : OrderStatus;

    @Column({ type: 'enum', enum: PaymentMethod, nullable: false,  })
    PaymentMethod : PaymentMethod;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    DeliveryCharges : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    TotalAmount : number;

    @Column({ type: 'enum', enum: PaymentStatus, nullable: false, default: PaymentStatus.Pending })
    PaymentStatus : PaymentStatus;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    TaxAmount : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    DiscountAmount : number;

    @Column({ type: 'float', nullable: false,  })
    @Max(64)
    @Min(0)
    SubTotal : number;

    @Column({ type: 'timestamp', nullable: false,  })
    EstimateddeliveryTime : Date;

    @Column({ type: 'timestamp', nullable: false,  })
    ActualDeliveryTime : Date;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    CancellationReason : string;


    
@ManyToOne(() => Vendors)
@JoinColumn({ name: 'VendorsId', referencedColumnName: 'id' })
Vendors: Vendors;

@ManyToOne(() => DeliveryPartner)
@JoinColumn({ name: 'DeliveryPartnerId', referencedColumnName: 'id' })
DeliveryPartner: DeliveryPartner;




@OneToMany(() => DeliverySlotsOrderAssociation, (association) => association.Order)
DeliverySlotsAssociations: DeliverySlotsOrderAssociation[];


@ManyToOne(() => Discounts)
@JoinColumn({ name: 'DiscountsId', referencedColumnName: 'id' })
Discounts: Discounts;


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
