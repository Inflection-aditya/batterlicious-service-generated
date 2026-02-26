import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { PaymentMethod } from './enums/payment.method.enum';


export interface PaymentMethodsCreateModel {
    UserId: uuid;
    MethodType: PaymentMethod;
    MethodName: string;
    IsDefualt: boolean;
    IsActive: boolean;
}

export interface PaymentMethodsUpdateModel {
    UserId?: uuid;
    MethodType?: PaymentMethod;
    MethodName?: string;
    IsDefualt?: boolean;
    IsActive?: boolean;
}

export interface PaymentMethodsResponseDto {
    id: uuid;
    UserId: uuid;
    MethodType: PaymentMethod;
    MethodName: string;
    IsDefualt: boolean;
    IsActive: boolean;
}

export interface PaymentMethodsSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    MethodType?: PaymentMethod;
    MethodName?: string;
    IsDefualt?: boolean;
    IsActive?: boolean;
}

export interface PaymentMethodsSearchResults extends BaseSearchResults {
        Items: PaymentMethodsResponseDto[];

}
