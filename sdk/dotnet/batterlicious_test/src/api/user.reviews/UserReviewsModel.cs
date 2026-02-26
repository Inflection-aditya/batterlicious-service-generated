
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.user.reviews.user.reviewsmodel;
public class UserReviewsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReviewType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int OverallRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int FoodQualityRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int PackagingRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int ValueRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int ServiceRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReviewTitle { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReviewText { get; set; } = string.Empty;


}

public class UserReviewsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReviewType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int OverallRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int FoodQualityRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int PackagingRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int ValueRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int ServiceRating { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReviewTitle { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReviewText { get; set; } = string.Empty;


}

public class UserReviewsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string ReviewType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int OverallRating { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int FoodQualityRating { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int PackagingRating { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int ValueRating { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int ServiceRating { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public string ReviewTitle { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string ReviewText { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

