
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.discounts.discountsmodel;

namespace batterlicious_test.src.api.discounts.discountsvalidation;
public class DiscountsCreateModelValidator : AbstractValidator<DiscountsCreateModel>
{
    public DiscountsCreateModelValidator()
    {
              RuleFor(x => x.DiscountName)
         .NotEmpty().WithMessage("DiscountName is required.")
         .Length(0, 64).WithMessage("DiscountName must be between 0 and 64 characters.");

      RuleFor(x => x.DiscountType)
         .NotEmpty().WithMessage("DiscountType is required.")
         .Length(0, 64).WithMessage("DiscountType must be between 0 and 64 characters.");

      RuleFor(x => x.DiscountValue)
         .NotEmpty().WithMessage("DiscountValue is required.")
         .Must(x => x >= 0).WithMessage("DiscountValue must be a valid non-negative number.");

      RuleFor(x => x.MaxDiscountAmount)
         .NotEmpty().WithMessage("MaxDiscountAmount is required.")
         .Must(x => x >= 0).WithMessage("MaxDiscountAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.MinPurchaseAmount)
         .NotEmpty().WithMessage("MinPurchaseAmount is required.")
         .Must(x => x >= 0).WithMessage("MinPurchaseAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.ApplicableTo)
         .NotEmpty().WithMessage("ApplicableTo is required.")
         .Length(0, 64).WithMessage("ApplicableTo must be between 0 and 64 characters.");

      RuleFor(x => x.CounponCode)
         .NotEmpty().WithMessage("CounponCode is required.")
         .Length(0, 64).WithMessage("CounponCode must be between 0 and 64 characters.");

      RuleFor(x => x.UsageLimit)
         .NotEmpty().WithMessage("UsageLimit is required.")
         .Must(x => x >= 0).WithMessage("UsageLimit must be a valid non-negative number.");

      RuleFor(x => x.ValidFrom)
         .NotEmpty().WithMessage("ValidFrom is required.")
         .Must(date => date != default).WithMessage("ValidFrom must be a valid date.");

      RuleFor(x => x.ValidTo)
         .NotEmpty().WithMessage("ValidTo is required.")
         .Length(0, 64).WithMessage("ValidTo must be between 0 and 64 characters.");

       
    }
}

public class DiscountsUpdateModelValidator : AbstractValidator<DiscountsUpdateModel>
{
    public DiscountsUpdateModelValidator()
    {
              RuleFor(x => x.DiscountName)
         .NotEmpty().WithMessage("DiscountName is required.")
         .Length(0, 64).WithMessage("DiscountName must be between 0 and 64 characters.");

      RuleFor(x => x.DiscountType)
         .NotEmpty().WithMessage("DiscountType is required.")
         .Length(0, 64).WithMessage("DiscountType must be between 0 and 64 characters.");

      RuleFor(x => x.DiscountValue)
         .NotEmpty().WithMessage("DiscountValue is required.")
         .Must(x => x >= 0).WithMessage("DiscountValue must be a valid non-negative number.");

      RuleFor(x => x.MaxDiscountAmount)
         .NotEmpty().WithMessage("MaxDiscountAmount is required.")
         .Must(x => x >= 0).WithMessage("MaxDiscountAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.MinPurchaseAmount)
         .NotEmpty().WithMessage("MinPurchaseAmount is required.")
         .Must(x => x >= 0).WithMessage("MinPurchaseAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.ApplicableTo)
         .NotEmpty().WithMessage("ApplicableTo is required.")
         .Length(0, 64).WithMessage("ApplicableTo must be between 0 and 64 characters.");

      RuleFor(x => x.CounponCode)
         .NotEmpty().WithMessage("CounponCode is required.")
         .Length(0, 64).WithMessage("CounponCode must be between 0 and 64 characters.");

      RuleFor(x => x.UsageLimit)
         .NotEmpty().WithMessage("UsageLimit is required.")
         .Must(x => x >= 0).WithMessage("UsageLimit must be a valid non-negative number.");

      RuleFor(x => x.ValidFrom)
         .NotEmpty().WithMessage("ValidFrom is required.")
         .Must(date => date != default).WithMessage("ValidFrom must be a valid date.");

      RuleFor(x => x.ValidTo)
         .NotEmpty().WithMessage("ValidTo is required.")
         .Length(0, 64).WithMessage("ValidTo must be between 0 and 64 characters.");

       
    }
}

public class DiscountsSearchFiltersValidator : AbstractValidator<DiscountsSearchFilters>
{
    public DiscountsSearchFiltersValidator()
    {
                RuleFor(x => x.DiscountName)
           .NotEmpty().WithMessage("DiscountName is required.")
           .Length(0, 64).WithMessage("DiscountName must be between 0 and 64 characters.");

        RuleFor(x => x.DiscountType)
           .NotEmpty().WithMessage("DiscountType is required.")
           .Length(0, 64).WithMessage("DiscountType must be between 0 and 64 characters.");

        RuleFor(x => x.DiscountValue)
           .NotEmpty().WithMessage("DiscountValue is required.")
           .Must(x => x >= 0).WithMessage("DiscountValue must be a valid non-negative number.");

        RuleFor(x => x.MaxDiscountAmount)
           .NotEmpty().WithMessage("MaxDiscountAmount is required.")
           .Must(x => x >= 0).WithMessage("MaxDiscountAmount must be a valid non-negative decimal number.");

        RuleFor(x => x.MinPurchaseAmount)
           .NotEmpty().WithMessage("MinPurchaseAmount is required.")
           .Must(x => x >= 0).WithMessage("MinPurchaseAmount must be a valid non-negative decimal number.");

        RuleFor(x => x.ApplicableTo)
           .NotEmpty().WithMessage("ApplicableTo is required.")
           .Length(0, 64).WithMessage("ApplicableTo must be between 0 and 64 characters.");

        RuleFor(x => x.CounponCode)
           .NotEmpty().WithMessage("CounponCode is required.")
           .Length(0, 64).WithMessage("CounponCode must be between 0 and 64 characters.");

        RuleFor(x => x.UsageLimit)
           .NotEmpty().WithMessage("UsageLimit is required.")
           .Must(x => x >= 0).WithMessage("UsageLimit must be a valid non-negative number.");

        RuleFor(x => x.ValidFrom)
           .NotEmpty().WithMessage("ValidFrom is required.")
           .Must(date => date != default).WithMessage("ValidFrom must be a valid date.");

        RuleFor(x => x.ValidTo)
           .NotEmpty().WithMessage("ValidTo is required.")
           .Length(0, 64).WithMessage("ValidTo must be between 0 and 64 characters.");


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
