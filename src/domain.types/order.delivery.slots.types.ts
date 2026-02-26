import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface OrderDeliverySlotsCreateModel {
    BookedAt: Date;
DeliverySlotsId: uuid;
}

export interface OrderDeliverySlotsUpdateModel {
    BookedAt?: Date;
DeliverySlotsId?: uuid;
}

export interface OrderDeliverySlotsResponseDto {
    id: uuid;
    BookedAt: Date;
DeliverySlotsId: uuid;
}

export interface OrderDeliverySlotsSearchFilters extends BaseSearchFilters {
    BookedAt?: Date;
deliverySlotsId?: uuid;
}

export interface OrderDeliverySlotsSearchResults extends BaseSearchResults {
        Items: OrderDeliverySlotsResponseDto[];

}
