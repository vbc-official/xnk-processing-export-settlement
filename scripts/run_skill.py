#!/usr/bin/env python3
"""Python runner and input validator for xnk-processing-export-settlement."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "263",
  "slug": "xnk-processing-export-settlement",
  "title": "Lập Báo cáo quyết toán nguyên phụ liệu gia công và sản xuất xuất khẩu",
  "description": "Hướng dẫn quản lý định mức, theo dõi nhập-xuất-tồn nguyên phụ liệu (NPL) và thành phẩm theo quy định hải quan, lập Báo cáo quyết toán cuối năm tài chính (Mẫu 15/BCQT-NVL, 15a/BCQT-SP, 16/ĐMTT) đúng hạn 90 ngày.",
  "category": "Xuất Nhập Khẩu, Hải quan & Logistics",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Sổ sách kế toán kho (TK 152, 154, 155)",
      "detail": "Số liệu tồn đầu kỳ, nhập trong kỳ, xuất sản xuất, tồn cuối kỳ trên hệ thống kế toán."
    },
    {
      "field": "Dữ liệu tờ khai hải quan VNACCS",
      "detail": "Toàn bộ tờ khai nhập NPL (E21/E31), tờ khai xuất sản phẩm (E52/E62), tờ khai chuyển mục đích sử dụng (nếu có)."
    },
    {
      "field": "Định mức thực tế sản xuất (BOM)",
      "detail": "Định mức cấu thành thực tế cho từng mã sản phẩm xuất khẩu (bao gồm cả tỷ lệ hao hụt tự nhiên)."
    },
    {
      "field": "Chứng từ xử lý phế liệu, phế phẩm",
      "detail": "Biên bản hủy, tờ khai chuyển tiêu thụ nội địa hoặc xuất trả."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Chuẩn hóa mã nguyên phụ liệu và mã sản phẩm giữa Kho - Kế toán - Hải quan",
      "actions": [
        "Đảm bảo 1 mã NPL/Sản phẩm dùng thống nhất từ lúc khai báo hải quan đến lúc nhập kho kế toán (hoặc phải có bảng quy đổi mã tương đương rõ ràng).",
        "Thống nhất đơn vị tính (kg, mét, cái) giữa tờ khai hải quan và sổ sách kế toán."
      ]
    },
    {
      "stepTitle": "Đối chiếu lượng nhập - xuất - tồn giữa Sổ kế toán và Hệ thống Hải quan",
      "actions": [
        "Kiểm tra tổng lượng NPL nhập khẩu trên tờ khai E21/E31 khớp với lượng nhập kho trên TK 152.",
        "Kiểm tra tổng lượng sản phẩm xuất khẩu trên tờ khai E52/E62 khớp với lượng xuất kho thành phẩm trên TK 155."
      ]
    },
    {
      "stepTitle": "Xác định Định mức thực tế (Mẫu 16) và lượng NPL đã sử dụng",
      "actions": [
        "Tính tổng NPL tiêu hao thực tế = Sản lượng sản phẩm sản xuất x Định mức thực tế (bao gồm hao hụt).",
        "Giải trình rõ mọi biến động định mức giữa các mã hàng hoặc giữa các đơn hàng."
      ]
    },
    {
      "stepTitle": "Lập bộ Báo cáo quyết toán (Mẫu 15, 15a, 16) và Kiểm tra chênh lệch",
      "actions": [
        "Kiểm tra công thức cân đối: Tồn đầu kỳ + Nhập trong kỳ - Xuất sản xuất - Xuất trả/Chuyển tiêu thụ nội địa = Tồn cuối kỳ.",
        "Nếu có chênh lệch âm hoặc dương bất thường, tìm nguyên nhân (sai đơn vị tính, quên trừ phế phẩm, nhầm mã loại hình...) trước khi nộp."
      ]
    },
    {
      "stepTitle": "Nộp báo cáo qua hệ thống và lưu trữ hồ sơ giải trình",
      "actions": [
        "Nộp Báo cáo quyết toán trên hệ thống hải quan điện tử chậm nhất vào ngày thứ 90 kể từ ngày kết thúc năm tài chính (thường là 31/03 hàng năm).",
        "Lưu giữ lệnh sản xuất, phiếu xuất kho, bảng tính định mức thực tế để phục vụ kiểm tra sau thông quan."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc vàng: Tồn đầu + Nhập trong kỳ - Tái xuất/Chuyển tiêu thụ - Xuất để sản xuất = Tồn cuối kỳ (không được phép tồn âm).",
    "Với loại hình SXXK (E31): Chỉ được miễn thuế đối với phần NPL thực tế tạo thành sản phẩm đã xuất khẩu; phần NPL bán nội địa hoặc tiêu hủy/dư thừa không xuất khẩu phải kê khai nộp đủ thuế NK và VAT.",
    "Hạn chót nộp BCQT: Ngày thứ 90 kể từ ngày kết thúc năm tài chính."
  ],
  "pitfalls": [
    "Bộ phận XNK tự ước lượng định mức để làm báo cáo mà không khớp với số liệu xuất kho thực tế của Kế toán sản xuất (TK 152, 154, 155), dẫn đến lệch tồn kho hàng loạt khi hải quan kiểm tra.",
    "Khai báo khác đơn vị tính giữa tờ khai hải quan (ví dụ: Cuộn) và phần mềm kế toán (ví dụ: Mét) nhưng không có bảng quy đổi chuẩn.",
    "Quên khai tờ khai chuyển mục đích sử dụng (A42) khi bán phế liệu/NPL dư thừa vào thị trường nội địa, bị coi là trốn thuế."
  ],
  "checklist": [
    "Bảng đối chiếu chuẩn hóa mã hàng và đơn vị tính giữa Kế toán - Kho - Hải quan.",
    "Cấu trúc hoàn chỉnh Mẫu 15/BCQT-NVL, Mẫu 15a/BCQT-SP và Mẫu 16/ĐMTT.",
    "Quy trình kiểm tra chênh lệch tồn kho và xử lý NPL dư thừa/phế liệu.",
    "Lịch nhắc tuân thủ hạn nộp 90 ngày và danh mục chứng từ lưu trữ kiểm toán."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
