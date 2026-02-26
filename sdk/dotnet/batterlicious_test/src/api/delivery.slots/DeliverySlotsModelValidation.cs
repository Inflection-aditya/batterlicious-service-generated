
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.delivery.slots.delivery.slotsmodel;

namespace batterlicious_test.src.api.delivery.slots.delivery.slotsvalidation;
public class DeliverySlotsCreateModelValidator : AbstractValidator<DeliverySlotsCreateModel>
{
    public DeliverySlotsCreateModelValidator()
    {
              RuleFor(x => x.SlotDate)
         .NotEmpty().WithMessage("SlotDate is required.")
         .Must(date => date != default).WithMessage("SlotDate must be a valid date.");

      RuleFor(x => x.StartTime)
         .NotEmpty().WithMessage("StartTime is required.")
         .Must(date => date != default).WithMessage("StartTime must be a valid date.");

      RuleFor(x => x.EndTime)
         .NotEmpty().WithMessage("EndTime is required.")
         .Must(date => date != default).WithMessage("EndTime must be a valid date.");

      RuleFor(x => x.MaxOrders)
         .NotEmpty().WithMessage("MaxOrders is required.")
         .Must(x => x >= 0).WithMessage("MaxOrders must be a valid non-negative number.");

      RuleFor(x => x.CurrentOrders)
         .NotEmpty().WithMessage("CurrentOrders is required.")
         .Must(x => x >= 0).WithMessage("CurrentOrders must be a valid non-negative number.");

      RuleFor(x => x.IsAvailable)
         .NotEmpty().WithMessage("IsAvailable is required.")
         .NotNull().WithMessage("IsAvailable must be true or false.");

      RuleFor(x => x.SlotName)
         .NotEmpty().WithMessage("SlotName is required.")
         .Length(0, 64).WithMessage("SlotName must be between 0 and 64 characters.");

       
    }
}

public class DeliverySlotsUpdateModelValidator : AbstractValidator<DeliverySlotsUpdateModel>
{
    public DeliverySlotsUpdateModelValidator()
    {
              RuleFor(x => x.SlotDate)
         .NotEmpty().WithMessage("SlotDate is required.")
         .Must(date => date != default).WithMessage("SlotDate must be a valid date.");

      RuleFor(x => x.StartTime)
         .NotEmpty().WithMessage("StartTime is required.")
         .Must(date => date != default).WithMessage("StartTime must be a valid date.");

      RuleFor(x => x.EndTime)
         .NotEmpty().WithMessage("EndTime is required.")
         .Must(date => date != default).WithMessage("EndTime must be a valid date.");

      RuleFor(x => x.MaxOrders)
         .NotEmpty().WithMessage("MaxOrders is required.")
         .Must(x => x >= 0).WithMessage("MaxOrders must be a valid non-negative number.");

      RuleFor(x => x.CurrentOrders)
         .NotEmpty().WithMessage("CurrentOrders is required.")
         .Must(x => x >= 0).WithMessage("CurrentOrders must be a valid non-negative number.");

      RuleFor(x => x.IsAvailable)
         .NotEmpty().WithMessage("IsAvailable is required.")
         .NotNull().WithMessage("IsAvailable must be true or false.");

      RuleFor(x => x.SlotName)
         .NotEmpty().WithMessage("SlotName is required.")
         .Length(0, 64).WithMessage("SlotName must be between 0 and 64 characters.");

       
    }
}

public class DeliverySlotsSearchFiltersValidator : AbstractValidator<DeliverySlotsSearchFilters>
{
    public DeliverySlotsSearchFiltersValidator()
    {
                RuleFor(x => x.SlotDate)
           .NotEmpty().WithMessage("SlotDate is required.")
           .Must(date => date != default).WithMessage("SlotDate must be a valid date.");

        RuleFor(x => x.StartTime)
           .NotEmpty().WithMessage("StartTime is required.")
           .Must(date => date != default).WithMessage("StartTime must be a valid date.");

        RuleFor(x => x.EndTime)
           .NotEmpty().WithMessage("EndTime is required.")
           .Must(date => date != default).WithMessage("EndTime must be a valid date.");

        RuleFor(x => x.MaxOrders)
           .NotEmpty().WithMessage("MaxOrders is required.")
           .Must(x => x >= 0).WithMessage("MaxOrders must be a valid non-negative number.");

        RuleFor(x => x.CurrentOrders)
           .NotEmpty().WithMessage("CurrentOrders is required.")
           .Must(x => x >= 0).WithMessage("CurrentOrders must be a valid non-negative number.");

        RuleFor(x => x.IsAvailable)
           .NotEmpty().WithMessage("IsAvailable is required.")
           .NotNull().WithMessage("IsAvailable must be true or false.");

        RuleFor(x => x.SlotName)
           .NotEmpty().WithMessage("SlotName is required.")
           .Length(0, 64).WithMessage("SlotName must be between 0 and 64 characters.");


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
