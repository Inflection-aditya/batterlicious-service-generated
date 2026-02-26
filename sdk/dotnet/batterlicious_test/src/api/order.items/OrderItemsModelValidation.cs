
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.order.items.order.itemsmodel;

namespace batterlicious_test.src.api.order.items.order.itemsvalidation;
public class OrderItemsCreateModelValidator : AbstractValidator<OrderItemsCreateModel>
{
    public OrderItemsCreateModelValidator()
    {
              RuleFor(x => x.Quantity)
         .NotEmpty().WithMessage("Quantity is required.")
         .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

      RuleFor(x => x.UnitPrice)
         .NotEmpty().WithMessage("UnitPrice is required.")
         .Must(x => x >= 0).WithMessage("UnitPrice must be a valid non-negative decimal number.");

      RuleFor(x => x.TotalPrice)
         .NotEmpty().WithMessage("TotalPrice is required.")
         .Must(x => x >= 0).WithMessage("TotalPrice must be a valid non-negative decimal number.");

      RuleFor(x => x.ItemName)
         .NotEmpty().WithMessage("ItemName is required.")
         .Length(0, 64).WithMessage("ItemName must be between 0 and 64 characters.");

       
    }
}

public class OrderItemsUpdateModelValidator : AbstractValidator<OrderItemsUpdateModel>
{
    public OrderItemsUpdateModelValidator()
    {
              RuleFor(x => x.Quantity)
         .NotEmpty().WithMessage("Quantity is required.")
         .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

      RuleFor(x => x.UnitPrice)
         .NotEmpty().WithMessage("UnitPrice is required.")
         .Must(x => x >= 0).WithMessage("UnitPrice must be a valid non-negative decimal number.");

      RuleFor(x => x.TotalPrice)
         .NotEmpty().WithMessage("TotalPrice is required.")
         .Must(x => x >= 0).WithMessage("TotalPrice must be a valid non-negative decimal number.");

      RuleFor(x => x.ItemName)
         .NotEmpty().WithMessage("ItemName is required.")
         .Length(0, 64).WithMessage("ItemName must be between 0 and 64 characters.");

       
    }
}

public class OrderItemsSearchFiltersValidator : AbstractValidator<OrderItemsSearchFilters>
{
    public OrderItemsSearchFiltersValidator()
    {
                RuleFor(x => x.Quantity)
           .NotEmpty().WithMessage("Quantity is required.")
           .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

        RuleFor(x => x.UnitPrice)
           .NotEmpty().WithMessage("UnitPrice is required.")
           .Must(x => x >= 0).WithMessage("UnitPrice must be a valid non-negative decimal number.");

        RuleFor(x => x.TotalPrice)
           .NotEmpty().WithMessage("TotalPrice is required.")
           .Must(x => x >= 0).WithMessage("TotalPrice must be a valid non-negative decimal number.");

        RuleFor(x => x.ItemName)
           .NotEmpty().WithMessage("ItemName is required.")
           .Length(0, 64).WithMessage("ItemName must be between 0 and 64 characters.");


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
