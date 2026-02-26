
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.discounts.discountsmodel;
public class DiscountsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string DiscountName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string DiscountType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int DiscountValue { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float MaxDiscountAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float MinPurchaseAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ApplicableTo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CounponCode { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int UsageLimit { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime ValidFrom { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ValidTo { get; set; } = string.Empty;


}

public class DiscountsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string DiscountName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string DiscountType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int DiscountValue { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float MaxDiscountAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float MinPurchaseAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ApplicableTo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CounponCode { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int UsageLimit { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime ValidFrom { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ValidTo { get; set; } = string.Empty;


}

public class DiscountsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string DiscountName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string DiscountType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int DiscountValue { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public float MaxDiscountAmount { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float MinPurchaseAmount { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public string ApplicableTo { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string CounponCode { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int UsageLimit { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public DateTime ValidFrom { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public string ValidTo { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

