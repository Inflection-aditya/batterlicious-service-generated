
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.product.categories.product.categoriesmodel;
public class ProductCategoriesCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CategoryName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CategoryImage { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsActive { get; set; } = false;


}

public class ProductCategoriesUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CategoryName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CategoryImage { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsActive { get; set; } = false;


}

public class ProductCategoriesSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string CategoryName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string CategoryImage { get; set; } = string.Empty;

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

