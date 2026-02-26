import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface OrderHistoryCreateModel {
    Status: string;
    PreviousStatus: string;
    StatusNote: string;
    UpdatedBy: string;
OrderId: uuid;
}

export interface OrderHistoryUpdateModel {
    Status?: string;
    PreviousStatus?: string;
    StatusNote?: string;
    UpdatedBy?: string;
OrderId?: uuid;
}

export interface OrderHistoryResponseDto {
    id: uuid;
    Status: string;
    PreviousStatus: string;
    StatusNote: string;
    UpdatedBy: string;
OrderId: uuid;
}

export interface OrderHistorySearchFilters extends BaseSearchFilters {
    Status?: string;
    PreviousStatus?: string;
    StatusNote?: string;
    UpdatedBy?: string;
orderId?: uuid;
}

export interface OrderHistorySearchResults extends BaseSearchResults {
        Items: OrderHistoryResponseDto[];

}
