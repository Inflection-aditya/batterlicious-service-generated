
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class OrderItemsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsNumber()
    Quantity: number;
    @IsNumber()
    UnitPrice: number;
    @IsNumber()
    TotalPrice: number;
    @IsString()
    ItemName: string;

}

export class OrderItemsUpdateModel {
    @IsOptional()
    @IsNumber()
    Quantity?: number;
    @IsOptional()
    @IsNumber()
    UnitPrice?: number;
    @IsOptional()
    @IsNumber()
    TotalPrice?: number;
    @IsOptional()
    @IsString()
    ItemName?: string;

}

export class OrderItemsSearchParams {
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
