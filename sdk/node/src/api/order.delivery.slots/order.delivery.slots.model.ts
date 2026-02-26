
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class OrderDeliverySlotsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    BookedAt: string;

}

export class OrderDeliverySlotsUpdateModel {
    @IsOptional()
    @IsString()
    BookedAt?: string;

}

export class OrderDeliverySlotsSearchParams {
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
