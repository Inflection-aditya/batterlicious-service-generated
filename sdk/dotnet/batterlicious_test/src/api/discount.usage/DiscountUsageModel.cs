
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.discount.usage.discount.usagemodel;
public class DiscountUsageCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public float DiscountAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime UsedAt { get; set; } = DateTime.MinValue;


}

public class DiscountUsageUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public float DiscountAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime UsedAt { get; set; } = DateTime.MinValue;


}

public class DiscountUsageSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public float DiscountAmount { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public DateTime UsedAt { get; set; } = DateTime.MinValue;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

