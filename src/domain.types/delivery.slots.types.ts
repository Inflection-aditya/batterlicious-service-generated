import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface DeliverySlotsCreateModel {
    SlotDate: Date;
    StartTime: Date;
    EndTime: Date;
    MaxOrders: number;
    CurrentOrders: number;
    IsAvailable: boolean;
    SlotName: string;
}

export interface DeliverySlotsUpdateModel {
    SlotDate?: Date;
    StartTime?: Date;
    EndTime?: Date;
    MaxOrders?: number;
    CurrentOrders?: number;
    IsAvailable?: boolean;
    SlotName?: string;
}

export interface DeliverySlotsResponseDto {
    id: uuid;
    SlotDate: Date;
    StartTime: Date;
    EndTime: Date;
    MaxOrders: number;
    CurrentOrders: number;
    IsAvailable: boolean;
    SlotName: string;
}

export interface DeliverySlotsSearchFilters extends BaseSearchFilters {
    SlotDate?: Date;
    StartTime?: Date;
    EndTime?: Date;
    MaxOrders?: number;
    CurrentOrders?: number;
    IsAvailable?: boolean;
    SlotName?: string;
}

export interface DeliverySlotsSearchResults extends BaseSearchResults {
        Items: DeliverySlotsResponseDto[];

}
