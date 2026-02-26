
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class UserNotificationCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsString()
    NotificationType: string;
    @IsString()
    Title: string;
    @IsString()
    Message: string;
    @IsString()
    IsRead: boolean;
    @IsString()
    IsPushSent: boolean;

}

export class UserNotificationUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsString()
    NotificationType?: string;
    @IsOptional()
    @IsString()
    Title?: string;
    @IsOptional()
    @IsString()
    Message?: string;
    @IsOptional()
    @IsString()
    IsRead?: boolean;
    @IsOptional()
    @IsString()
    IsPushSent?: boolean;

}

export class UserNotificationSearchParams {
    @IsString()
    name: string;
}

export class ApiResponse<T> {
    Data: T;

    @IsOptional()
    @IsString()
    Message?: string;

    @IsOptional()
    @IsBoolean()
    Success?: boolean;
}
