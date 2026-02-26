
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class ShoppingcartCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsNumber()
    Quantity: number;
    @IsNumber()
    UnitPrice: number;
    @IsString()
    SpecialInstructions: string;
    @IsString()
    AddedAt: string;

}

export class ShoppingcartUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsNumber()
    Quantity?: number;
    @IsOptional()
    @IsNumber()
    UnitPrice?: number;
    @IsOptional()
    @IsString()
    SpecialInstructions?: string;
    @IsOptional()
    @IsString()
    AddedAt?: string;

}

export class ShoppingcartSearchParams {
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
