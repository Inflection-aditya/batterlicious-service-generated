import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface OrderItemsCreateModel {
    Quantity: number;
    UnitPrice: number;
    TotalPrice: number;
    ItemName: string;
OrderId: uuid;
ProductsId: uuid;
ProductVariantsId: uuid;
}

export interface OrderItemsUpdateModel {
    Quantity?: number;
    UnitPrice?: number;
    TotalPrice?: number;
    ItemName?: string;
OrderId?: uuid;
ProductsId?: uuid;
ProductVariantsId?: uuid;
}

export interface OrderItemsResponseDto {
    id: uuid;
    Quantity: number;
    UnitPrice: number;
    TotalPrice: number;
    ItemName: string;
OrderId: uuid;
ProductsId: uuid;
ProductVariantsId: uuid;
}

export interface OrderItemsSearchFilters extends BaseSearchFilters {
    Quantity?: number;
    UnitPrice?: number;
    TotalPrice?: number;
    ItemName?: string;
orderId?: uuid;
productsId?: uuid;
productVariantsId?: uuid;
}

export interface OrderItemsSearchResults extends BaseSearchResults {
        Items: OrderItemsResponseDto[];

}
