
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.users.address.users.addressmodel;
public class UsersAddressCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string AddressType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string AddressLine1 { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string City { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PostalCode { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsDefault { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string AddressLine2 { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string State { get; set; } = string.Empty;


}

public class UsersAddressUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string AddressType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string AddressLine1 { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string City { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PostalCode { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsDefault { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string AddressLine2 { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string State { get; set; } = string.Empty;


}

public class UsersAddressSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string AddressType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string AddressLine1 { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string City { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string PostalCode { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public bool IsDefault { get; set; } = false;

    [StringLength(64, MinimumLength = 0)]
    public string AddressLine2 { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string State { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

