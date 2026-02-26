import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface ProductVariantsCreateModel {
    VariantName: string;
    VariantType: string;
    PriceAdjustments: string;
    StockQuantity: number;
ProductsId: uuid;
}

export interface ProductVariantsUpdateModel {
    VariantName?: string;
    VariantType?: string;
    PriceAdjustments?: string;
    StockQuantity?: number;
ProductsId?: uuid;
}

export interface ProductVariantsResponseDto {
    id: uuid;
    VariantName: string;
    VariantType: string;
    PriceAdjustments: string;
    StockQuantity: number;
ProductsId: uuid;
}

export interface ProductVariantsSearchFilters extends BaseSearchFilters {
    VariantName?: string;
    VariantType?: string;
    PriceAdjustments?: string;
    StockQuantity?: number;
productsId?: uuid;
}

export interface ProductVariantsSearchResults extends BaseSearchResults {
        Items: ProductVariantsResponseDto[];

}
