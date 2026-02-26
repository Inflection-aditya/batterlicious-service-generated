import { Shoppingcart } from '../typeorm/models/shoppingcart.entity';
import { ShoppingcartResponseDto } from '../../domain.types/shoppingcart.types';

///////////////////////////////////////////////////////////////////////////////////

export class ShoppingcartMapper {

    static toResponseDto = (shoppingcart: Shoppingcart): ShoppingcartResponseDto => {
        if (shoppingcart == null) {
            return null;
        }
        const dto: ShoppingcartResponseDto = {
            id: shoppingcart.id,
                        UserId: shoppingcart.UserId,
            Quantity: shoppingcart.Quantity,
            UnitPrice: shoppingcart.UnitPrice,
            SpecialInstructions: shoppingcart.SpecialInstructions,
            AddedAt: shoppingcart.AddedAt,
            ProductsId: shoppingcart.Products?.id,
            VendorsId: shoppingcart.Vendors?.id,
            ProductVariantsId: shoppingcart.ProductVariants?.id,
            /*
            Products: shoppingcart.Products? {
            ProductName: shoppingcart.Products.ProductName,
            ProductDescription: shoppingcart.Products.ProductDescription,
            ProductImage: shoppingcart.Products.ProductImage,
            Price: shoppingcart.Products.Price,
            IsAvailable: shoppingcart.Products.IsAvailable,
            ProductType: shoppingcart.Products.ProductType,
            Quantity: shoppingcart.Products.Quantity,
            Weight: shoppingcart.Products.Weight,
            FinalPrice: shoppingcart.Products.FinalPrice,
            ProductcategoriesId: shoppingcart.Products.ProductCategories?.id,
            VendorsId: shoppingcart.Products.Vendors?.id,            } : null,
            Vendors: shoppingcart.Vendors? {
            BusinessName: shoppingcart.Vendors.BusinessName,
            BusinessType: shoppingcart.Vendors.BusinessType,
            Description: shoppingcart.Vendors.Description,
            Logo: shoppingcart.Vendors.Logo,
            ContactPhone: shoppingcart.Vendors.ContactPhone,
            ContactEmail: shoppingcart.Vendors.ContactEmail,
            OpeningHours: shoppingcart.Vendors.OpeningHours,
            Rating: shoppingcart.Vendors.Rating,
            UsersAddressId: shoppingcart.Vendors.UsersAddress?.id,            } : null,
            ProductVariants: shoppingcart.ProductVariants? {
            VariantName: shoppingcart.ProductVariants.VariantName,
            VariantType: shoppingcart.ProductVariants.VariantType,
            PriceAdjustments: shoppingcart.ProductVariants.PriceAdjustments,
            StockQuantity: shoppingcart.ProductVariants.StockQuantity,
            ProductsId: shoppingcart.ProductVariants.Products?.id,            } : null
*/

        };
        return dto;
    };

}
