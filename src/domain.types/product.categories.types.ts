import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface ProductCategoriesCreateModel {
    CategoryName: string;
    CategoryImage: string;
    IsActive: boolean;
}

export interface ProductCategoriesUpdateModel {
    CategoryName?: string;
    CategoryImage?: string;
    IsActive?: boolean;
}

export interface ProductCategoriesResponseDto {
    id: uuid;
    CategoryName: string;
    CategoryImage: string;
    IsActive: boolean;
}

export interface ProductCategoriesSearchFilters extends BaseSearchFilters {
    CategoryName?: string;
    CategoryImage?: string;
    IsActive?: boolean;
}

export interface ProductCategoriesSearchResults extends BaseSearchResults {
        Items: ProductCategoriesResponseDto[];

}
