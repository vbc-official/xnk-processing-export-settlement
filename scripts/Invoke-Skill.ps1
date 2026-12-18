<#
.SYNOPSIS
PowerShell runner for standalone skill repository xnk-processing-export-settlement.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/xnk-processing-export-settlement'
)

$ErrorActionPreference = 'Stop'
$SkillId = '263'
$SkillSlug = 'xnk-processing-export-settlement'
$RepoUrl = 'https://github.com/vbc-official/xnk-processing-export-settlement.git'

$RequiredInputs = @(
    @{ Field = 'Sổ sách kế toán kho (TK 152, 154, 155)'; Detail = 'Số liệu tồn đầu kỳ, nhập trong kỳ, xuất sản xuất, tồn cuối kỳ trên hệ thống kế toán.' },
    @{ Field = 'Dữ liệu tờ khai hải quan VNACCS'; Detail = 'Toàn bộ tờ khai nhập NPL (E21/E31), tờ khai xuất sản phẩm (E52/E62), tờ khai chuyển mục đích sử dụng (nếu có).' },
    @{ Field = 'Định mức thực tế sản xuất (BOM)'; Detail = 'Định mức cấu thành thực tế cho từng mã sản phẩm xuất khẩu (bao gồm cả tỷ lệ hao hụt tự nhiên).' },
    @{ Field = 'Chứng từ xử lý phế liệu, phế phẩm'; Detail = 'Biên bản hủy, tờ khai chuyển tiêu thụ nội địa hoặc xuất trả.' }
)
$Checklist = @(
    'Bảng đối chiếu chuẩn hóa mã hàng và đơn vị tính giữa Kế toán - Kho - Hải quan.',
    'Cấu trúc hoàn chỉnh Mẫu 15/BCQT-NVL, Mẫu 15a/BCQT-SP và Mẫu 16/ĐMTT.',
    'Quy trình kiểm tra chênh lệch tồn kho và xử lý NPL dư thừa/phế liệu.',
    'Lịch nhắc tuân thủ hạn nộp 90 ngày và danh mục chứng từ lưu trữ kiểm toán.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập Báo cáo quyết toán nguyên phụ liệu gia công và sản xuất xuất khẩu'
            Category = 'Xuất Nhập Khẩu, Hải quan & Logistics'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
