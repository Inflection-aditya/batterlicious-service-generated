
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.order.ordermodel;

namespace batterlicious_test.src.api.order.ordervalidation;
public class OrderCreateModelValidator : AbstractValidator<OrderCreateModel>
{
    public OrderCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.OrderNumber)
         .NotEmpty().WithMessage("OrderNumber is required.")
         .Length(0, 64).WithMessage("OrderNumber must be between 0 and 64 characters.");

      RuleFor(x => x.DeliveryAddressId)
         .NotEmpty().WithMessage("DeliveryAddressId is required.")
         .NotEmpty().WithMessage("DeliveryAddressId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("DeliveryAddressId must be a valid UUID format.");

      RuleFor(x => x.OrderStatus)
         .NotEmpty().WithMessage("OrderStatus is required.")
         .Length(0, 64).WithMessage("OrderStatus must be between 0 and 64 characters.");

      RuleFor(x => x.PaymentMethod)
         .NotEmpty().WithMessage("PaymentMethod is required.")
         .Length(0, 64).WithMessage("PaymentMethod must be between 0 and 64 characters.");

      RuleFor(x => x.DeliveryCharges)
         .NotEmpty().WithMessage("DeliveryCharges is required.")
         .Must(x => x >= 0).WithMessage("DeliveryCharges must be a valid non-negative decimal number.");

      RuleFor(x => x.TotalAmount)
         .NotEmpty().WithMessage("TotalAmount is required.")
         .Must(x => x >= 0).WithMessage("TotalAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.PaymentStatus)
         .NotEmpty().WithMessage("PaymentStatus is required.")
         .Length(0, 64).WithMessage("PaymentStatus must be between 0 and 64 characters.");

      RuleFor(x => x.TaxAmount)
         .NotEmpty().WithMessage("TaxAmount is required.")
         .Must(x => x >= 0).WithMessage("TaxAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.DiscountAmount)
         .NotEmpty().WithMessage("DiscountAmount is required.")
         .Must(x => x >= 0).WithMessage("DiscountAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.SubTotal)
         .NotEmpty().WithMessage("SubTotal is required.")
         .Must(x => x >= 0).WithMessage("SubTotal must be a valid non-negative decimal number.");

      RuleFor(x => x.EstimateddeliveryTime)
         .NotEmpty().WithMessage("EstimateddeliveryTime is required.")
         .Must(date => date != default).WithMessage("EstimateddeliveryTime must be a valid date.");

      RuleFor(x => x.ActualDeliveryTime)
         .NotEmpty().WithMessage("ActualDeliveryTime is required.")
         .Must(date => date != default).WithMessage("ActualDeliveryTime must be a valid date.");

      RuleFor(x => x.CancellationReason)
         .NotEmpty().WithMessage("CancellationReason is required.")
         .Length(0, 64).WithMessage("CancellationReason must be between 0 and 64 characters.");

       
    }
}

public class OrderUpdateModelValidator : AbstractValidator<OrderUpdateModel>
{
    public OrderUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.OrderNumber)
         .NotEmpty().WithMessage("OrderNumber is required.")
         .Length(0, 64).WithMessage("OrderNumber must be between 0 and 64 characters.");

      RuleFor(x => x.DeliveryAddressId)
         .NotEmpty().WithMessage("DeliveryAddressId is required.")
         .NotEmpty().WithMessage("DeliveryAddressId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("DeliveryAddressId must be a valid UUID format.");

      RuleFor(x => x.OrderStatus)
         .NotEmpty().WithMessage("OrderStatus is required.")
         .Length(0, 64).WithMessage("OrderStatus must be between 0 and 64 characters.");

      RuleFor(x => x.PaymentMethod)
         .NotEmpty().WithMessage("PaymentMethod is required.")
         .Length(0, 64).WithMessage("PaymentMethod must be between 0 and 64 characters.");

      RuleFor(x => x.DeliveryCharges)
         .NotEmpty().WithMessage("DeliveryCharges is required.")
         .Must(x => x >= 0).WithMessage("DeliveryCharges must be a valid non-negative decimal number.");

      RuleFor(x => x.TotalAmount)
         .NotEmpty().WithMessage("TotalAmount is required.")
         .Must(x => x >= 0).WithMessage("TotalAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.PaymentStatus)
         .NotEmpty().WithMessage("PaymentStatus is required.")
         .Length(0, 64).WithMessage("PaymentStatus must be between 0 and 64 characters.");

      RuleFor(x => x.TaxAmount)
         .NotEmpty().WithMessage("TaxAmount is required.")
         .Must(x => x >= 0).WithMessage("TaxAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.DiscountAmount)
         .NotEmpty().WithMessage("DiscountAmount is required.")
         .Must(x => x >= 0).WithMessage("DiscountAmount must be a valid non-negative decimal number.");

      RuleFor(x => x.SubTotal)
         .NotEmpty().WithMessage("SubTotal is required.")
         .Must(x => x >= 0).WithMessage("SubTotal must be a valid non-negative decimal number.");

      RuleFor(x => x.EstimateddeliveryTime)
         .NotEmpty().WithMessage("EstimateddeliveryTime is required.")
         .Must(date => date != default).WithMessage("EstimateddeliveryTime must be a valid date.");

      RuleFor(x => x.ActualDeliveryTime)
         .NotEmpty().WithMessage("ActualDeliveryTime is required.")
         .Must(date => date != default).WithMessage("ActualDeliveryTime must be a valid date.");

      RuleFor(x => x.CancellationReason)
         .NotEmpty().WithMessage("CancellationReason is required.")
         .Length(0, 64).WithMessage("CancellationReason must be between 0 and 64 characters.");

       
    }
}

public class OrderSearchFiltersValidator : AbstractValidator<OrderSearchFilters>
{
    public OrderSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.OrderNumber)
           .NotEmpty().WithMessage("OrderNumber is required.")
           .Length(0, 64).WithMessage("OrderNumber must be between 0 and 64 characters.");

        RuleFor(x => x.DeliveryAddressId)
           .NotEmpty().WithMessage("DeliveryAddressId is required.")
           .NotEmpty().WithMessage("DeliveryAddressId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("DeliveryAddressId must be a valid UUID format.");

        RuleFor(x => x.OrderStatus)
           .NotEmpty().WithMessage("OrderStatus is required.")
           .Length(0, 64).WithMessage("OrderStatus must be between 0 and 64 characters.");

        RuleFor(x => x.PaymentMethod)
           .NotEmpty().WithMessage("PaymentMethod is required.")
           .Length(0, 64).WithMessage("PaymentMethod must be between 0 and 64 characters.");

        RuleFor(x => x.DeliveryCharges)
           .NotEmpty().WithMessage("DeliveryCharges is required.")
           .Must(x => x >= 0).WithMessage("DeliveryCharges must be a valid non-negative decimal number.");

        RuleFor(x => x.TotalAmount)
           .NotEmpty().WithMessage("TotalAmount is required.")
           .Must(x => x >= 0).WithMessage("TotalAmount must be a valid non-negative decimal number.");

        RuleFor(x => x.PaymentStatus)
           .NotEmpty().WithMessage("PaymentStatus is required.")
           .Length(0, 64).WithMessage("PaymentStatus must be between 0 and 64 characters.");

        RuleFor(x => x.TaxAmount)
           .NotEmpty().WithMessage("TaxAmount is required.")
           .Must(x => x >= 0).WithMessage("TaxAmount must be a valid non-negative decimal number.");

        RuleFor(x => x.DiscountAmount)
           .NotEmpty().WithMessage("DiscountAmount is required.")
           .Must(x => x >= 0).WithMessage("DiscountAmount must be a valid non-negative decimal number.");

        RuleFor(x => x.SubTotal)
           .NotEmpty().WithMessage("SubTotal is required.")
           .Must(x => x >= 0).WithMessage("SubTotal must be a valid non-negative decimal number.");

        RuleFor(x => x.EstimateddeliveryTime)
           .NotEmpty().WithMessage("EstimateddeliveryTime is required.")
           .Must(date => date != default).WithMessage("EstimateddeliveryTime must be a valid date.");

        RuleFor(x => x.ActualDeliveryTime)
           .NotEmpty().WithMessage("ActualDeliveryTime is required.")
           .Must(date => date != default).WithMessage("ActualDeliveryTime must be a valid date.");

        RuleFor(x => x.CancellationReason)
           .NotEmpty().WithMessage("CancellationReason is required.")
           .Length(0, 64).WithMessage("CancellationReason must be between 0 and 64 characters.");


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
