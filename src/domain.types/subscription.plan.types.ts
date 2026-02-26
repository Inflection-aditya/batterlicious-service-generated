import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface SubscriptionPlanCreateModel {
    PlanName: string;
    Description: string;
    Duration: number;
    PricePerDay: number;
    TotalPrice: number;
}

export interface SubscriptionPlanUpdateModel {
    PlanName?: string;
    Description?: string;
    Duration?: number;
    PricePerDay?: number;
    TotalPrice?: number;
}

export interface SubscriptionPlanResponseDto {
    id: uuid;
    PlanName: string;
    Description: string;
    Duration: number;
    PricePerDay: number;
    TotalPrice: number;
}

export interface SubscriptionPlanSearchFilters extends BaseSearchFilters {
    PlanName?: string;
    Description?: string;
    Duration?: number;
    PricePerDay?: number;
    TotalPrice?: number;
}

export interface SubscriptionPlanSearchResults extends BaseSearchResults {
        Items: SubscriptionPlanResponseDto[];

}
