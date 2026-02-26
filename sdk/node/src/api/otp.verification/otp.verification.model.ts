
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class OtpVerificationCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    Phone: string;
    @IsString()
    Otp: string;
    @IsString()
    Purpose: string;
    @IsString()
    IsVerified: boolean;
    @IsNumber()
    Attempts: number;
    @IsString()
    ExpiresAt: string;
    @IsString()
    VerifiedAt: string;

}

export class OtpVerificationUpdateModel {
    @IsOptional()
    @IsString()
    Phone?: string;
    @IsOptional()
    @IsString()
    Otp?: string;
    @IsOptional()
    @IsString()
    Purpose?: string;
    @IsOptional()
    @IsString()
    IsVerified?: boolean;
    @IsOptional()
    @IsNumber()
    Attempts?: number;
    @IsOptional()
    @IsString()
    ExpiresAt?: string;
    @IsOptional()
    @IsString()
    VerifiedAt?: string;

}

export class OtpVerificationSearchParams {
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
