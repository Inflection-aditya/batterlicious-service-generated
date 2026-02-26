
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.user.subscription.user.subscriptionmodel;

namespace batterlicious_test.src.api.user.subscription.user.subscriptionvalidation;
public class UserSubscriptionCreateModelValidator : AbstractValidator<UserSubscriptionCreateModel>
{
    public UserSubscriptionCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.DeliveryTime)
         .NotEmpty().WithMessage("DeliveryTime is required.")
         .Must(date => date != default).WithMessage("DeliveryTime must be a valid date.");

      RuleFor(x => x.Status)
         .NotEmpty().WithMessage("Status is required.")
         .Length(0, 64).WithMessage("Status must be between 0 and 64 characters.");

      RuleFor(x => x.StartDate)
         .NotEmpty().WithMessage("StartDate is required.")
         .Must(date => date != default).WithMessage("StartDate must be a valid date.");

      RuleFor(x => x.EndDate)
         .NotEmpty().WithMessage("EndDate is required.")
         .Length(0, 64).WithMessage("EndDate must be between 0 and 64 characters.");

      RuleFor(x => x.SubscriptionName)
         .NotEmpty().WithMessage("SubscriptionName is required.")
         .Length(0, 64).WithMessage("SubscriptionName must be between 0 and 64 characters.");

      RuleFor(x => x.TotalAmount)
         .NotEmpty().WithMessage("TotalAmount is required.")
         .Must(x => x >= 0).WithMessage("TotalAmount must be a valid non-negative decimal number.");

       
    }
}

public class UserSubscriptionUpdateModelValidator : AbstractValidator<UserSubscriptionUpdateModel>
{
    public UserSubscriptionUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.DeliveryTime)
         .NotEmpty().WithMessage("DeliveryTime is required.")
         .Must(date => date != default).WithMessage("DeliveryTime must be a valid date.");

      RuleFor(x => x.Status)
         .NotEmpty().WithMessage("Status is required.")
         .Length(0, 64).WithMessage("Status must be between 0 and 64 characters.");

      RuleFor(x => x.StartDate)
         .NotEmpty().WithMessage("StartDate is required.")
         .Must(date => date != default).WithMessage("StartDate must be a valid date.");

      RuleFor(x => x.EndDate)
         .NotEmpty().WithMessage("EndDate is required.")
         .Length(0, 64).WithMessage("EndDate must be between 0 and 64 characters.");

      RuleFor(x => x.SubscriptionName)
         .NotEmpty().WithMessage("SubscriptionName is required.")
         .Length(0, 64).WithMessage("SubscriptionName must be between 0 and 64 characters.");

      RuleFor(x => x.TotalAmount)
         .NotEmpty().WithMessage("TotalAmount is required.")
         .Must(x => x >= 0).WithMessage("TotalAmount must be a valid non-negative decimal number.");

       
    }
}

public class UserSubscriptionSearchFiltersValidator : AbstractValidator<UserSubscriptionSearchFilters>
{
    public UserSubscriptionSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.DeliveryTime)
           .NotEmpty().WithMessage("DeliveryTime is required.")
           .Must(date => date != default).WithMessage("DeliveryTime must be a valid date.");

        RuleFor(x => x.Status)
           .NotEmpty().WithMessage("Status is required.")
           .Length(0, 64).WithMessage("Status must be between 0 and 64 characters.");

        RuleFor(x => x.StartDate)
           .NotEmpty().WithMessage("StartDate is required.")
           .Must(date => date != default).WithMessage("StartDate must be a valid date.");

        RuleFor(x => x.EndDate)
           .NotEmpty().WithMessage("EndDate is required.")
           .Length(0, 64).WithMessage("EndDate must be between 0 and 64 characters.");

        RuleFor(x => x.SubscriptionName)
           .NotEmpty().WithMessage("SubscriptionName is required.")
           .Length(0, 64).WithMessage("SubscriptionName must be between 0 and 64 characters.");

        RuleFor(x => x.TotalAmount)
           .NotEmpty().WithMessage("TotalAmount is required.")
           .Must(x => x >= 0).WithMessage("TotalAmount must be a valid non-negative decimal number.");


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
