import { Inventory } from '../typeorm/models/inventory.entity';
import { InventoryResponseDto } from '../../domain.types/inventory.types';

///////////////////////////////////////////////////////////////////////////////////

export class InventoryMapper {

    static toResponseDto = (inventory: Inventory): InventoryResponseDto => {
        if (inventory == null) {
            return null;
        }
        const dto: InventoryResponseDto = {
            id: inventory.id,
                        ChangeType: inventory.ChangeType,
            QuantityChange: inventory.QuantityChange,
            QuantityBefore: inventory.QuantityBefore,
            QuantityAfter: inventory.QuantityAfter,
            ReferenceType: inventory.ReferenceType,
            Notes: inventory.Notes,
            ProductsId: inventory.Products?.id,
            ProductVariantsId: inventory.ProductVariants?.id,
            /*
            Products: inventory.Products? {
            ProductName: inventory.Products.ProductName,
            ProductDescription: inventory.Products.ProductDescription,
            ProductImage: inventory.Products.ProductImage,
            Price: inventory.Products.Price,
            IsAvailable: inventory.Products.IsAvailable,
            ProductType: inventory.Products.ProductType,
            Quantity: inventory.Products.Quantity,
            Weight: inventory.Products.Weight,
            FinalPrice: inventory.Products.FinalPrice,
            ProductcategoriesId: inventory.Products.ProductCategories?.id,
            VendorsId: inventory.Products.Vendors?.id,            } : null,
            ProductVariants: inventory.ProductVariants? {
            VariantName: inventory.ProductVariants.VariantName,
            VariantType: inventory.ProductVariants.VariantType,
            PriceAdjustments: inventory.ProductVariants.PriceAdjustments,
            StockQuantity: inventory.ProductVariants.StockQuantity,
            ProductsId: inventory.ProductVariants.Products?.id,            } : null
*/

        };
        return dto;
    };

}
