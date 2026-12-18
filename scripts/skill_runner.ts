import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
