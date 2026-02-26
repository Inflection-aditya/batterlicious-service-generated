
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class ProductCategoriesCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    CategoryName: string;
    @IsString()
    CategoryImage: string;
    @IsString()
    IsActive: boolean;

}

export class ProductCategoriesUpdateModel {
    @IsOptional()
    @IsString()
    CategoryName?: string;
    @IsOptional()
    @IsString()
    CategoryImage?: string;
    @IsOptional()
    @IsString()
    IsActive?: boolean;

}

export class ProductCategoriesSearchParams {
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
