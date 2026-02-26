
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class DeliverySlotsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    SlotDate: string;
    @IsString()
    StartTime: string;
    @IsString()
    EndTime: string;
    @IsNumber()
    MaxOrders: number;
    @IsNumber()
    CurrentOrders: number;
    @IsString()
    IsAvailable: boolean;
    @IsString()
    SlotName: string;

}

export class DeliverySlotsUpdateModel {
    @IsOptional()
    @IsString()
    SlotDate?: string;
    @IsOptional()
    @IsString()
    StartTime?: string;
    @IsOptional()
    @IsString()
    EndTime?: string;
    @IsOptional()
    @IsNumber()
    MaxOrders?: number;
    @IsOptional()
    @IsNumber()
    CurrentOrders?: number;
    @IsOptional()
    @IsString()
    IsAvailable?: boolean;
    @IsOptional()
    @IsString()
    SlotName?: string;

}

export class DeliverySlotsSearchParams {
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
