
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.user.notification.user.notificationmodel;
public class UserNotificationCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string NotificationType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Message { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsRead { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsPushSent { get; set; } = false;


}

public class UserNotificationUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string NotificationType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Message { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsRead { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsPushSent { get; set; } = false;


}

public class UserNotificationSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string NotificationType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Title { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Message { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public bool IsRead { get; set; } = false;

    [StringLength(64, MinimumLength = 0)]
    public bool IsPushSent { get; set; } = false;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

