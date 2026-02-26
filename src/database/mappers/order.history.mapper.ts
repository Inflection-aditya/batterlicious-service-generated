import { OrderHistory } from '../typeorm/models/order.history.entity';
import { OrderHistoryResponseDto } from '../../domain.types/order.history.types';

///////////////////////////////////////////////////////////////////////////////////

export class OrderHistoryMapper {

    static toResponseDto = (orderHistory: OrderHistory): OrderHistoryResponseDto => {
        if (orderHistory == null) {
            return null;
        }
        const dto: OrderHistoryResponseDto = {
            id: orderHistory.id,
                        Status: orderHistory.Status,
            PreviousStatus: orderHistory.PreviousStatus,
            StatusNote: orderHistory.StatusNote,
            UpdatedBy: orderHistory.UpdatedBy,
            OrderId: orderHistory.Order?.id,
            /*
            Order: orderHistory.Order? {
            UserId: orderHistory.Order.UserId,
            OrderNumber: orderHistory.Order.OrderNumber,
            DeliveryAddressId: orderHistory.Order.DeliveryAddressId,
            OrderStatus: orderHistory.Order.OrderStatus,
            PaymentMethod: orderHistory.Order.PaymentMethod,
            DeliveryCharges: orderHistory.Order.DeliveryCharges,
            TotalAmount: orderHistory.Order.TotalAmount,
            PaymentStatus: orderHistory.Order.PaymentStatus,
            TaxAmount: orderHistory.Order.TaxAmount,
            DiscountAmount: orderHistory.Order.DiscountAmount,
            SubTotal: orderHistory.Order.SubTotal,
            EstimateddeliveryTime: orderHistory.Order.EstimateddeliveryTime,
            ActualDeliveryTime: orderHistory.Order.ActualDeliveryTime,
            CancellationReason: orderHistory.Order.CancellationReason,
            VendorsId: orderHistory.Order.Vendors?.id,
            DeliveryPartnerId: orderHistory.Order.DeliveryPartner?.id,
            DiscountsId: orderHistory.Order.Discounts?.id,            } : null
*/

        };
        return dto;
    };

}
