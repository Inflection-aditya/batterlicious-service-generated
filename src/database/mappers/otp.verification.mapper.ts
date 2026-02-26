import { OtpVerification } from '../typeorm/models/otp.verification.entity';
import { OtpVerificationResponseDto } from '../../domain.types/otp.verification.types';

///////////////////////////////////////////////////////////////////////////////////

export class OtpVerificationMapper {

    static toResponseDto = (otpVerification: OtpVerification): OtpVerificationResponseDto => {
        if (otpVerification == null) {
            return null;
        }
        const dto: OtpVerificationResponseDto = {
            id: otpVerification.id,
                        Phone: otpVerification.Phone,
            Otp: otpVerification.Otp,
            Purpose: otpVerification.Purpose,
            IsVerified: otpVerification.IsVerified,
            Attempts: otpVerification.Attempts,
            ExpiresAt: otpVerification.ExpiresAt,
            VerifiedAt: otpVerification.VerifiedAt,
            
        };
        return dto;
    };

}
