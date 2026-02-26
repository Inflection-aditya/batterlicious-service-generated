
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class VendorsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    BusinessName: string;
    @IsString()
    BusinessType: string;
    @IsString()
    Description: string;
    @IsString()
    Logo: string;
    @IsString()
    ContactPhone: string;
    @IsString()
    ContactEmail: string;
    @IsString()
    OpeningHours: string;
    @IsNumber()
    Rating: number;

}

export class VendorsUpdateModel {
    @IsOptional()
    @IsString()
    BusinessName?: string;
    @IsOptional()
    @IsString()
    BusinessType?: string;
    @IsOptional()
    @IsString()
    Description?: string;
    @IsOptional()
    @IsString()
    Logo?: string;
    @IsOptional()
    @IsString()
    ContactPhone?: string;
    @IsOptional()
    @IsString()
    ContactEmail?: string;
    @IsOptional()
    @IsString()
    OpeningHours?: string;
    @IsOptional()
    @IsNumber()
    Rating?: number;

}

export class VendorsSearchParams {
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
