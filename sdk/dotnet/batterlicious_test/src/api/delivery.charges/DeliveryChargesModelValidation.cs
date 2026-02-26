
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.delivery.charges.delivery.chargesmodel;

namespace batterlicious_test.src.api.delivery.charges.delivery.chargesvalidation;
public class DeliveryChargesCreateModelValidator : AbstractValidator<DeliveryChargesCreateModel>
{
    public DeliveryChargesCreateModelValidator()
    {
              RuleFor(x => x.ServiceType)
         .NotEmpty().WithMessage("ServiceType is required.")
         .Length(0, 64).WithMessage("ServiceType must be between 0 and 64 characters.");

      RuleFor(x => x.MinDistance)
         .NotEmpty().WithMessage("MinDistance is required.")
         .Must(x => x >= 0).WithMessage("MinDistance must be a valid non-negative number.");

      RuleFor(x => x.MaxDistance)
         .NotEmpty().WithMessage("MaxDistance is required.")
         .Must(x => x >= 0).WithMessage("MaxDistance must be a valid non-negative number.");

      RuleFor(x => x.BaseCharge)
         .NotEmpty().WithMessage("BaseCharge is required.")
         .Must(x => x >= 0).WithMessage("BaseCharge must be a valid non-negative decimal number.");

      RuleFor(x => x.PerKmCharge)
         .NotEmpty().WithMessage("PerKmCharge is required.")
         .Must(x => x >= 0).WithMessage("PerKmCharge must be a valid non-negative decimal number.");

       
    }
}

public class DeliveryChargesUpdateModelValidator : AbstractValidator<DeliveryChargesUpdateModel>
{
    public DeliveryChargesUpdateModelValidator()
    {
              RuleFor(x => x.ServiceType)
         .NotEmpty().WithMessage("ServiceType is required.")
         .Length(0, 64).WithMessage("ServiceType must be between 0 and 64 characters.");

      RuleFor(x => x.MinDistance)
         .NotEmpty().WithMessage("MinDistance is required.")
         .Must(x => x >= 0).WithMessage("MinDistance must be a valid non-negative number.");

      RuleFor(x => x.MaxDistance)
         .NotEmpty().WithMessage("MaxDistance is required.")
         .Must(x => x >= 0).WithMessage("MaxDistance must be a valid non-negative number.");

      RuleFor(x => x.BaseCharge)
         .NotEmpty().WithMessage("BaseCharge is required.")
         .Must(x => x >= 0).WithMessage("BaseCharge must be a valid non-negative decimal number.");

      RuleFor(x => x.PerKmCharge)
         .NotEmpty().WithMessage("PerKmCharge is required.")
         .Must(x => x >= 0).WithMessage("PerKmCharge must be a valid non-negative decimal number.");

       
    }
}

public class DeliveryChargesSearchFiltersValidator : AbstractValidator<DeliveryChargesSearchFilters>
{
    public DeliveryChargesSearchFiltersValidator()
    {
                RuleFor(x => x.ServiceType)
           .NotEmpty().WithMessage("ServiceType is required.")
           .Length(0, 64).WithMessage("ServiceType must be between 0 and 64 characters.");

        RuleFor(x => x.MinDistance)
           .NotEmpty().WithMessage("MinDistance is required.")
           .Must(x => x >= 0).WithMessage("MinDistance must be a valid non-negative number.");

        RuleFor(x => x.MaxDistance)
           .NotEmpty().WithMessage("MaxDistance is required.")
           .Must(x => x >= 0).WithMessage("MaxDistance must be a valid non-negative number.");

        RuleFor(x => x.BaseCharge)
           .NotEmpty().WithMessage("BaseCharge is required.")
           .Must(x => x >= 0).WithMessage("BaseCharge must be a valid non-negative decimal number.");

        RuleFor(x => x.PerKmCharge)
           .NotEmpty().WithMessage("PerKmCharge is required.")
           .Must(x => x >= 0).WithMessage("PerKmCharge must be a valid non-negative decimal number.");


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
