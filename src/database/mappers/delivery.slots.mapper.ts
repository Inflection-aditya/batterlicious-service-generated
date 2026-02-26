import { DeliverySlots } from '../typeorm/models/delivery.slots.entity';
import { DeliverySlotsResponseDto } from '../../domain.types/delivery.slots.types';

///////////////////////////////////////////////////////////////////////////////////

export class DeliverySlotsMapper {

    static toResponseDto = (deliverySlots: DeliverySlots): DeliverySlotsResponseDto => {
        if (deliverySlots == null) {
            return null;
        }
        const dto: DeliverySlotsResponseDto = {
            id: deliverySlots.id,
                        SlotDate: deliverySlots.SlotDate,
            StartTime: deliverySlots.StartTime,
            EndTime: deliverySlots.EndTime,
            MaxOrders: deliverySlots.MaxOrders,
            CurrentOrders: deliverySlots.CurrentOrders,
            IsAvailable: deliverySlots.IsAvailable,
            SlotName: deliverySlots.SlotName,
            /*
            Orders: deliverySlots.Orders.map(x => {
                return {
            UserId: x.UserId,
            OrderNumber: x.OrderNumber,
            DeliveryAddressId: x.DeliveryAddressId,
            OrderStatus: x.OrderStatus,
            PaymentMethod: x.PaymentMethod,
            DeliveryCharges: x.DeliveryCharges,
            TotalAmount: x.TotalAmount,
            PaymentStatus: x.PaymentStatus,
            TaxAmount: x.TaxAmount,
            DiscountAmount: x.DiscountAmount,
            SubTotal: x.SubTotal,
            EstimateddeliveryTime: x.EstimateddeliveryTime,
            ActualDeliveryTime: x.ActualDeliveryTime,
            CancellationReason: x.CancellationReason,
            VendorsId: x.Vendors?.id,
            DeliveryPartnerId: x.DeliveryPartner?.id,
            DiscountsId: x.Discounts?.id,                };
            })
*/

        };
        return dto;
    };

}
