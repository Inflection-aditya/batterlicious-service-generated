
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class UserSubscriptionCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsString()
    DeliveryTime: string;
    @IsString()
    Status: string;
    @IsString()
    StartDate: string;
    @IsString()
    EndDate: string;
    @IsString()
    SubscriptionName: string;
    @IsNumber()
    TotalAmount: number;

}

export class UserSubscriptionUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsString()
    DeliveryTime?: string;
    @IsOptional()
    @IsString()
    Status?: string;
    @IsOptional()
    @IsString()
    StartDate?: string;
    @IsOptional()
    @IsString()
    EndDate?: string;
    @IsOptional()
    @IsString()
    SubscriptionName?: string;
    @IsOptional()
    @IsNumber()
    TotalAmount?: number;

}

export class UserSubscriptionSearchParams {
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
