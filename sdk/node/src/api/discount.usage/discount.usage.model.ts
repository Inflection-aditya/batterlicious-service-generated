
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class DiscountUsageCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsNumber()
    DiscountAmount: number;
    @IsString()
    UsedAt: string;

}

export class DiscountUsageUpdateModel {
    @IsOptional()
    @IsNumber()
    DiscountAmount?: number;
    @IsOptional()
    @IsString()
    UsedAt?: string;

}

export class DiscountUsageSearchParams {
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
