
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.wallet.transactions.wallet.transactionsmodel;

namespace batterlicious_test.src.api.wallet.transactions.wallet.transactionsvalidation;
public class WalletTransactionsCreateModelValidator : AbstractValidator<WalletTransactionsCreateModel>
{
    public WalletTransactionsCreateModelValidator()
    {
              RuleFor(x => x.TransactionType)
         .NotEmpty().WithMessage("TransactionType is required.")
         .Length(0, 64).WithMessage("TransactionType must be between 0 and 64 characters.");

      RuleFor(x => x.Amount)
         .NotEmpty().WithMessage("Amount is required.")
         .Must(x => x >= 0).WithMessage("Amount must be a valid non-negative decimal number.");

      RuleFor(x => x.Description)
         .NotEmpty().WithMessage("Description is required.")
         .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

      RuleFor(x => x.ReferenceOrderId)
         .NotEmpty().WithMessage("ReferenceOrderId is required.")
         .Length(0, 64).WithMessage("ReferenceOrderId must be between 0 and 64 characters.");

      RuleFor(x => x.PaymentMethod)
         .NotEmpty().WithMessage("PaymentMethod is required.")
         .Length(0, 64).WithMessage("PaymentMethod must be between 0 and 64 characters.");

      RuleFor(x => x.TransactionStatus)
         .NotEmpty().WithMessage("TransactionStatus is required.")
         .Length(0, 64).WithMessage("TransactionStatus must be between 0 and 64 characters.");

       
    }
}

public class WalletTransactionsUpdateModelValidator : AbstractValidator<WalletTransactionsUpdateModel>
{
    public WalletTransactionsUpdateModelValidator()
    {
              RuleFor(x => x.TransactionType)
         .NotEmpty().WithMessage("TransactionType is required.")
         .Length(0, 64).WithMessage("TransactionType must be between 0 and 64 characters.");

      RuleFor(x => x.Amount)
         .NotEmpty().WithMessage("Amount is required.")
         .Must(x => x >= 0).WithMessage("Amount must be a valid non-negative decimal number.");

      RuleFor(x => x.Description)
         .NotEmpty().WithMessage("Description is required.")
         .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

      RuleFor(x => x.ReferenceOrderId)
         .NotEmpty().WithMessage("ReferenceOrderId is required.")
         .Length(0, 64).WithMessage("ReferenceOrderId must be between 0 and 64 characters.");

      RuleFor(x => x.PaymentMethod)
         .NotEmpty().WithMessage("PaymentMethod is required.")
         .Length(0, 64).WithMessage("PaymentMethod must be between 0 and 64 characters.");

      RuleFor(x => x.TransactionStatus)
         .NotEmpty().WithMessage("TransactionStatus is required.")
         .Length(0, 64).WithMessage("TransactionStatus must be between 0 and 64 characters.");

       
    }
}

public class WalletTransactionsSearchFiltersValidator : AbstractValidator<WalletTransactionsSearchFilters>
{
    public WalletTransactionsSearchFiltersValidator()
    {
                RuleFor(x => x.TransactionType)
           .NotEmpty().WithMessage("TransactionType is required.")
           .Length(0, 64).WithMessage("TransactionType must be between 0 and 64 characters.");

        RuleFor(x => x.Amount)
           .NotEmpty().WithMessage("Amount is required.")
           .Must(x => x >= 0).WithMessage("Amount must be a valid non-negative decimal number.");

        RuleFor(x => x.Description)
           .NotEmpty().WithMessage("Description is required.")
           .Length(0, 64).WithMessage("Description must be between 0 and 64 characters.");

        RuleFor(x => x.ReferenceOrderId)
           .NotEmpty().WithMessage("ReferenceOrderId is required.")
           .Length(0, 64).WithMessage("ReferenceOrderId must be between 0 and 64 characters.");

        RuleFor(x => x.PaymentMethod)
           .NotEmpty().WithMessage("PaymentMethod is required.")
           .Length(0, 64).WithMessage("PaymentMethod must be between 0 and 64 characters.");

        RuleFor(x => x.TransactionStatus)
           .NotEmpty().WithMessage("TransactionStatus is required.")
           .Length(0, 64).WithMessage("TransactionStatus must be between 0 and 64 characters.");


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
