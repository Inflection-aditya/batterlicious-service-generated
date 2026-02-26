
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class DeliveryChargesCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    ServiceType: string;
    @IsNumber()
    MinDistance: number;
    @IsNumber()
    MaxDistance: number;
    @IsNumber()
    BaseCharge: number;
    @IsNumber()
    PerKmCharge: number;

}

export class DeliveryChargesUpdateModel {
    @IsOptional()
    @IsString()
    ServiceType?: string;
    @IsOptional()
    @IsNumber()
    MinDistance?: number;
    @IsOptional()
    @IsNumber()
    MaxDistance?: number;
    @IsOptional()
    @IsNumber()
    BaseCharge?: number;
    @IsOptional()
    @IsNumber()
    PerKmCharge?: number;

}

export class DeliveryChargesSearchParams {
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
