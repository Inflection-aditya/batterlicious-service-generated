
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.order.delivery.slots.order.delivery.slotsmodel;

namespace batterlicious_test.src.api.order.delivery.slots.order.delivery.slotsvalidation;
public class OrderDeliverySlotsCreateModelValidator : AbstractValidator<OrderDeliverySlotsCreateModel>
{
    public OrderDeliverySlotsCreateModelValidator()
    {
              RuleFor(x => x.BookedAt)
         .NotEmpty().WithMessage("BookedAt is required.")
         .Must(date => date != default).WithMessage("BookedAt must be a valid date.");

       
    }
}

public class OrderDeliverySlotsUpdateModelValidator : AbstractValidator<OrderDeliverySlotsUpdateModel>
{
    public OrderDeliverySlotsUpdateModelValidator()
    {
              RuleFor(x => x.BookedAt)
         .NotEmpty().WithMessage("BookedAt is required.")
         .Must(date => date != default).WithMessage("BookedAt must be a valid date.");

       
    }
}

public class OrderDeliverySlotsSearchFiltersValidator : AbstractValidator<OrderDeliverySlotsSearchFilters>
{
    public OrderDeliverySlotsSearchFiltersValidator()
    {
                RuleFor(x => x.BookedAt)
           .NotEmpty().WithMessage("BookedAt is required.")
           .Must(date => date != default).WithMessage("BookedAt must be a valid date.");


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
