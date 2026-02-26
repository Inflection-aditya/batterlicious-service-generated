
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.payment.methods.payment.methodsmodel;
public class PaymentMethodsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string MethodType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string MethodName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsDefualt { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsActive { get; set; } = false;


}

public class PaymentMethodsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string MethodType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string MethodName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsDefualt { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsActive { get; set; } = false;


}

public class PaymentMethodsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string MethodType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string MethodName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public bool IsDefualt { get; set; } = false;

    [StringLength(64, MinimumLength = 0)]
    public bool IsActive { get; set; } = false;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

