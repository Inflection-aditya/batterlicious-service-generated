import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface VendorsCreateModel {
    BusinessName: string;
    BusinessType: string;
    Description: string;
    Logo: string;
    ContactPhone: string;
    ContactEmail: string;
    OpeningHours: string;
    Rating: number;
UsersAddressId: uuid;
}

export interface VendorsUpdateModel {
    BusinessName?: string;
    BusinessType?: string;
    Description?: string;
    Logo?: string;
    ContactPhone?: string;
    ContactEmail?: string;
    OpeningHours?: string;
    Rating?: number;
UsersAddressId?: uuid;
}

export interface VendorsResponseDto {
    id: uuid;
    BusinessName: string;
    BusinessType: string;
    Description: string;
    Logo: string;
    ContactPhone: string;
    ContactEmail: string;
    OpeningHours: string;
    Rating: number;
UsersAddressId: uuid;
}

export interface VendorsSearchFilters extends BaseSearchFilters {
    BusinessName?: string;
    BusinessType?: string;
    Description?: string;
    Logo?: string;
    ContactPhone?: string;
    ContactEmail?: string;
    OpeningHours?: string;
    Rating?: number;
usersAddressId?: uuid;
}

export interface VendorsSearchResults extends BaseSearchResults {
        Items: VendorsResponseDto[];

}
