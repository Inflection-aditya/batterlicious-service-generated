
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class InventoryCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    ChangeType: string;
    @IsNumber()
    QuantityChange: number;
    @IsNumber()
    QuantityBefore: number;
    @IsNumber()
    QuantityAfter: number;
    @IsString()
    ReferenceType: string;
    @IsString()
    Notes: string;

}

export class InventoryUpdateModel {
    @IsOptional()
    @IsString()
    ChangeType?: string;
    @IsOptional()
    @IsNumber()
    QuantityChange?: number;
    @IsOptional()
    @IsNumber()
    QuantityBefore?: number;
    @IsOptional()
    @IsNumber()
    QuantityAfter?: number;
    @IsOptional()
    @IsString()
    ReferenceType?: string;
    @IsOptional()
    @IsString()
    Notes?: string;

}

export class InventorySearchParams {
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
