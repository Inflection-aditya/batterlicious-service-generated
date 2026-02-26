
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.product.variants.product.variantsmodel;
public class ProductVariantsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VariantName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VariantType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PriceAdjustments { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int StockQuantity { get; set; } = 0;


}

public class ProductVariantsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VariantName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VariantType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PriceAdjustments { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int StockQuantity { get; set; } = 0;


}

public class ProductVariantsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string VariantName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string VariantType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string PriceAdjustments { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int StockQuantity { get; set; } = 0;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

