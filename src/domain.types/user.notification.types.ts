import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { NotificationType } from './enums/notification.type.enum';


export interface UserNotificationCreateModel {
    UserId: uuid;
    NotificationType: NotificationType;
    Title: string;
    Message: string;
    IsRead: boolean;
    IsPushSent: boolean;
}

export interface UserNotificationUpdateModel {
    UserId?: uuid;
    NotificationType?: NotificationType;
    Title?: string;
    Message?: string;
    IsRead?: boolean;
    IsPushSent?: boolean;
}

export interface UserNotificationResponseDto {
    id: uuid;
    UserId: uuid;
    NotificationType: NotificationType;
    Title: string;
    Message: string;
    IsRead: boolean;
    IsPushSent: boolean;
}

export interface UserNotificationSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    NotificationType?: NotificationType;
    Title?: string;
    Message?: string;
    IsRead?: boolean;
    IsPushSent?: boolean;
}

export interface UserNotificationSearchResults extends BaseSearchResults {
        Items: UserNotificationResponseDto[];

}
