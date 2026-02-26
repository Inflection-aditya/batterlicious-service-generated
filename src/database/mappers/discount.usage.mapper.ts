import { DiscountUsage } from '../typeorm/models/discount.usage.entity';
import { DiscountUsageResponseDto } from '../../domain.types/discount.usage.types';

///////////////////////////////////////////////////////////////////////////////////

export class DiscountUsageMapper {

    static toResponseDto = (discountUsage: DiscountUsage): DiscountUsageResponseDto => {
        if (discountUsage == null) {
            return null;
        }
        const dto: DiscountUsageResponseDto = {
            id: discountUsage.id,
                        DiscountAmount: discountUsage.DiscountAmount,
            UsedAt: discountUsage.UsedAt,
            DiscountsId: discountUsage.Discounts?.id,
            OrderId: discountUsage.Order?.id,
            /*
            Discounts: discountUsage.Discounts? {
            DiscountName: discountUsage.Discounts.DiscountName,
            DiscountType: discountUsage.Discounts.DiscountType,
            DiscountValue: discountUsage.Discounts.DiscountValue,
            MaxDiscountAmount: discountUsage.Discounts.MaxDiscountAmount,
            MinPurchaseAmount: discountUsage.Discounts.MinPurchaseAmount,
            ApplicableTo: discountUsage.Discounts.ApplicableTo,
            CounponCode: discountUsage.Discounts.CounponCode,
            UsageLimit: discountUsage.Discounts.UsageLimit,
            ValidFrom: discountUsage.Discounts.ValidFrom,
            ValidTo: discountUsage.Discounts.ValidTo,
            ProductCategoriesId: discountUsage.Discounts.ProductCategories?.id,
            ProductsId: discountUsage.Discounts.Products?.id,
            VendorsId: discountUsage.Discounts.Vendors?.id,            } : null,
            Order: discountUsage.Order? {
            UserId: discountUsage.Order.UserId,
            OrderNumber: discountUsage.Order.OrderNumber,
            DeliveryAddressId: discountUsage.Order.DeliveryAddressId,
            OrderStatus: discountUsage.Order.OrderStatus,
            PaymentMethod: discountUsage.Order.PaymentMethod,
            DeliveryCharges: discountUsage.Order.DeliveryCharges,
            TotalAmount: discountUsage.Order.TotalAmount,
            PaymentStatus: discountUsage.Order.PaymentStatus,
            TaxAmount: discountUsage.Order.TaxAmount,
            DiscountAmount: discountUsage.Order.DiscountAmount,
            SubTotal: discountUsage.Order.SubTotal,
            EstimateddeliveryTime: discountUsage.Order.EstimateddeliveryTime,
            ActualDeliveryTime: discountUsage.Order.ActualDeliveryTime,
            CancellationReason: discountUsage.Order.CancellationReason,
            VendorsId: discountUsage.Order.Vendors?.id,
            DeliveryPartnerId: discountUsage.Order.DeliveryPartner?.id,
            DiscountsId: discountUsage.Order.Discounts?.id,            } : null
*/

        };
        return dto;
    };

}
