
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class SubscriptionPlanCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    PlanName: string;
    @IsString()
    Description: string;
    @IsNumber()
    Duration: number;
    @IsNumber()
    PricePerDay: number;
    @IsNumber()
    TotalPrice: number;

}

export class SubscriptionPlanUpdateModel {
    @IsOptional()
    @IsString()
    PlanName?: string;
    @IsOptional()
    @IsString()
    Description?: string;
    @IsOptional()
    @IsNumber()
    Duration?: number;
    @IsOptional()
    @IsNumber()
    PricePerDay?: number;
    @IsOptional()
    @IsNumber()
    TotalPrice?: number;

}

export class SubscriptionPlanSearchParams {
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
