import { ProductCategories } from '../typeorm/models/product.categories.entity';
import { ProductCategoriesResponseDto } from '../../domain.types/product.categories.types';

///////////////////////////////////////////////////////////////////////////////////

export class ProductCategoriesMapper {

    static toResponseDto = (productCategories: ProductCategories): ProductCategoriesResponseDto => {
        if (productCategories == null) {
            return null;
        }
        const dto: ProductCategoriesResponseDto = {
            id: productCategories.id,
                        CategoryName: productCategories.CategoryName,
            CategoryImage: productCategories.CategoryImage,
            IsActive: productCategories.IsActive,
            
        };
        return dto;
    };

}
