
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.user.wallets.user.walletsmodel;

namespace batterlicious_test.src.api.user.wallets.user.walletsvalidation;
public class UserWalletsCreateModelValidator : AbstractValidator<UserWalletsCreateModel>
{
    public UserWalletsCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.Balance)
         .NotEmpty().WithMessage("Balance is required.")
         .Must(x => x >= 0).WithMessage("Balance must be a valid non-negative decimal number.");

       
    }
}

public class UserWalletsUpdateModelValidator : AbstractValidator<UserWalletsUpdateModel>
{
    public UserWalletsUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.Balance)
         .NotEmpty().WithMessage("Balance is required.")
         .Must(x => x >= 0).WithMessage("Balance must be a valid non-negative decimal number.");

       
    }
}

public class UserWalletsSearchFiltersValidator : AbstractValidator<UserWalletsSearchFilters>
{
    public UserWalletsSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.Balance)
           .NotEmpty().WithMessage("Balance is required.")
           .Must(x => x >= 0).WithMessage("Balance must be a valid non-negative decimal number.");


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
