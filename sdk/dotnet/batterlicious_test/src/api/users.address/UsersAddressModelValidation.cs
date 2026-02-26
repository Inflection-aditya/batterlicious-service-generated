
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.users.address.users.addressmodel;

namespace batterlicious_test.src.api.users.address.users.addressvalidation;
public class UsersAddressCreateModelValidator : AbstractValidator<UsersAddressCreateModel>
{
    public UsersAddressCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.AddressType)
         .NotEmpty().WithMessage("AddressType is required.")
         .Length(0, 64).WithMessage("AddressType must be between 0 and 64 characters.");

      RuleFor(x => x.AddressLine1)
         .NotEmpty().WithMessage("AddressLine1 is required.")
         .Length(0, 64).WithMessage("AddressLine1 must be between 0 and 64 characters.");

      RuleFor(x => x.City)
         .NotEmpty().WithMessage("City is required.")
         .Length(0, 64).WithMessage("City must be between 0 and 64 characters.");

      RuleFor(x => x.PostalCode)
         .NotEmpty().WithMessage("PostalCode is required.")
         .Length(0, 64).WithMessage("PostalCode must be between 0 and 64 characters.");

      RuleFor(x => x.IsDefault)
         .NotEmpty().WithMessage("IsDefault is required.")
         .NotNull().WithMessage("IsDefault must be true or false.");

      RuleFor(x => x.AddressLine2)
         .NotEmpty().WithMessage("AddressLine2 is required.")
         .Length(0, 64).WithMessage("AddressLine2 must be between 0 and 64 characters.");

      RuleFor(x => x.State)
         .NotEmpty().WithMessage("State is required.")
         .Length(0, 64).WithMessage("State must be between 0 and 64 characters.");

       
    }
}

public class UsersAddressUpdateModelValidator : AbstractValidator<UsersAddressUpdateModel>
{
    public UsersAddressUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.AddressType)
         .NotEmpty().WithMessage("AddressType is required.")
         .Length(0, 64).WithMessage("AddressType must be between 0 and 64 characters.");

      RuleFor(x => x.AddressLine1)
         .NotEmpty().WithMessage("AddressLine1 is required.")
         .Length(0, 64).WithMessage("AddressLine1 must be between 0 and 64 characters.");

      RuleFor(x => x.City)
         .NotEmpty().WithMessage("City is required.")
         .Length(0, 64).WithMessage("City must be between 0 and 64 characters.");

      RuleFor(x => x.PostalCode)
         .NotEmpty().WithMessage("PostalCode is required.")
         .Length(0, 64).WithMessage("PostalCode must be between 0 and 64 characters.");

      RuleFor(x => x.IsDefault)
         .NotEmpty().WithMessage("IsDefault is required.")
         .NotNull().WithMessage("IsDefault must be true or false.");

      RuleFor(x => x.AddressLine2)
         .NotEmpty().WithMessage("AddressLine2 is required.")
         .Length(0, 64).WithMessage("AddressLine2 must be between 0 and 64 characters.");

      RuleFor(x => x.State)
         .NotEmpty().WithMessage("State is required.")
         .Length(0, 64).WithMessage("State must be between 0 and 64 characters.");

       
    }
}

public class UsersAddressSearchFiltersValidator : AbstractValidator<UsersAddressSearchFilters>
{
    public UsersAddressSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.AddressType)
           .NotEmpty().WithMessage("AddressType is required.")
           .Length(0, 64).WithMessage("AddressType must be between 0 and 64 characters.");

        RuleFor(x => x.AddressLine1)
           .NotEmpty().WithMessage("AddressLine1 is required.")
           .Length(0, 64).WithMessage("AddressLine1 must be between 0 and 64 characters.");

        RuleFor(x => x.City)
           .NotEmpty().WithMessage("City is required.")
           .Length(0, 64).WithMessage("City must be between 0 and 64 characters.");

        RuleFor(x => x.PostalCode)
           .NotEmpty().WithMessage("PostalCode is required.")
           .Length(0, 64).WithMessage("PostalCode must be between 0 and 64 characters.");

        RuleFor(x => x.IsDefault)
           .NotEmpty().WithMessage("IsDefault is required.")
           .NotNull().WithMessage("IsDefault must be true or false.");

        RuleFor(x => x.AddressLine2)
           .NotEmpty().WithMessage("AddressLine2 is required.")
           .Length(0, 64).WithMessage("AddressLine2 must be between 0 and 64 characters.");

        RuleFor(x => x.State)
           .NotEmpty().WithMessage("State is required.")
           .Length(0, 64).WithMessage("State must be between 0 and 64 characters.");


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
