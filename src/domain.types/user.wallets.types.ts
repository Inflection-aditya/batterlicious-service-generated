import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface UserWalletsCreateModel {
    UserId: uuid;
    Balance: number;
}

export interface UserWalletsUpdateModel {
    UserId?: uuid;
    Balance?: number;
}

export interface UserWalletsResponseDto {
    id: uuid;
    UserId: uuid;
    Balance: number;
}

export interface UserWalletsSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    Balance?: number;
}

export interface UserWalletsSearchResults extends BaseSearchResults {
        Items: UserWalletsResponseDto[];

}
