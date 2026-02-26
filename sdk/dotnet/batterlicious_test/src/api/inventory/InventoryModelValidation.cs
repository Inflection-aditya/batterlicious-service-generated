
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.inventory.inventorymodel;

namespace batterlicious_test.src.api.inventory.inventoryvalidation;
public class InventoryCreateModelValidator : AbstractValidator<InventoryCreateModel>
{
    public InventoryCreateModelValidator()
    {
              RuleFor(x => x.ChangeType)
         .NotEmpty().WithMessage("ChangeType is required.")
         .Length(0, 64).WithMessage("ChangeType must be between 0 and 64 characters.");

      RuleFor(x => x.QuantityChange)
         .NotEmpty().WithMessage("QuantityChange is required.")
         .Must(x => x >= 0).WithMessage("QuantityChange must be a valid non-negative number.");

      RuleFor(x => x.QuantityBefore)
         .NotEmpty().WithMessage("QuantityBefore is required.")
         .Must(x => x >= 0).WithMessage("QuantityBefore must be a valid non-negative number.");

      RuleFor(x => x.QuantityAfter)
         .NotEmpty().WithMessage("QuantityAfter is required.")
         .Must(x => x >= 0).WithMessage("QuantityAfter must be a valid non-negative number.");

      RuleFor(x => x.ReferenceType)
         .NotEmpty().WithMessage("ReferenceType is required.")
         .Length(0, 64).WithMessage("ReferenceType must be between 0 and 64 characters.");

      RuleFor(x => x.Notes)
         .NotEmpty().WithMessage("Notes is required.")
         .Length(0, 64).WithMessage("Notes must be between 0 and 64 characters.");

       
    }
}

public class InventoryUpdateModelValidator : AbstractValidator<InventoryUpdateModel>
{
    public InventoryUpdateModelValidator()
    {
              RuleFor(x => x.ChangeType)
         .NotEmpty().WithMessage("ChangeType is required.")
         .Length(0, 64).WithMessage("ChangeType must be between 0 and 64 characters.");

      RuleFor(x => x.QuantityChange)
         .NotEmpty().WithMessage("QuantityChange is required.")
         .Must(x => x >= 0).WithMessage("QuantityChange must be a valid non-negative number.");

      RuleFor(x => x.QuantityBefore)
         .NotEmpty().WithMessage("QuantityBefore is required.")
         .Must(x => x >= 0).WithMessage("QuantityBefore must be a valid non-negative number.");

      RuleFor(x => x.QuantityAfter)
         .NotEmpty().WithMessage("QuantityAfter is required.")
         .Must(x => x >= 0).WithMessage("QuantityAfter must be a valid non-negative number.");

      RuleFor(x => x.ReferenceType)
         .NotEmpty().WithMessage("ReferenceType is required.")
         .Length(0, 64).WithMessage("ReferenceType must be between 0 and 64 characters.");

      RuleFor(x => x.Notes)
         .NotEmpty().WithMessage("Notes is required.")
         .Length(0, 64).WithMessage("Notes must be between 0 and 64 characters.");

       
    }
}

public class InventorySearchFiltersValidator : AbstractValidator<InventorySearchFilters>
{
    public InventorySearchFiltersValidator()
    {
                RuleFor(x => x.ChangeType)
           .NotEmpty().WithMessage("ChangeType is required.")
           .Length(0, 64).WithMessage("ChangeType must be between 0 and 64 characters.");

        RuleFor(x => x.QuantityChange)
           .NotEmpty().WithMessage("QuantityChange is required.")
           .Must(x => x >= 0).WithMessage("QuantityChange must be a valid non-negative number.");

        RuleFor(x => x.QuantityBefore)
           .NotEmpty().WithMessage("QuantityBefore is required.")
           .Must(x => x >= 0).WithMessage("QuantityBefore must be a valid non-negative number.");

        RuleFor(x => x.QuantityAfter)
           .NotEmpty().WithMessage("QuantityAfter is required.")
           .Must(x => x >= 0).WithMessage("QuantityAfter must be a valid non-negative number.");

        RuleFor(x => x.ReferenceType)
           .NotEmpty().WithMessage("ReferenceType is required.")
           .Length(0, 64).WithMessage("ReferenceType must be between 0 and 64 characters.");

        RuleFor(x => x.Notes)
           .NotEmpty().WithMessage("Notes is required.")
           .Length(0, 64).WithMessage("Notes must be between 0 and 64 characters.");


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
