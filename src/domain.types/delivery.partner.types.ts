import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface DeliveryPartnerCreateModel {
    PartnerName: string;
    PartnerType: string;
    Phone: string;
    Email: string;
    VehicleType: string;
    VehicleNo: string;
    LicenseNo: string;
    CoverageAreas: string;
    Rating: number;
}

export interface DeliveryPartnerUpdateModel {
    PartnerName?: string;
    PartnerType?: string;
    Phone?: string;
    Email?: string;
    VehicleType?: string;
    VehicleNo?: string;
    LicenseNo?: string;
    CoverageAreas?: string;
    Rating?: number;
}

export interface DeliveryPartnerResponseDto {
    id: uuid;
    PartnerName: string;
    PartnerType: string;
    Phone: string;
    Email: string;
    VehicleType: string;
    VehicleNo: string;
    LicenseNo: string;
    CoverageAreas: string;
    Rating: number;
}

export interface DeliveryPartnerSearchFilters extends BaseSearchFilters {
    PartnerName?: string;
    PartnerType?: string;
    Phone?: string;
    Email?: string;
    VehicleType?: string;
    VehicleNo?: string;
    LicenseNo?: string;
    CoverageAreas?: string;
    Rating?: number;
}

export interface DeliveryPartnerSearchResults extends BaseSearchResults {
        Items: DeliveryPartnerResponseDto[];

}
