import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { AddressType } from './enums/address.type.enum';


export interface UsersAddressCreateModel {
    UserId: uuid;
    AddressType: AddressType;
    AddressLine1: string;
    City: string;
    PostalCode: string;
    IsDefault: boolean;
    AddressLine2: string;
    State: string;
}

export interface UsersAddressUpdateModel {
    UserId?: uuid;
    AddressType?: AddressType;
    AddressLine1?: string;
    City?: string;
    PostalCode?: string;
    IsDefault?: boolean;
    AddressLine2?: string;
    State?: string;
}

export interface UsersAddressResponseDto {
    id: uuid;
    UserId: uuid;
    AddressType: AddressType;
    AddressLine1: string;
    City: string;
    PostalCode: string;
    IsDefault: boolean;
    AddressLine2: string;
    State: string;
}

export interface UsersAddressSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    AddressType?: AddressType;
    AddressLine1?: string;
    City?: string;
    PostalCode?: string;
    IsDefault?: boolean;
    AddressLine2?: string;
    State?: string;
}

export interface UsersAddressSearchResults extends BaseSearchResults {
        Items: UsersAddressResponseDto[];

}
