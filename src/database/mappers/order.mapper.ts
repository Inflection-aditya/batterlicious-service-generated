import { Order } from '../typeorm/models/order.entity';
import { OrderResponseDto } from '../../domain.types/order.types';

///////////////////////////////////////////////////////////////////////////////////

export class OrderMapper {

    static toResponseDto = (order: Order): OrderResponseDto => {
        if (order == null) {
            return null;
        }
        const dto: OrderResponseDto = {
            id: order.id,
                        UserId: order.UserId,
            OrderNumber: order.OrderNumber,
            DeliveryAddressId: order.DeliveryAddressId,
            OrderStatus: order.OrderStatus,
            PaymentMethod: order.PaymentMethod,
            DeliveryCharges: order.DeliveryCharges,
            TotalAmount: order.TotalAmount,
            PaymentStatus: order.PaymentStatus,
            TaxAmount: order.TaxAmount,
            DiscountAmount: order.DiscountAmount,
            SubTotal: order.SubTotal,
            EstimateddeliveryTime: order.EstimateddeliveryTime,
            ActualDeliveryTime: order.ActualDeliveryTime,
            CancellationReason: order.CancellationReason,
            VendorsId: order.Vendors?.id,
            DeliveryPartnerId: order.DeliveryPartner?.id,
            DiscountsId: order.Discounts?.id,
            /*
            Vendors: order.Vendors? {
            BusinessName: order.Vendors.BusinessName,
            BusinessType: order.Vendors.BusinessType,
            Description: order.Vendors.Description,
            Logo: order.Vendors.Logo,
            ContactPhone: order.Vendors.ContactPhone,
            ContactEmail: order.Vendors.ContactEmail,
            OpeningHours: order.Vendors.OpeningHours,
            Rating: order.Vendors.Rating,
            UsersAddressId: order.Vendors.UsersAddress?.id,            } : null,
            DeliveryPartner: order.DeliveryPartner? {
            PartnerName: order.DeliveryPartner.PartnerName,
            PartnerType: order.DeliveryPartner.PartnerType,
            Phone: order.DeliveryPartner.Phone,
            Email: order.DeliveryPartner.Email,
            VehicleType: order.DeliveryPartner.VehicleType,
            VehicleNo: order.DeliveryPartner.VehicleNo,
            LicenseNo: order.DeliveryPartner.LicenseNo,
            CoverageAreas: order.DeliveryPartner.CoverageAreas,
            Rating: order.DeliveryPartner.Rating,            } : null,
            Discounts: order.Discounts? {
            DiscountName: order.Discounts.DiscountName,
            DiscountType: order.Discounts.DiscountType,
            DiscountValue: order.Discounts.DiscountValue,
            MaxDiscountAmount: order.Discounts.MaxDiscountAmount,
            MinPurchaseAmount: order.Discounts.MinPurchaseAmount,
            ApplicableTo: order.Discounts.ApplicableTo,
            CounponCode: order.Discounts.CounponCode,
            UsageLimit: order.Discounts.UsageLimit,
            ValidFrom: order.Discounts.ValidFrom,
            ValidTo: order.Discounts.ValidTo,
            ProductCategoriesId: order.Discounts.ProductCategories?.id,
            ProductsId: order.Discounts.Products?.id,
            VendorsId: order.Discounts.Vendors?.id,            } : null
*/

        };
        return dto;
    };

}
