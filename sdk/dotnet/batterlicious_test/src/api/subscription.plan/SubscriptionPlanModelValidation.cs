
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.subscription.plan.subscription.planmodel;

namespace batterlicious_test.src.api.subscription.plan.subscription.planvalidation;
public class SubscriptionPlanCreateModelValidator : AbstractValidator<SubscriptionPlanCreateModel>
{
    public SubscriptionPlanCreateModelValidator()
    {
              RuleFor(x => x.PlanName)
         .NotEmpty().WithMessage("PlanName is required.")
         .Length(0, 64).WithMessage("PlanName must be between 0 and 64 characters.");

      RuleFor(x => x.Description)
         .NotEmpty().WithMessage("Description is required.")
         .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

      RuleFor(x => x.Duration)
         .NotEmpty().WithMessage("Duration is required.")
         .Must(x => x >= 0).WithMessage("Duration must be a valid non-negative number.");

      RuleFor(x => x.PricePerDay)
         .NotEmpty().WithMessage("PricePerDay is required.")
         .Must(x => x >= 0).WithMessage("PricePerDay must be a valid non-negative decimal number.");

      RuleFor(x => x.TotalPrice)
         .NotEmpty().WithMessage("TotalPrice is required.")
         .Must(x => x >= 0).WithMessage("TotalPrice must be a valid non-negative decimal number.");

       
    }
}

public class SubscriptionPlanUpdateModelValidator : AbstractValidator<SubscriptionPlanUpdateModel>
{
    public SubscriptionPlanUpdateModelValidator()
    {
              RuleFor(x => x.PlanName)
         .NotEmpty().WithMessage("PlanName is required.")
         .Length(0, 64).WithMessage("PlanName must be between 0 and 64 characters.");

      RuleFor(x => x.Description)
         .NotEmpty().WithMessage("Description is required.")
         .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

      RuleFor(x => x.Duration)
         .NotEmpty().WithMessage("Duration is required.")
         .Must(x => x >= 0).WithMessage("Duration must be a valid non-negative number.");

      RuleFor(x => x.PricePerDay)
         .NotEmpty().WithMessage("PricePerDay is required.")
         .Must(x => x >= 0).WithMessage("PricePerDay must be a valid non-negative decimal number.");

      RuleFor(x => x.TotalPrice)
         .NotEmpty().WithMessage("TotalPrice is required.")
         .Must(x => x >= 0).WithMessage("TotalPrice must be a valid non-negative decimal number.");

       
    }
}

public class SubscriptionPlanSearchFiltersValidator : AbstractValidator<SubscriptionPlanSearchFilters>
{
    public SubscriptionPlanSearchFiltersValidator()
    {
                RuleFor(x => x.PlanName)
           .NotEmpty().WithMessage("PlanName is required.")
           .Length(0, 64).WithMessage("PlanName must be between 0 and 64 characters.");

        RuleFor(x => x.Description)
           .NotEmpty().WithMessage("Description is required.")
           .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

        RuleFor(x => x.Duration)
           .NotEmpty().WithMessage("Duration is required.")
           .Must(x => x >= 0).WithMessage("Duration must be a valid non-negative number.");

        RuleFor(x => x.PricePerDay)
           .NotEmpty().WithMessage("PricePerDay is required.")
           .Must(x => x >= 0).WithMessage("PricePerDay must be a valid non-negative decimal number.");

        RuleFor(x => x.TotalPrice)
           .NotEmpty().WithMessage("TotalPrice is required.")
           .Must(x => x >= 0).WithMessage("TotalPrice must be a valid non-negative decimal number.");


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
