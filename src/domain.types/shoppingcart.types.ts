import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface ShoppingcartCreateModel {
    UserId: uuid;
    Quantity: number;
    UnitPrice: number;
    SpecialInstructions: string;
    AddedAt: Date;
ProductsId: uuid;
VendorsId: uuid;
ProductVariantsId: uuid;
}

export interface ShoppingcartUpdateModel {
    UserId?: uuid;
    Quantity?: number;
    UnitPrice?: number;
    SpecialInstructions?: string;
    AddedAt?: Date;
ProductsId?: uuid;
VendorsId?: uuid;
ProductVariantsId?: uuid;
}

export interface ShoppingcartResponseDto {
    id: uuid;
    UserId: uuid;
    Quantity: number;
    UnitPrice: number;
    SpecialInstructions: string;
    AddedAt: Date;
ProductsId: uuid;
VendorsId: uuid;
ProductVariantsId: uuid;
}

export interface ShoppingcartSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    Quantity?: number;
    UnitPrice?: number;
    SpecialInstructions?: string;
    AddedAt?: Date;
productsId?: uuid;
vendorsId?: uuid;
productVariantsId?: uuid;
}

export interface ShoppingcartSearchResults extends BaseSearchResults {
        Items: ShoppingcartResponseDto[];

}
