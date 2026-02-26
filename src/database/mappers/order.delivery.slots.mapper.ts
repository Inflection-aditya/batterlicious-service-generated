import { OrderDeliverySlots } from '../typeorm/models/order.delivery.slots.entity';
import { OrderDeliverySlotsResponseDto } from '../../domain.types/order.delivery.slots.types';

///////////////////////////////////////////////////////////////////////////////////

export class OrderDeliverySlotsMapper {

    static toResponseDto = (orderDeliverySlots: OrderDeliverySlots): OrderDeliverySlotsResponseDto => {
        if (orderDeliverySlots == null) {
            return null;
        }
        const dto: OrderDeliverySlotsResponseDto = {
            id: orderDeliverySlots.id,
                        BookedAt: orderDeliverySlots.BookedAt,
            DeliverySlotsId: orderDeliverySlots.DeliverySlots?.id,
            /*
            DeliverySlots: orderDeliverySlots.DeliverySlots? {
            SlotDate: orderDeliverySlots.DeliverySlots.SlotDate,
            StartTime: orderDeliverySlots.DeliverySlots.StartTime,
            EndTime: orderDeliverySlots.DeliverySlots.EndTime,
            MaxOrders: orderDeliverySlots.DeliverySlots.MaxOrders,
            CurrentOrders: orderDeliverySlots.DeliverySlots.CurrentOrders,
            IsAvailable: orderDeliverySlots.DeliverySlots.IsAvailable,
            SlotName: orderDeliverySlots.DeliverySlots.SlotName,            } : null
*/

        };
        return dto;
    };

}
