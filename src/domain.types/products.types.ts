import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface ProductsCreateModel {
    ProductName: string;
    ProductDescription: string;
    ProductImage: string;
    Price: number;
    IsAvailable: boolean;
    ProductType: string;
    Quantity: number;
    Weight: number;
    FinalPrice: number;
ProductcategoriesId: uuid;
VendorsId: uuid;
}

export interface ProductsUpdateModel {
    ProductName?: string;
    ProductDescription?: string;
    ProductImage?: string;
    Price?: number;
    IsAvailable?: boolean;
    ProductType?: string;
    Quantity?: number;
    Weight?: number;
    FinalPrice?: number;
ProductcategoriesId?: uuid;
VendorsId?: uuid;
}

export interface ProductsResponseDto {
    id: uuid;
    ProductName: string;
    ProductDescription: string;
    ProductImage: string;
    Price: number;
    IsAvailable: boolean;
    ProductType: string;
    Quantity: number;
    Weight: number;
    FinalPrice: number;
ProductcategoriesId: uuid;
VendorsId: uuid;
}

export interface ProductsSearchFilters extends BaseSearchFilters {
    ProductName?: string;
    ProductDescription?: string;
    ProductImage?: string;
    Price?: number;
    IsAvailable?: boolean;
    ProductType?: string;
    Quantity?: number;
    Weight?: number;
    FinalPrice?: number;
productcategoriesId?: uuid;
vendorsId?: uuid;
}

export interface ProductsSearchResults extends BaseSearchResults {
        Items: ProductsResponseDto[];

}
