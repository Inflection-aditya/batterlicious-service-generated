
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class OrderHistoryCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    Status: string;
    @IsString()
    PreviousStatus: string;
    @IsString()
    StatusNote: string;
    @IsString()
    UpdatedBy: string;

}

export class OrderHistoryUpdateModel {
    @IsOptional()
    @IsString()
    Status?: string;
    @IsOptional()
    @IsString()
    PreviousStatus?: string;
    @IsOptional()
    @IsString()
    StatusNote?: string;
    @IsOptional()
    @IsString()
    UpdatedBy?: string;

}

export class OrderHistorySearchParams {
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
