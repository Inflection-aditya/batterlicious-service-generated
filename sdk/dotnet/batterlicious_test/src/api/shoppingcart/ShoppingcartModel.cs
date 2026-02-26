
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.shoppingcart.shoppingcartmodel;
public class ShoppingcartCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float UnitPrice { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string SpecialInstructions { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime AddedAt { get; set; } = DateTime.MinValue;


}

public class ShoppingcartUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float UnitPrice { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string SpecialInstructions { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime AddedAt { get; set; } = DateTime.MinValue;


}

public class ShoppingcartSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public float UnitPrice { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public string SpecialInstructions { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public DateTime AddedAt { get; set; } = DateTime.MinValue;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

