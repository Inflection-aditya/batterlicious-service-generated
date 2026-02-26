import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Order } from './order.entity';
import { DeliverySlots } from './delivery.slots.entity';

@Entity('DeliverySlots_Order_association')
export class DeliverySlotsOrderAssociation {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('uuid')
    OrderId: string;

    @Column('uuid')
    DeliverySlotsId: string;

    @ManyToOne(() => Order)
    @JoinColumn({ name: 'OrderId' })
    Order: Order;

    @ManyToOne(() => DeliverySlots)
    @JoinColumn({ name: 'DeliverySlotsId' })
    DeliverySlots: DeliverySlots;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
