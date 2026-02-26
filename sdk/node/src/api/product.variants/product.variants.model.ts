
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class ProductVariantsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    VariantName: string;
    @IsString()
    VariantType: string;
    @IsString()
    PriceAdjustments: string;
    @IsNumber()
    StockQuantity: number;

}

export class ProductVariantsUpdateModel {
    @IsOptional()
    @IsString()
    VariantName?: string;
    @IsOptional()
    @IsString()
    VariantType?: string;
    @IsOptional()
    @IsString()
    PriceAdjustments?: string;
    @IsOptional()
    @IsNumber()
    StockQuantity?: number;

}

export class ProductVariantsSearchParams {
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
