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
import { DeliverySlots } from './delivery.slots.entity';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'order_delivery_slots' })
export class OrderDeliverySlots {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'timestamp', nullable: false,  })
    BookedAt : Date;


    @ManyToOne(() => DeliverySlots)
@JoinColumn({ name: 'DeliverySlotsId', referencedColumnName: 'id' })
DeliverySlots: DeliverySlots;


    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
