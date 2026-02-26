import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { OtpPurpose } from './enums/otp.purpose.enum';


export interface OtpVerificationCreateModel {
    Phone: string;
    Otp: string;
    Purpose: OtpPurpose;
    IsVerified: boolean;
    Attempts?: number;
    ExpiresAt: Date;
    VerifiedAt: Date;
}

export interface OtpVerificationUpdateModel {
    Phone?: string;
    Otp?: string;
    Purpose?: OtpPurpose;
    IsVerified?: boolean;
    Attempts?: number;
    ExpiresAt?: Date;
    VerifiedAt?: Date;
}

export interface OtpVerificationResponseDto {
    id: uuid;
    Phone: string;
    Otp: string;
    Purpose: OtpPurpose;
    IsVerified: boolean;
    Attempts?: number;
    ExpiresAt: Date;
    VerifiedAt: Date;
}

export interface OtpVerificationSearchFilters extends BaseSearchFilters {
    Phone?: string;
    Otp?: string;
    Purpose?: OtpPurpose;
    IsVerified?: boolean;
    Attempts?: number;
    ExpiresAt?: Date;
    VerifiedAt?: Date;
}

export interface OtpVerificationSearchResults extends BaseSearchResults {
        Items: OtpVerificationResponseDto[];

}
