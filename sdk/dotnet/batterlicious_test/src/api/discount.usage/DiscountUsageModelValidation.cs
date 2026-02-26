
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.discount.usage.discount.usagemodel;

namespace batterlicious_test.src.api.discount.usage.discount.usagevalidation;
public class DiscountUsageCreateModelValidator : AbstractValidator<DiscountUsageCreateModel>
{
    public DiscountUsageCreateModelValidator()
    {
              RuleFor(x => x.DiscountAmount)
         .NotEmpty().WithMessage("DiscountAmount is required.")
         .Must(x => x >= 0).WithMessage("DiscountAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.UsedAt)
         .NotEmpty().WithMessage("UsedAt is required.")
         .Must(date => date != default).WithMessage("UsedAt must be a valid date.");

       
    }
}

public class DiscountUsageUpdateModelValidator : AbstractValidator<DiscountUsageUpdateModel>
{
    public DiscountUsageUpdateModelValidator()
    {
              RuleFor(x => x.DiscountAmount)
         .NotEmpty().WithMessage("DiscountAmount is required.")
         .Must(x => x >= 0).WithMessage("DiscountAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.UsedAt)
         .NotEmpty().WithMessage("UsedAt is required.")
         .Must(date => date != default).WithMessage("UsedAt must be a valid date.");

       
    }
}

public class DiscountUsageSearchFiltersValidator : AbstractValidator<DiscountUsageSearchFilters>
{
    public DiscountUsageSearchFiltersValidator()
    {
                RuleFor(x => x.DiscountAmount)
           .NotEmpty().WithMessage("DiscountAmount is required.")
           .Must(x => x >= 0).WithMessage("DiscountAmount must be a valid non-negative decimal number.");

        RuleFor(x => x.UsedAt)
           .NotEmpty().WithMessage("UsedAt is required.")
           .Must(date => date != default).WithMessage("UsedAt must be a valid date.");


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
