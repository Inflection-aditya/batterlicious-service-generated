
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class DiscountsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    DiscountName: string;
    @IsString()
    DiscountType: string;
    @IsNumber()
    DiscountValue: number;
    @IsNumber()
    MaxDiscountAmount: number;
    @IsNumber()
    MinPurchaseAmount: number;
    @IsString()
    ApplicableTo: string;
    @IsString()
    CounponCode: string;
    @IsNumber()
    UsageLimit: number;
    @IsString()
    ValidFrom: string;
    @IsString()
    ValidTo: string;

}

export class DiscountsUpdateModel {
    @IsOptional()
    @IsString()
    DiscountName?: string;
    @IsOptional()
    @IsString()
    DiscountType?: string;
    @IsOptional()
    @IsNumber()
    DiscountValue?: number;
    @IsOptional()
    @IsNumber()
    MaxDiscountAmount?: number;
    @IsOptional()
    @IsNumber()
    MinPurchaseAmount?: number;
    @IsOptional()
    @IsString()
    ApplicableTo?: string;
    @IsOptional()
    @IsString()
    CounponCode?: string;
    @IsOptional()
    @IsNumber()
    UsageLimit?: number;
    @IsOptional()
    @IsString()
    ValidFrom?: string;
    @IsOptional()
    @IsString()
    ValidTo?: string;

}

export class DiscountsSearchParams {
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
