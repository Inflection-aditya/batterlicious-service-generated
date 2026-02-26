
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.products.productsmodel;
public class ProductsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductDescription { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductImage { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Price { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsAvailable { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Weight { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float FinalPrice { get; set; } = 0f;


}

public class ProductsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductDescription { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductImage { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Price { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsAvailable { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ProductType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Weight { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float FinalPrice { get; set; } = 0f;


}

public class ProductsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string ProductName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string ProductDescription { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string ProductImage { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public float Price { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public bool IsAvailable { get; set; } = false;

    [StringLength(64, MinimumLength = 0)]
    public string ProductType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public float Weight { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float FinalPrice { get; set; } = 0f;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

