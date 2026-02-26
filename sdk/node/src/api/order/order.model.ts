
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class OrderCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsString()
    OrderNumber: string;
    @IsString()
    DeliveryAddressId: string;
    @IsString()
    OrderStatus: string;
    @IsString()
    PaymentMethod: string;
    @IsNumber()
    DeliveryCharges: number;
    @IsNumber()
    TotalAmount: number;
    @IsString()
    PaymentStatus: string;
    @IsNumber()
    TaxAmount: number;
    @IsNumber()
    DiscountAmount: number;
    @IsNumber()
    SubTotal: number;
    @IsString()
    EstimateddeliveryTime: string;
    @IsString()
    ActualDeliveryTime: string;
    @IsString()
    CancellationReason: string;

}

export class OrderUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsString()
    OrderNumber?: string;
    @IsOptional()
    @IsString()
    DeliveryAddressId?: string;
    @IsOptional()
    @IsString()
    OrderStatus?: string;
    @IsOptional()
    @IsString()
    PaymentMethod?: string;
    @IsOptional()
    @IsNumber()
    DeliveryCharges?: number;
    @IsOptional()
    @IsNumber()
    TotalAmount?: number;
    @IsOptional()
    @IsString()
    PaymentStatus?: string;
    @IsOptional()
    @IsNumber()
    TaxAmount?: number;
    @IsOptional()
    @IsNumber()
    DiscountAmount?: number;
    @IsOptional()
    @IsNumber()
    SubTotal?: number;
    @IsOptional()
    @IsString()
    EstimateddeliveryTime?: string;
    @IsOptional()
    @IsString()
    ActualDeliveryTime?: string;
    @IsOptional()
    @IsString()
    CancellationReason?: string;

}

export class OrderSearchParams {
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
