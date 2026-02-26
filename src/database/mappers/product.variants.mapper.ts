import { ProductVariants } from '../typeorm/models/product.variants.entity';
import { ProductVariantsResponseDto } from '../../domain.types/product.variants.types';

///////////////////////////////////////////////////////////////////////////////////

export class ProductVariantsMapper {

    static toResponseDto = (productVariants: ProductVariants): ProductVariantsResponseDto => {
        if (productVariants == null) {
            return null;
        }
        const dto: ProductVariantsResponseDto = {
            id: productVariants.id,
                        VariantName: productVariants.VariantName,
            VariantType: productVariants.VariantType,
            PriceAdjustments: productVariants.PriceAdjustments,
            StockQuantity: productVariants.StockQuantity,
            ProductsId: productVariants.Products?.id,
            /*
            Products: productVariants.Products? {
            ProductName: productVariants.Products.ProductName,
            ProductDescription: productVariants.Products.ProductDescription,
            ProductImage: productVariants.Products.ProductImage,
            Price: productVariants.Products.Price,
            IsAvailable: productVariants.Products.IsAvailable,
            ProductType: productVariants.Products.ProductType,
            Quantity: productVariants.Products.Quantity,
            Weight: productVariants.Products.Weight,
            FinalPrice: productVariants.Products.FinalPrice,
            ProductcategoriesId: productVariants.Products.ProductCategories?.id,
            VendorsId: productVariants.Products.Vendors?.id,            } : null
*/

        };
        return dto;
    };

}
