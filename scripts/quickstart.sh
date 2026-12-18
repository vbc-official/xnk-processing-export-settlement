#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="263"
SKILL_SLUG="xnk-processing-export-settlement"
REPO_URL="https://github.com/vbc-official/xnk-processing-export-settlement.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Sổ sách kế toán kho (TK 152, 154, 155)" "Số liệu tồn đầu kỳ, nhập trong kỳ, xuất sản xuất, tồn cuối kỳ trên hệ thống kế toán."
  printf '  - %s: %s\n' "Dữ liệu tờ khai hải quan VNACCS" "Toàn bộ tờ khai nhập NPL (E21/E31), tờ khai xuất sản phẩm (E52/E62), tờ khai chuyển mục đích sử dụng (nếu có)."
  printf '  - %s: %s\n' "Định mức thực tế sản xuất (BOM)" "Định mức cấu thành thực tế cho từng mã sản phẩm xuất khẩu (bao gồm cả tỷ lệ hao hụt tự nhiên)."
  printf '  - %s: %s\n' "Chứng từ xử lý phế liệu, phế phẩm" "Biên bản hủy, tờ khai chuyển tiêu thụ nội địa hoặc xuất trả."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng đối chiếu chuẩn hóa mã hàng và đơn vị tính giữa Kế toán - Kho - Hải quan."
  printf '%s\n' "2. [ ] Cấu trúc hoàn chỉnh Mẫu 15/BCQT-NVL, Mẫu 15a/BCQT-SP và Mẫu 16/ĐMTT."
  printf '%s\n' "3. [ ] Quy trình kiểm tra chênh lệch tồn kho và xử lý NPL dư thừa/phế liệu."
  printf '%s\n' "4. [ ] Lịch nhắc tuân thủ hạn nộp 90 ngày và danh mục chứng từ lưu trữ kiểm toán."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
