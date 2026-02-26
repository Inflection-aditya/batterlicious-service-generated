import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface DiscountUsageCreateModel {
    DiscountAmount: number;
    UsedAt: Date;
DiscountsId: uuid;
OrderId: uuid;
}

export interface DiscountUsageUpdateModel {
    DiscountAmount?: number;
    UsedAt?: Date;
DiscountsId?: uuid;
OrderId?: uuid;
}

export interface DiscountUsageResponseDto {
    id: uuid;
    DiscountAmount: number;
    UsedAt: Date;
DiscountsId: uuid;
OrderId: uuid;
}

export interface DiscountUsageSearchFilters extends BaseSearchFilters {
    DiscountAmount?: number;
    UsedAt?: Date;
discountsId?: uuid;
orderId?: uuid;
}

export interface DiscountUsageSearchResults extends BaseSearchResults {
        Items: DiscountUsageResponseDto[];

}
