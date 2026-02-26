import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { Status } from './enums/status.enum';


export interface UserSubscriptionCreateModel {
    UserId: uuid;
    DeliveryTime: Date;
    Status: Status;
    StartDate: Date;
    EndDate: string;
    SubscriptionName: string;
    TotalAmount: number;
UsersAddressId: uuid;
SubscriptionPlanId: uuid;
}

export interface UserSubscriptionUpdateModel {
    UserId?: uuid;
    DeliveryTime?: Date;
    Status?: Status;
    StartDate?: Date;
    EndDate?: string;
    SubscriptionName?: string;
    TotalAmount?: number;
UsersAddressId?: uuid;
SubscriptionPlanId?: uuid;
}

export interface UserSubscriptionResponseDto {
    id: uuid;
    UserId: uuid;
    DeliveryTime: Date;
    Status: Status;
    StartDate: Date;
    EndDate: string;
    SubscriptionName: string;
    TotalAmount: number;
UsersAddressId: uuid;
SubscriptionPlanId: uuid;
}

export interface UserSubscriptionSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    DeliveryTime?: Date;
    Status?: Status;
    StartDate?: Date;
    EndDate?: string;
    SubscriptionName?: string;
    TotalAmount?: number;
usersAddressId?: uuid;
subscriptionPlanId?: uuid;
}

export interface UserSubscriptionSearchResults extends BaseSearchResults {
        Items: UserSubscriptionResponseDto[];

}
