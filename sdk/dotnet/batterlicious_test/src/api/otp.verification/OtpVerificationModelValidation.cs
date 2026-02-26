
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.otp.verification.otp.verificationmodel;

namespace batterlicious_test.src.api.otp.verification.otp.verificationvalidation;
public class OtpVerificationCreateModelValidator : AbstractValidator<OtpVerificationCreateModel>
{
    public OtpVerificationCreateModelValidator()
    {
              RuleFor(x => x.Phone)
         .NotEmpty().WithMessage("Phone is required.")
         .Length(0, 64).WithMessage("Phone must be between 0 and 64 characters.");

      RuleFor(x => x.Otp)
         .NotEmpty().WithMessage("Otp is required.")
         .Length(0, 64).WithMessage("Otp must be between 0 and 64 characters.");

      RuleFor(x => x.Purpose)
         .NotEmpty().WithMessage("Purpose is required.")
         .Length(0, 64).WithMessage("Purpose must be between 0 and 64 characters.");

      RuleFor(x => x.IsVerified)
         .NotEmpty().WithMessage("IsVerified is required.")
         .NotNull().WithMessage("IsVerified must be true or false.");

      RuleFor(x => x.Attempts)
         .NotEmpty().WithMessage("Attempts is required.")
         .Must(x => x >= 0).WithMessage("Attempts must be a valid non-negative number.");

      RuleFor(x => x.ExpiresAt)
         .NotEmpty().WithMessage("ExpiresAt is required.")
         .Must(date => date != default).WithMessage("ExpiresAt must be a valid date.");

      RuleFor(x => x.VerifiedAt)
         .NotEmpty().WithMessage("VerifiedAt is required.")
         .Must(date => date != default).WithMessage("VerifiedAt must be a valid date.");

       
    }
}

public class OtpVerificationUpdateModelValidator : AbstractValidator<OtpVerificationUpdateModel>
{
    public OtpVerificationUpdateModelValidator()
    {
              RuleFor(x => x.Phone)
         .NotEmpty().WithMessage("Phone is required.")
         .Length(0, 64).WithMessage("Phone must be between 0 and 64 characters.");

      RuleFor(x => x.Otp)
         .NotEmpty().WithMessage("Otp is required.")
         .Length(0, 64).WithMessage("Otp must be between 0 and 64 characters.");

      RuleFor(x => x.Purpose)
         .NotEmpty().WithMessage("Purpose is required.")
         .Length(0, 64).WithMessage("Purpose must be between 0 and 64 characters.");

      RuleFor(x => x.IsVerified)
         .NotEmpty().WithMessage("IsVerified is required.")
         .NotNull().WithMessage("IsVerified must be true or false.");

      RuleFor(x => x.Attempts)
         .NotEmpty().WithMessage("Attempts is required.")
         .Must(x => x >= 0).WithMessage("Attempts must be a valid non-negative number.");

      RuleFor(x => x.ExpiresAt)
         .NotEmpty().WithMessage("ExpiresAt is required.")
         .Must(date => date != default).WithMessage("ExpiresAt must be a valid date.");

      RuleFor(x => x.VerifiedAt)
         .NotEmpty().WithMessage("VerifiedAt is required.")
         .Must(date => date != default).WithMessage("VerifiedAt must be a valid date.");

       
    }
}

public class OtpVerificationSearchFiltersValidator : AbstractValidator<OtpVerificationSearchFilters>
{
    public OtpVerificationSearchFiltersValidator()
    {
                RuleFor(x => x.Phone)
           .NotEmpty().WithMessage("Phone is required.")
           .Length(0, 64).WithMessage("Phone must be between 0 and 64 characters.");

        RuleFor(x => x.Otp)
           .NotEmpty().WithMessage("Otp is required.")
           .Length(0, 64).WithMessage("Otp must be between 0 and 64 characters.");

        RuleFor(x => x.Purpose)
           .NotEmpty().WithMessage("Purpose is required.")
           .Length(0, 64).WithMessage("Purpose must be between 0 and 64 characters.");

        RuleFor(x => x.IsVerified)
           .NotEmpty().WithMessage("IsVerified is required.")
           .NotNull().WithMessage("IsVerified must be true or false.");

        RuleFor(x => x.Attempts)
           .NotEmpty().WithMessage("Attempts is required.")
           .Must(x => x >= 0).WithMessage("Attempts must be a valid non-negative number.");

        RuleFor(x => x.ExpiresAt)
           .NotEmpty().WithMessage("ExpiresAt is required.")
           .Must(date => date != default).WithMessage("ExpiresAt must be a valid date.");

        RuleFor(x => x.VerifiedAt)
           .NotEmpty().WithMessage("VerifiedAt is required.")
           .Must(date => date != default).WithMessage("VerifiedAt must be a valid date.");


    }
}

public class ApiResponseValidator : AbstractValidator<ApiResponse>
{
    public ApiResponseValidator()
    {
        RuleFor(x => x.Data)
            .NotNull().WithMessage("Data is required.");

        RuleFor(x => x.Message)
            .MaximumLength(500).WithMessage("Message cannot exceed 500 characters.")
            .When(x => x.Message != null);

        RuleFor(x => x.Success)
            .NotNull().WithMessage("Success flag is required.");
    }
}
