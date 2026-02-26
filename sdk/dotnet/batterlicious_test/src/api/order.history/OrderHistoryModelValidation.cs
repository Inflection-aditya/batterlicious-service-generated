
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.order.history.order.historymodel;

namespace batterlicious_test.src.api.order.history.order.historyvalidation;
public class OrderHistoryCreateModelValidator : AbstractValidator<OrderHistoryCreateModel>
{
    public OrderHistoryCreateModelValidator()
    {
              RuleFor(x => x.Status)
         .NotEmpty().WithMessage("Status is required.")
         .Length(0, 64).WithMessage("Status must be between 0 and 64 characters.");

      RuleFor(x => x.PreviousStatus)
         .NotEmpty().WithMessage("PreviousStatus is required.")
         .Length(0, 64).WithMessage("PreviousStatus must be between 0 and 64 characters.");

      RuleFor(x => x.StatusNote)
         .NotEmpty().WithMessage("StatusNote is required.")
         .Length(0, 64).WithMessage("StatusNote must be between 0 and 64 characters.");

      RuleFor(x => x.UpdatedBy)
         .NotEmpty().WithMessage("UpdatedBy is required.")
         .Length(0, 64).WithMessage("UpdatedBy must be between 0 and 64 characters.");

       
    }
}

public class OrderHistoryUpdateModelValidator : AbstractValidator<OrderHistoryUpdateModel>
{
    public OrderHistoryUpdateModelValidator()
    {
              RuleFor(x => x.Status)
         .NotEmpty().WithMessage("Status is required.")
         .Length(0, 64).WithMessage("Status must be between 0 and 64 characters.");

      RuleFor(x => x.PreviousStatus)
         .NotEmpty().WithMessage("PreviousStatus is required.")
         .Length(0, 64).WithMessage("PreviousStatus must be between 0 and 64 characters.");

      RuleFor(x => x.StatusNote)
         .NotEmpty().WithMessage("StatusNote is required.")
         .Length(0, 64).WithMessage("StatusNote must be between 0 and 64 characters.");

      RuleFor(x => x.UpdatedBy)
         .NotEmpty().WithMessage("UpdatedBy is required.")
         .Length(0, 64).WithMessage("UpdatedBy must be between 0 and 64 characters.");

       
    }
}

public class OrderHistorySearchFiltersValidator : AbstractValidator<OrderHistorySearchFilters>
{
    public OrderHistorySearchFiltersValidator()
    {
                RuleFor(x => x.Status)
           .NotEmpty().WithMessage("Status is required.")
           .Length(0, 64).WithMessage("Status must be between 0 and 64 characters.");

        RuleFor(x => x.PreviousStatus)
           .NotEmpty().WithMessage("PreviousStatus is required.")
           .Length(0, 64).WithMessage("PreviousStatus must be between 0 and 64 characters.");

        RuleFor(x => x.StatusNote)
           .NotEmpty().WithMessage("StatusNote is required.")
           .Length(0, 64).WithMessage("StatusNote must be between 0 and 64 characters.");

        RuleFor(x => x.UpdatedBy)
           .NotEmpty().WithMessage("UpdatedBy is required.")
           .Length(0, 64).WithMessage("UpdatedBy must be between 0 and 64 characters.");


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
