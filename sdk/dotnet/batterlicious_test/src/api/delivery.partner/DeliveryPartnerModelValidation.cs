
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.delivery.partner.delivery.partnermodel;

namespace batterlicious_test.src.api.delivery.partner.delivery.partnervalidation;
public class DeliveryPartnerCreateModelValidator : AbstractValidator<DeliveryPartnerCreateModel>
{
    public DeliveryPartnerCreateModelValidator()
    {
              RuleFor(x => x.PartnerName)
         .NotEmpty().WithMessage("PartnerName is required.")
         .Length(0, 64).WithMessage("PartnerName must be between 0 and 64 characters.");

      RuleFor(x => x.PartnerType)
         .NotEmpty().WithMessage("PartnerType is required.")
         .Length(0, 64).WithMessage("PartnerType must be between 0 and 64 characters.");

      RuleFor(x => x.Phone)
         .NotEmpty().WithMessage("Phone is required.")
         .Length(0, 64).WithMessage("Phone must be between 0 and 64 characters.");

      RuleFor(x => x.Email)
         .NotEmpty().WithMessage("Email is required.")
         .Length(0, 64).WithMessage("Email must be between 0 and 64 characters.");

      RuleFor(x => x.VehicleType)
         .NotEmpty().WithMessage("VehicleType is required.")
         .Length(0, 64).WithMessage("VehicleType must be between 0 and 64 characters.");

      RuleFor(x => x.VehicleNo)
         .NotEmpty().WithMessage("VehicleNo is required.")
         .Length(0, 64).WithMessage("VehicleNo must be between 0 and 64 characters.");

      RuleFor(x => x.LicenseNo)
         .NotEmpty().WithMessage("LicenseNo is required.")
         .Length(0, 64).WithMessage("LicenseNo must be between 0 and 64 characters.");

      RuleFor(x => x.CoverageAreas)
         .NotEmpty().WithMessage("CoverageAreas is required.")
         .Length(0, 64).WithMessage("CoverageAreas must be between 0 and 64 characters.");

      RuleFor(x => x.Rating)
         .NotEmpty().WithMessage("Rating is required.")
         .Must(x => x >= 0).WithMessage("Rating must be a valid non-negative number.");

       
    }
}

public class DeliveryPartnerUpdateModelValidator : AbstractValidator<DeliveryPartnerUpdateModel>
{
    public DeliveryPartnerUpdateModelValidator()
    {
              RuleFor(x => x.PartnerName)
         .NotEmpty().WithMessage("PartnerName is required.")
         .Length(0, 64).WithMessage("PartnerName must be between 0 and 64 characters.");

      RuleFor(x => x.PartnerType)
         .NotEmpty().WithMessage("PartnerType is required.")
         .Length(0, 64).WithMessage("PartnerType must be between 0 and 64 characters.");

      RuleFor(x => x.Phone)
         .NotEmpty().WithMessage("Phone is required.")
         .Length(0, 64).WithMessage("Phone must be between 0 and 64 characters.");

      RuleFor(x => x.Email)
         .NotEmpty().WithMessage("Email is required.")
         .Length(0, 64).WithMessage("Email must be between 0 and 64 characters.");

      RuleFor(x => x.VehicleType)
         .NotEmpty().WithMessage("VehicleType is required.")
         .Length(0, 64).WithMessage("VehicleType must be between 0 and 64 characters.");

      RuleFor(x => x.VehicleNo)
         .NotEmpty().WithMessage("VehicleNo is required.")
         .Length(0, 64).WithMessage("VehicleNo must be between 0 and 64 characters.");

      RuleFor(x => x.LicenseNo)
         .NotEmpty().WithMessage("LicenseNo is required.")
         .Length(0, 64).WithMessage("LicenseNo must be between 0 and 64 characters.");

      RuleFor(x => x.CoverageAreas)
         .NotEmpty().WithMessage("CoverageAreas is required.")
         .Length(0, 64).WithMessage("CoverageAreas must be between 0 and 64 characters.");

      RuleFor(x => x.Rating)
         .NotEmpty().WithMessage("Rating is required.")
         .Must(x => x >= 0).WithMessage("Rating must be a valid non-negative number.");

       
    }
}

public class DeliveryPartnerSearchFiltersValidator : AbstractValidator<DeliveryPartnerSearchFilters>
{
    public DeliveryPartnerSearchFiltersValidator()
    {
                RuleFor(x => x.PartnerName)
           .NotEmpty().WithMessage("PartnerName is required.")
           .Length(0, 64).WithMessage("PartnerName must be between 0 and 64 characters.");

        RuleFor(x => x.PartnerType)
           .NotEmpty().WithMessage("PartnerType is required.")
           .Length(0, 64).WithMessage("PartnerType must be between 0 and 64 characters.");

        RuleFor(x => x.Phone)
           .NotEmpty().WithMessage("Phone is required.")
           .Length(0, 64).WithMessage("Phone must be between 0 and 64 characters.");

        RuleFor(x => x.Email)
           .NotEmpty().WithMessage("Email is required.")
           .Length(0, 64).WithMessage("Email must be between 0 and 64 characters.");

        RuleFor(x => x.VehicleType)
           .NotEmpty().WithMessage("VehicleType is required.")
           .Length(0, 64).WithMessage("VehicleType must be between 0 and 64 characters.");

        RuleFor(x => x.VehicleNo)
           .NotEmpty().WithMessage("VehicleNo is required.")
           .Length(0, 64).WithMessage("VehicleNo must be between 0 and 64 characters.");

        RuleFor(x => x.LicenseNo)
           .NotEmpty().WithMessage("LicenseNo is required.")
           .Length(0, 64).WithMessage("LicenseNo must be between 0 and 64 characters.");

        RuleFor(x => x.CoverageAreas)
           .NotEmpty().WithMessage("CoverageAreas is required.")
           .Length(0, 64).WithMessage("CoverageAreas must be between 0 and 64 characters.");

        RuleFor(x => x.Rating)
           .NotEmpty().WithMessage("Rating is required.")
           .Must(x => x >= 0).WithMessage("Rating must be a valid non-negative number.");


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
