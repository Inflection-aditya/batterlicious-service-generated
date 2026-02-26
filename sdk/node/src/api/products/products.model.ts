
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class ProductsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    ProductName: string;
    @IsString()
    ProductDescription: string;
    @IsString()
    ProductImage: string;
    @IsNumber()
    Price: number;
    @IsString()
    IsAvailable: boolean;
    @IsString()
    ProductType: string;
    @IsNumber()
    Quantity: number;
    @IsNumber()
    Weight: number;
    @IsNumber()
    FinalPrice: number;

}

export class ProductsUpdateModel {
    @IsOptional()
    @IsString()
    ProductName?: string;
    @IsOptional()
    @IsString()
    ProductDescription?: string;
    @IsOptional()
    @IsString()
    ProductImage?: string;
    @IsOptional()
    @IsNumber()
    Price?: number;
    @IsOptional()
    @IsString()
    IsAvailable?: boolean;
    @IsOptional()
    @IsString()
    ProductType?: string;
    @IsOptional()
    @IsNumber()
    Quantity?: number;
    @IsOptional()
    @IsNumber()
    Weight?: number;
    @IsOptional()
    @IsNumber()
    FinalPrice?: number;

}

export class ProductsSearchParams {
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
