
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.shoppingcart.shoppingcartmodel;

namespace batterlicious_test.src.api.shoppingcart.shoppingcartvalidation;
public class ShoppingcartCreateModelValidator : AbstractValidator<ShoppingcartCreateModel>
{
    public ShoppingcartCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.Quantity)
         .NotEmpty().WithMessage("Quantity is required.")
         .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

      RuleFor(x => x.UnitPrice)
         .NotEmpty().WithMessage("UnitPrice is required.")
         .Must(x => x >= 0).WithMessage("UnitPrice must be a valid non-negative decimal number.");

      RuleFor(x => x.SpecialInstructions)
         .NotEmpty().WithMessage("SpecialInstructions is required.")
         .Length(0, 64).WithMessage("SpecialInstructions must be between 0 and 64 characters.");

      RuleFor(x => x.AddedAt)
         .NotEmpty().WithMessage("AddedAt is required.")
         .Must(date => date != default).WithMessage("AddedAt must be a valid date.");

       
    }
}

public class ShoppingcartUpdateModelValidator : AbstractValidator<ShoppingcartUpdateModel>
{
    public ShoppingcartUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.Quantity)
         .NotEmpty().WithMessage("Quantity is required.")
         .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

      RuleFor(x => x.UnitPrice)
         .NotEmpty().WithMessage("UnitPrice is required.")
         .Must(x => x >= 0).WithMessage("UnitPrice must be a valid non-negative decimal number.");

      RuleFor(x => x.SpecialInstructions)
         .NotEmpty().WithMessage("SpecialInstructions is required.")
         .Length(0, 64).WithMessage("SpecialInstructions must be between 0 and 64 characters.");

      RuleFor(x => x.AddedAt)
         .NotEmpty().WithMessage("AddedAt is required.")
         .Must(date => date != default).WithMessage("AddedAt must be a valid date.");

       
    }
}

public class ShoppingcartSearchFiltersValidator : AbstractValidator<ShoppingcartSearchFilters>
{
    public ShoppingcartSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.Quantity)
           .NotEmpty().WithMessage("Quantity is required.")
           .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

        RuleFor(x => x.UnitPrice)
           .NotEmpty().WithMessage("UnitPrice is required.")
           .Must(x => x >= 0).WithMessage("UnitPrice must be a valid non-negative decimal number.");

        RuleFor(x => x.SpecialInstructions)
           .NotEmpty().WithMessage("SpecialInstructions is required.")
           .Length(0, 64).WithMessage("SpecialInstructions must be between 0 and 64 characters.");

        RuleFor(x => x.AddedAt)
           .NotEmpty().WithMessage("AddedAt is required.")
           .Must(date => date != default).WithMessage("AddedAt must be a valid date.");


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
