import { UserReviews } from '../typeorm/models/user.reviews.entity';
import { UserReviewsResponseDto } from '../../domain.types/user.reviews.types';

///////////////////////////////////////////////////////////////////////////////////

export class UserReviewsMapper {

    static toResponseDto = (userReviews: UserReviews): UserReviewsResponseDto => {
        if (userReviews == null) {
            return null;
        }
        const dto: UserReviewsResponseDto = {
            id: userReviews.id,
                        UserId: userReviews.UserId,
            ReviewType: userReviews.ReviewType,
            OverallRating: userReviews.OverallRating,
            FoodQualityRating: userReviews.FoodQualityRating,
            PackagingRating: userReviews.PackagingRating,
            ValueRating: userReviews.ValueRating,
            ServiceRating: userReviews.ServiceRating,
            ReviewTitle: userReviews.ReviewTitle,
            ReviewText: userReviews.ReviewText,
            VendorsId: userReviews.Vendors?.id,
            DeliveryPartnerId: userReviews.DeliveryPartner?.id,
            ProductsId: userReviews.Products?.id,
            OrderId: userReviews.Order?.id,
            /*
            Vendors: userReviews.Vendors? {
            BusinessName: userReviews.Vendors.BusinessName,
            BusinessType: userReviews.Vendors.BusinessType,
            Description: userReviews.Vendors.Description,
            Logo: userReviews.Vendors.Logo,
            ContactPhone: userReviews.Vendors.ContactPhone,
            ContactEmail: userReviews.Vendors.ContactEmail,
            OpeningHours: userReviews.Vendors.OpeningHours,
            Rating: userReviews.Vendors.Rating,
            UsersAddressId: userReviews.Vendors.UsersAddress?.id,            } : null,
            DeliveryPartner: userReviews.DeliveryPartner? {
            PartnerName: userReviews.DeliveryPartner.PartnerName,
            PartnerType: userReviews.DeliveryPartner.PartnerType,
            Phone: userReviews.DeliveryPartner.Phone,
            Email: userReviews.DeliveryPartner.Email,
            VehicleType: userReviews.DeliveryPartner.VehicleType,
            VehicleNo: userReviews.DeliveryPartner.VehicleNo,
            LicenseNo: userReviews.DeliveryPartner.LicenseNo,
            CoverageAreas: userReviews.DeliveryPartner.CoverageAreas,
            Rating: userReviews.DeliveryPartner.Rating,            } : null,
            Products: userReviews.Products? {
            ProductName: userReviews.Products.ProductName,
            ProductDescription: userReviews.Products.ProductDescription,
            ProductImage: userReviews.Products.ProductImage,
            Price: userReviews.Products.Price,
            IsAvailable: userReviews.Products.IsAvailable,
            ProductType: userReviews.Products.ProductType,
            Quantity: userReviews.Products.Quantity,
            Weight: userReviews.Products.Weight,
            FinalPrice: userReviews.Products.FinalPrice,
            ProductcategoriesId: userReviews.Products.ProductCategories?.id,
            VendorsId: userReviews.Products.Vendors?.id,            } : null,
            Order: userReviews.Order? {
            UserId: userReviews.Order.UserId,
            OrderNumber: userReviews.Order.OrderNumber,
            DeliveryAddressId: userReviews.Order.DeliveryAddressId,
            OrderStatus: userReviews.Order.OrderStatus,
            PaymentMethod: userReviews.Order.PaymentMethod,
            DeliveryCharges: userReviews.Order.DeliveryCharges,
            TotalAmount: userReviews.Order.TotalAmount,
            PaymentStatus: userReviews.Order.PaymentStatus,
            TaxAmount: userReviews.Order.TaxAmount,
            DiscountAmount: userReviews.Order.DiscountAmount,
            SubTotal: userReviews.Order.SubTotal,
            EstimateddeliveryTime: userReviews.Order.EstimateddeliveryTime,
            ActualDeliveryTime: userReviews.Order.ActualDeliveryTime,
            CancellationReason: userReviews.Order.CancellationReason,
            VendorsId: userReviews.Order.Vendors?.id,
            DeliveryPartnerId: userReviews.Order.DeliveryPartner?.id,
            DiscountsId: userReviews.Order.Discounts?.id,            } : null
*/

        };
        return dto;
    };

}
