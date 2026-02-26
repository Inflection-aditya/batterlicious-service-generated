
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.vendors.vendorsmodel;

namespace batterlicious_test.src.api.vendors.vendorsvalidation;
public class VendorsCreateModelValidator : AbstractValidator<VendorsCreateModel>
{
    public VendorsCreateModelValidator()
    {
              RuleFor(x => x.BusinessName)
         .NotEmpty().WithMessage("BusinessName is required.")
         .Length(0, 64).WithMessage("BusinessName must be between 0 and 64 characters.");

      RuleFor(x => x.BusinessType)
         .NotEmpty().WithMessage("BusinessType is required.")
         .Length(0, 64).WithMessage("BusinessType must be between 0 and 64 characters.");

      RuleFor(x => x.Description)
         .NotEmpty().WithMessage("Description is required.")
         .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

      RuleFor(x => x.Logo)
         .NotEmpty().WithMessage("Logo is required.")
         .Length(0, 64).WithMessage("Logo must be between 0 and 64 characters.");

      RuleFor(x => x.ContactPhone)
         .NotEmpty().WithMessage("ContactPhone is required.")
         .Length(0, 64).WithMessage("ContactPhone must be between 0 and 64 characters.");

      RuleFor(x => x.ContactEmail)
         .NotEmpty().WithMessage("ContactEmail is required.")
         .Length(0, 64).WithMessage("ContactEmail must be between 0 and 64 characters.");

      RuleFor(x => x.OpeningHours)
         .NotEmpty().WithMessage("OpeningHours is required.")
         .Length(0, 64).WithMessage("OpeningHours must be between 0 and 64 characters.");

      RuleFor(x => x.Rating)
         .NotEmpty().WithMessage("Rating is required.")
         .Must(x => x >= 0).WithMessage("Rating must be a valid non-negative number.");

       
    }
}

public class VendorsUpdateModelValidator : AbstractValidator<VendorsUpdateModel>
{
    public VendorsUpdateModelValidator()
    {
              RuleFor(x => x.BusinessName)
         .NotEmpty().WithMessage("BusinessName is required.")
         .Length(0, 64).WithMessage("BusinessName must be between 0 and 64 characters.");

      RuleFor(x => x.BusinessType)
         .NotEmpty().WithMessage("BusinessType is required.")
         .Length(0, 64).WithMessage("BusinessType must be between 0 and 64 characters.");

      RuleFor(x => x.Description)
         .NotEmpty().WithMessage("Description is required.")
         .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

      RuleFor(x => x.Logo)
         .NotEmpty().WithMessage("Logo is required.")
         .Length(0, 64).WithMessage("Logo must be between 0 and 64 characters.");

      RuleFor(x => x.ContactPhone)
         .NotEmpty().WithMessage("ContactPhone is required.")
         .Length(0, 64).WithMessage("ContactPhone must be between 0 and 64 characters.");

      RuleFor(x => x.ContactEmail)
         .NotEmpty().WithMessage("ContactEmail is required.")
         .Length(0, 64).WithMessage("ContactEmail must be between 0 and 64 characters.");

      RuleFor(x => x.OpeningHours)
         .NotEmpty().WithMessage("OpeningHours is required.")
         .Length(0, 64).WithMessage("OpeningHours must be between 0 and 64 characters.");

      RuleFor(x => x.Rating)
         .NotEmpty().WithMessage("Rating is required.")
         .Must(x => x >= 0).WithMessage("Rating must be a valid non-negative number.");

       
    }
}

public class VendorsSearchFiltersValidator : AbstractValidator<VendorsSearchFilters>
{
    public VendorsSearchFiltersValidator()
    {
                RuleFor(x => x.BusinessName)
           .NotEmpty().WithMessage("BusinessName is required.")
           .Length(0, 64).WithMessage("BusinessName must be between 0 and 64 characters.");

        RuleFor(x => x.BusinessType)
           .NotEmpty().WithMessage("BusinessType is required.")
           .Length(0, 64).WithMessage("BusinessType must be between 0 and 64 characters.");

        RuleFor(x => x.Description)
           .NotEmpty().WithMessage("Description is required.")
           .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

        RuleFor(x => x.Logo)
           .NotEmpty().WithMessage("Logo is required.")
           .Length(0, 64).WithMessage("Logo must be between 0 and 64 characters.");

        RuleFor(x => x.ContactPhone)
           .NotEmpty().WithMessage("ContactPhone is required.")
           .Length(0, 64).WithMessage("ContactPhone must be between 0 and 64 characters.");

        RuleFor(x => x.ContactEmail)
           .NotEmpty().WithMessage("ContactEmail is required.")
           .Length(0, 64).WithMessage("ContactEmail must be between 0 and 64 characters.");

        RuleFor(x => x.OpeningHours)
           .NotEmpty().WithMessage("OpeningHours is required.")
           .Length(0, 64).WithMessage("OpeningHours must be between 0 and 64 characters.");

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
