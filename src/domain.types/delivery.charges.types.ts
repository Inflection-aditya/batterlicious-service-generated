import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface DeliveryChargesCreateModel {
    ServiceType: string;
    MinDistance: number;
    MaxDistance: number;
    BaseCharge: number;
    PerKmCharge: number;
}

export interface DeliveryChargesUpdateModel {
    ServiceType?: string;
    MinDistance?: number;
    MaxDistance?: number;
    BaseCharge?: number;
    PerKmCharge?: number;
}

export interface DeliveryChargesResponseDto {
    id: uuid;
    ServiceType: string;
    MinDistance: number;
    MaxDistance: number;
    BaseCharge: number;
    PerKmCharge: number;
}

export interface DeliveryChargesSearchFilters extends BaseSearchFilters {
    ServiceType?: string;
    MinDistance?: number;
    MaxDistance?: number;
    BaseCharge?: number;
    PerKmCharge?: number;
}

export interface DeliveryChargesSearchResults extends BaseSearchResults {
        Items: DeliveryChargesResponseDto[];

}
