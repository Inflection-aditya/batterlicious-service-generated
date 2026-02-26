import { Discounts } from '../typeorm/models/discounts.entity';
import { DiscountsResponseDto } from '../../domain.types/discounts.types';

///////////////////////////////////////////////////////////////////////////////////

export class DiscountsMapper {

    static toResponseDto = (discounts: Discounts): DiscountsResponseDto => {
        if (discounts == null) {
            return null;
        }
        const dto: DiscountsResponseDto = {
            id: discounts.id,
                        DiscountName: discounts.DiscountName,
            DiscountType: discounts.DiscountType,
            DiscountValue: discounts.DiscountValue,
            MaxDiscountAmount: discounts.MaxDiscountAmount,
            MinPurchaseAmount: discounts.MinPurchaseAmount,
            ApplicableTo: discounts.ApplicableTo,
            CounponCode: discounts.CounponCode,
            UsageLimit: discounts.UsageLimit,
            ValidFrom: discounts.ValidFrom,
            ValidTo: discounts.ValidTo,
            ProductCategoriesId: discounts.ProductCategories?.id,
            ProductsId: discounts.Products?.id,
            VendorsId: discounts.Vendors?.id,
            /*
            ProductCategories: discounts.ProductCategories? {
            CategoryName: discounts.ProductCategories.CategoryName,
            CategoryImage: discounts.ProductCategories.CategoryImage,
            IsActive: discounts.ProductCategories.IsActive,            } : null,
            Products: discounts.Products? {
            ProductName: discounts.Products.ProductName,
            ProductDescription: discounts.Products.ProductDescription,
            ProductImage: discounts.Products.ProductImage,
            Price: discounts.Products.Price,
            IsAvailable: discounts.Products.IsAvailable,
            ProductType: discounts.Products.ProductType,
            Quantity: discounts.Products.Quantity,
            Weight: discounts.Products.Weight,
            FinalPrice: discounts.Products.FinalPrice,
            ProductcategoriesId: discounts.Products.ProductCategories?.id,
            VendorsId: discounts.Products.Vendors?.id,            } : null,
            Vendors: discounts.Vendors? {
            BusinessName: discounts.Vendors.BusinessName,
            BusinessType: discounts.Vendors.BusinessType,
            Description: discounts.Vendors.Description,
            Logo: discounts.Vendors.Logo,
            ContactPhone: discounts.Vendors.ContactPhone,
            ContactEmail: discounts.Vendors.ContactEmail,
            OpeningHours: discounts.Vendors.OpeningHours,
            Rating: discounts.Vendors.Rating,
            UsersAddressId: discounts.Vendors.UsersAddress?.id,            } : null
*/

        };
        return dto;
    };

}
