#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
