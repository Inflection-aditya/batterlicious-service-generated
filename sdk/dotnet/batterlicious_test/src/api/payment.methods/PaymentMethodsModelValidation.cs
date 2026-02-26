
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.payment.methods.payment.methodsmodel;

namespace batterlicious_test.src.api.payment.methods.payment.methodsvalidation;
public class PaymentMethodsCreateModelValidator : AbstractValidator<PaymentMethodsCreateModel>
{
    public PaymentMethodsCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.MethodType)
         .NotEmpty().WithMessage("MethodType is required.")
         .Length(0, 64).WithMessage("MethodType must be between 0 and 64 characters.");

      RuleFor(x => x.MethodName)
         .NotEmpty().WithMessage("MethodName is required.")
         .Length(0, 64).WithMessage("MethodName must be between 0 and 64 characters.");

      RuleFor(x => x.IsDefualt)
         .NotEmpty().WithMessage("IsDefualt is required.")
         .NotNull().WithMessage("IsDefualt must be true or false.");

      RuleFor(x => x.IsActive)
         .NotEmpty().WithMessage("IsActive is required.")
         .NotNull().WithMessage("IsActive must be true or false.");

       
    }
}

public class PaymentMethodsUpdateModelValidator : AbstractValidator<PaymentMethodsUpdateModel>
{
    public PaymentMethodsUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.MethodType)
         .NotEmpty().WithMessage("MethodType is required.")
         .Length(0, 64).WithMessage("MethodType must be between 0 and 64 characters.");

      RuleFor(x => x.MethodName)
         .NotEmpty().WithMessage("MethodName is required.")
         .Length(0, 64).WithMessage("MethodName must be between 0 and 64 characters.");

      RuleFor(x => x.IsDefualt)
         .NotEmpty().WithMessage("IsDefualt is required.")
         .NotNull().WithMessage("IsDefualt must be true or false.");

      RuleFor(x => x.IsActive)
         .NotEmpty().WithMessage("IsActive is required.")
         .NotNull().WithMessage("IsActive must be true or false.");

       
    }
}

public class PaymentMethodsSearchFiltersValidator : AbstractValidator<PaymentMethodsSearchFilters>
{
    public PaymentMethodsSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.MethodType)
           .NotEmpty().WithMessage("MethodType is required.")
           .Length(0, 64).WithMessage("MethodType must be between 0 and 64 characters.");

        RuleFor(x => x.MethodName)
           .NotEmpty().WithMessage("MethodName is required.")
           .Length(0, 64).WithMessage("MethodName must be between 0 and 64 characters.");

        RuleFor(x => x.IsDefualt)
           .NotEmpty().WithMessage("IsDefualt is required.")
           .NotNull().WithMessage("IsDefualt must be true or false.");

        RuleFor(x => x.IsActive)
           .NotEmpty().WithMessage("IsActive is required.")
           .NotNull().WithMessage("IsActive must be true or false.");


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
