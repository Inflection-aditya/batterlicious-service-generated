
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.user.wallets.user.walletsmodel;
public class UserWalletsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Balance { get; set; } = 0f;


}

public class UserWalletsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Balance { get; set; } = 0f;


}

public class UserWalletsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public float Balance { get; set; } = 0f;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

