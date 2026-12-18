# Lập Báo cáo quyết toán nguyên phụ liệu gia công và sản xuất xuất khẩu

> **Nhóm chuyên môn:** Xuất Nhập Khẩu, Hải quan & Logistics | **Kho độc lập:** `vbc-official/xnk-processing-export-settlement` | **Giấy phép:** MIT

Hướng dẫn quản lý định mức, theo dõi nhập-xuất-tồn nguyên phụ liệu (NPL) và thành phẩm theo quy định hải quan, lập Báo cáo quyết toán cuối năm tài chính (Mẫu 15/BCQT-NVL, 15a/BCQT-SP, 16/ĐMTT) đúng hạn 90 ngày.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập Báo cáo quyết toán nguyên phụ liệu gia công và sản xuất xuất khẩu** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Đối với doanh nghiệp hoạt động theo loại hình Gia công (E21/E52) hoặc Sản xuất xuất khẩu - SXXK (E31/E62) hoặc Doanh nghiệp chế xuất (DNCX).
- Khi kết thúc năm tài chính cần lập Báo cáo quyết toán tình hình sử dụng NPL nộp cho cơ quan hải quan (chậm nhất ngày thứ 90 sau kết thúc năm tài chính).
- Khi chuẩn bị giải thể, sáp nhập, kết thúc hợp đồng gia công hoặc xử lý phế liệu, phế phẩm, nguyên liệu dư thừa.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `xnk-processing-export-settlement` để thực hiện: Lập Báo cáo quyết toán nguyên phụ liệu gia công và sản xuất xuất khẩu."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập Báo cáo quyết toán nguyên phụ liệu gia công và sản xuất xuất khẩu."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập Báo cáo quyết toán nguyên phụ liệu gia công và sản xuất xuất khẩu."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Thông tư 38/2015/TT-BTC và Thông tư 39/2018/TT-BTC (Điều 60 về Báo cáo quyết toán, Điều 55 về Định mức thực tế).
- Luật Thuế xuất khẩu, thuế nhập khẩu 2016 và Nghị định 134/2016/NĐ-CP (sửa đổi bởi Nghị định 18/2021/NĐ-CP) về điều kiện miễn thuế hàng gia công/SXXK.
- Hệ thống mẫu biểu: Mẫu 15/BCQT-NVL/GSQL, Mẫu 15a/BCQT-SP/GSQL, Mẫu 16/ĐMTT-GSQL.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Sổ sách kế toán kho (TK 152, 154, 155)** | Số liệu tồn đầu kỳ, nhập trong kỳ, xuất sản xuất, tồn cuối kỳ trên hệ thống kế toán. |
| **Dữ liệu tờ khai hải quan VNACCS** | Toàn bộ tờ khai nhập NPL (E21/E31), tờ khai xuất sản phẩm (E52/E62), tờ khai chuyển mục đích sử dụng (nếu có). |
| **Định mức thực tế sản xuất (BOM)** | Định mức cấu thành thực tế cho từng mã sản phẩm xuất khẩu (bao gồm cả tỷ lệ hao hụt tự nhiên). |
| **Chứng từ xử lý phế liệu, phế phẩm** | Biên bản hủy, tờ khai chuyển tiêu thụ nội địa hoặc xuất trả. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Sổ sách kế toán kho (TK 152, 154, 155)": "<Số liệu tồn đầu kỳ, nhập trong kỳ, xuất sản xuất>",
  "Dữ liệu tờ khai hải quan VNACCS": "<Toàn bộ tờ khai nhập NPL (E21/E31), tờ khai xuất>",
  "Định mức thực tế sản xuất (BOM)": "<Định mức cấu thành thực tế cho từng mã sản phẩm >",
  "Chứng từ xử lý phế liệu, phế phẩm": "<Biên bản hủy, tờ khai chuyển tiêu thụ nội địa ho>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Chuẩn hóa mã nguyên phụ liệu và mã sản phẩm giữa Kho - Kế toán - Hải quan
  - Đảm bảo 1 mã NPL/Sản phẩm dùng thống nhất từ lúc khai báo hải quan đến lúc nhập kho kế toán (hoặc phải có bảng quy đổi mã tương đương rõ ràng).
  - Thống nhất đơn vị tính (kg, mét, cái) giữa tờ khai hải quan và sổ sách kế toán.

