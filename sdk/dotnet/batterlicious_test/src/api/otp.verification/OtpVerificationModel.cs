
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.otp.verification.otp.verificationmodel;
public class OtpVerificationCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Otp { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Purpose { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsVerified { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Attempts { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime ExpiresAt { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime VerifiedAt { get; set; } = DateTime.MinValue;


}

public class OtpVerificationUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Otp { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Purpose { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsVerified { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Attempts { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime ExpiresAt { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime VerifiedAt { get; set; } = DateTime.MinValue;


}

public class OtpVerificationSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string Phone { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Otp { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Purpose { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public bool IsVerified { get; set; } = false;

    [StringLength(64, MinimumLength = 0)]
    public int Attempts { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public DateTime ExpiresAt { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public DateTime VerifiedAt { get; set; } = DateTime.MinValue;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

