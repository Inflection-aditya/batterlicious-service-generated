import { Products } from '../typeorm/models/products.entity';
import { ProductsResponseDto } from '../../domain.types/products.types';

///////////////////////////////////////////////////////////////////////////////////

export class ProductsMapper {

    static toResponseDto = (products: Products): ProductsResponseDto => {
        if (products == null) {
            return null;
        }
        const dto: ProductsResponseDto = {
            id: products.id,
                        ProductName: products.ProductName,
            ProductDescription: products.ProductDescription,
            ProductImage: products.ProductImage,
            Price: products.Price,
            IsAvailable: products.IsAvailable,
            ProductType: products.ProductType,
            Quantity: products.Quantity,
            Weight: products.Weight,
            FinalPrice: products.FinalPrice,
            ProductcategoriesId: products.ProductCategories?.id,
            VendorsId: products.Vendors?.id,
            /*
            ProductCategories: products.ProductCategories? {
            CategoryName: products.ProductCategories.CategoryName,
            CategoryImage: products.ProductCategories.CategoryImage,
            IsActive: products.ProductCategories.IsActive,            } : null,
            Vendors: products.Vendors? {
            BusinessName: products.Vendors.BusinessName,
            BusinessType: products.Vendors.BusinessType,
            Description: products.Vendors.Description,
            Logo: products.Vendors.Logo,
            ContactPhone: products.Vendors.ContactPhone,
            ContactEmail: products.Vendors.ContactEmail,
            OpeningHours: products.Vendors.OpeningHours,
            Rating: products.Vendors.Rating,
            UsersAddressId: products.Vendors.UsersAddress?.id,            } : null
*/

        };
        return dto;
    };

}
