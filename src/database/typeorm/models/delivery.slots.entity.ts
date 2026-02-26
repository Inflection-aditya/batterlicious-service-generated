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
import { OrderDeliverySlots } from './order.delivery.slots.entity';
import { Order } from './order.entity';
import { DeliverySlotsOrderAssociation } from './order.delivery.slots.association.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'delivery_slots' })
export class DeliverySlots {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'timestamp', nullable: false,  })
    SlotDate : Date;

    @Column({ type: 'timestamp', nullable: false,  })
    StartTime : Date;

    @Column({ type: 'timestamp', nullable: false,  })
    EndTime : Date;

    @Column({ type: 'int', nullable: false, default: 50 })
    @Max(64)
    @Min(0)
    MaxOrders : number;

    @Column({ type: 'int', nullable: false, default: 0 })
    @Max(64)
    @Min(0)
    CurrentOrders : number;

    @Column({ type: 'boolean', nullable: false, default: true })
    IsAvailable : boolean;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    SlotName : string;


    
@OneToMany(() => DeliverySlotsOrderAssociation, (association) => association.DeliverySlots)
OrderAssociations: DeliverySlotsOrderAssociation[];


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
