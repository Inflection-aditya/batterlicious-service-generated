import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { Inventorytype } from './enums/inventorytype.enum';
import { InventoryReferenceType } from './enums/inventory.reference.type.enum';


export interface InventoryCreateModel {
    ChangeType: Inventorytype;
    QuantityChange: number;
    QuantityBefore: number;
    QuantityAfter: number;
    ReferenceType: InventoryReferenceType;
    Notes: string;
ProductsId: uuid;
ProductVariantsId: uuid;
}

export interface InventoryUpdateModel {
    ChangeType?: Inventorytype;
    QuantityChange?: number;
    QuantityBefore?: number;
    QuantityAfter?: number;
    ReferenceType?: InventoryReferenceType;
    Notes?: string;
ProductsId?: uuid;
ProductVariantsId?: uuid;
}

export interface InventoryResponseDto {
    id: uuid;
    ChangeType: Inventorytype;
    QuantityChange: number;
    QuantityBefore: number;
    QuantityAfter: number;
    ReferenceType: InventoryReferenceType;
    Notes: string;
ProductsId: uuid;
ProductVariantsId: uuid;
}

export interface InventorySearchFilters extends BaseSearchFilters {
    ChangeType?: Inventorytype;
    QuantityChange?: number;
    QuantityBefore?: number;
    QuantityAfter?: number;
    ReferenceType?: InventoryReferenceType;
    Notes?: string;
productsId?: uuid;
productVariantsId?: uuid;
}

export interface InventorySearchResults extends BaseSearchResults {
        Items: InventoryResponseDto[];

}
