
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class DeliveryPartnerCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    PartnerName: string;
    @IsString()
    PartnerType: string;
    @IsString()
    Phone: string;
    @IsString()
    Email: string;
    @IsString()
    VehicleType: string;
    @IsString()
    VehicleNo: string;
    @IsString()
    LicenseNo: string;
    @IsString()
    CoverageAreas: string;
    @IsNumber()
    Rating: number;

}

export class DeliveryPartnerUpdateModel {
    @IsOptional()
    @IsString()
    PartnerName?: string;
    @IsOptional()
    @IsString()
    PartnerType?: string;
    @IsOptional()
    @IsString()
    Phone?: string;
    @IsOptional()
    @IsString()
    Email?: string;
    @IsOptional()
    @IsString()
    VehicleType?: string;
    @IsOptional()
    @IsString()
    VehicleNo?: string;
    @IsOptional()
    @IsString()
    LicenseNo?: string;
    @IsOptional()
    @IsString()
    CoverageAreas?: string;
    @IsOptional()
    @IsNumber()
    Rating?: number;

}

export class DeliveryPartnerSearchParams {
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