### Bước 2: Đối chiếu lượng nhập - xuất - tồn giữa Sổ kế toán và Hệ thống Hải quan
  - Kiểm tra tổng lượng NPL nhập khẩu trên tờ khai E21/E31 khớp với lượng nhập kho trên TK 152.
  - Kiểm tra tổng lượng sản phẩm xuất khẩu trên tờ khai E52/E62 khớp với lượng xuất kho thành phẩm trên TK 155.

### Bước 3: Xác định Định mức thực tế (Mẫu 16) và lượng NPL đã sử dụng
  - Tính tổng NPL tiêu hao thực tế = Sản lượng sản phẩm sản xuất x Định mức thực tế (bao gồm hao hụt).
  - Giải trình rõ mọi biến động định mức giữa các mã hàng hoặc giữa các đơn hàng.

### Bước 4: Lập bộ Báo cáo quyết toán (Mẫu 15, 15a, 16) và Kiểm tra chênh lệch
  - Kiểm tra công thức cân đối: Tồn đầu kỳ + Nhập trong kỳ - Xuất sản xuất - Xuất trả/Chuyển tiêu thụ nội địa = Tồn cuối kỳ.
  - Nếu có chênh lệch âm hoặc dương bất thường, tìm nguyên nhân (sai đơn vị tính, quên trừ phế phẩm, nhầm mã loại hình...) trước khi nộp.

### Bước 5: Nộp báo cáo qua hệ thống và lưu trữ hồ sơ giải trình
  - Nộp Báo cáo quyết toán trên hệ thống hải quan điện tử chậm nhất vào ngày thứ 90 kể từ ngày kết thúc năm tài chính (thường là 31/03 hàng năm).
  - Lưu giữ lệnh sản xuất, phiếu xuất kho, bảng tính định mức thực tế để phục vụ kiểm tra sau thông quan.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nguyên tắc vàng: Tồn đầu + Nhập trong kỳ - Tái xuất/Chuyển tiêu thụ - Xuất để sản xuất = Tồn cuối kỳ (không được phép tồn âm).
- Với loại hình SXXK (E31): Chỉ được miễn thuế đối với phần NPL thực tế tạo thành sản phẩm đã xuất khẩu; phần NPL bán nội địa hoặc tiêu hủy/dư thừa không xuất khẩu phải kê khai nộp đủ thuế NK và VAT.
- Hạn chót nộp BCQT: Ngày thứ 90 kể từ ngày kết thúc năm tài chính.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Bộ phận XNK tự ước lượng định mức để làm báo cáo mà không khớp với số liệu xuất kho thực tế của Kế toán sản xuất (TK 152, 154, 155), dẫn đến lệch tồn kho hàng loạt khi hải quan kiểm tra.
- [!] Khai báo khác đơn vị tính giữa tờ khai hải quan (ví dụ: Cuộn) và phần mềm kế toán (ví dụ: Mét) nhưng không có bảng quy đổi chuẩn.
- [!] Quên khai tờ khai chuyển mục đích sử dụng (A42) khi bán phế liệu/NPL dư thừa vào thị trường nội địa, bị coi là trốn thuế.

### Checklist đầu ra bắt buộc
- [ ] Bảng đối chiếu chuẩn hóa mã hàng và đơn vị tính giữa Kế toán - Kho - Hải quan.
- [ ] Cấu trúc hoàn chỉnh Mẫu 15/BCQT-NVL, Mẫu 15a/BCQT-SP và Mẫu 16/ĐMTT.
- [ ] Quy trình kiểm tra chênh lệch tồn kho và xử lý NPL dư thừa/phế liệu.
- [ ] Lịch nhắc tuân thủ hạn nộp 90 ngày và danh mục chứng từ lưu trữ kiểm toán.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/xnk-processing-export-settlement.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\xnk-processing-export-settlement` (Windows) hoặc `~/.gemini/config/plugins/xnk-processing-export-settlement` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/xnk-processing-export-settlement/` vào `.agents/skills/xnk-processing-export-settlement` hoặc `.claude/skills/xnk-processing-export-settlement`.

### Cấu trúc tệp trong Repository
```text
xnk-processing-export-settlement/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/xnk-processing-export-settlement/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
