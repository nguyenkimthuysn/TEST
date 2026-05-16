# Skill: Keyword Research — Nghiên Cứu Bộ Từ Khóa Google Ads

## Mô Tả

Skill nghiên cứu bộ từ khóa cho Google Ads campaign: thu thập keyword ideas từ MCP keywordtool.io, phân loại theo Search Intent, phân nhóm theo chủ đề, và xuất file `.xlsx` chuẩn để handoff cho copywriter hoặc chạy tiếp skill `search-ad-writer`.

---

## ⚠️ QUOTA WARNING — ĐỌC TRƯỚC KHI CHẠY

**Tài khoản keywordtool.io là tài khoản chung của công ty.**

- Giới hạn: **10 requests/ngày** cho toàn bộ team
- Mỗi lần gọi `keywordtool-suggestions`, `keywordtool-search-volume`, hoặc `keywordtool-analyze-competitors` tốn **1 quota**
- `keywordtool-quota` **KHÔNG tốn quota** — gọi thoải mái để check
- **LUÔN check quota trước khi chạy. LUÔN xác nhận với user trước khi dùng quota.**

---

## Kết Nối Nền Tảng Ngoài

| MCP Server | Tool | Quota | Mô tả |
|---|---|---|---|
| keywordtool.io | `keywordtool-quota` | Miễn phí | Check quota còn lại |
| keywordtool.io | `keywordtool-suggestions` | 1/request | Gợi ý keyword từ seed |
| keywordtool.io | `keywordtool-search-volume` | 1/request | Volume, CPC, competition |
| keywordtool.io | `keywordtool-analyze-competitors` | 1/request | Keyword của đối thủ |

Chi tiết tham số → xem `references/mcp-tools-guide.md`

---

## Quy Trình 7 Bước

### Bước 1 — Thu thập thông tin từ user

Hỏi user các thông tin sau (có thể hỏi cùng lúc):

```
1. Seed keyword là gì? (VD: "tủ lạnh Samsung", "phần mềm kế toán")
2. Tên campaign (để đặt tên file output)
3. Ngành hàng / lĩnh vực kinh doanh
4. Có URL đối thủ cần phân tích không? (tuỳ chọn)
5. Ngưỡng Priority Score tối thiểu để đưa vào danh sách? (mặc định: 40)
```

### Bước 2 — Kiểm tra quota

Gọi `keywordtool-quota` trước mọi thao tác.

```
Tool: keywordtool-quota
Params: (không cần tham số)
```

Hiển thị kết quả quota cho user theo format:
```
📊 Quota hôm nay:
  - Đã dùng: X / 10 requests
  - Còn lại: Y requests
  - Workflow này cần: ~2 requests (suggestions + search-volume)
```

### Bước 3 — Xác nhận với user trước khi dùng quota

**Bắt buộc hỏi xác nhận** trước khi gọi bất kỳ tool nào tốn quota.

```
⚠️ Tiếp tục sẽ dùng ~2 quota của tài khoản công ty.
Còn Y quota hôm nay. Bạn xác nhận chạy không? (y/n)
```

Nếu còn ít hơn 2 quota → cảnh báo rõ ràng, hỏi trước khi tiếp tục.

### Bước 4 — Gọi keywordtool-suggestions

```yaml
Tool: keywordtool-suggestions
Params:
  keyword:          <seed keyword của user>
  platform:         "google"
  country:          "Vietnam"
  language:         "Vietnamese"
  type:             "suggestions"
  category:         "web"
  metrics_location: "Vietnam"
  metrics_language: "vi"
  metrics_currency: "USD"
  metrics_network:  "googlesearchnetwork"
  limit:            100
```

Nếu user cung cấp URL đối thủ → gọi thêm `keywordtool-analyze-competitors` (tốn thêm 1 quota, hỏi xác nhận trước).

### Bước 5 — Phân loại theo Search Intent

Phân loại từng keyword vào 1 trong 4 nhóm intent:

| Intent | Ký hiệu | Ưu tiên |
|---|---|---|
| Informational | INFO | Thấp |
| Commercial | COM | Trung bình |
| Transactional | TRANS | Cao |
| Navigational | NAV | Tuỳ brand |

Xem bộ từ nhận diện chi tiết → `references/intent-classification.md`

### Bước 6 — Phân nhóm theo chủ đề

Nhóm keyword theo chủ đề ngữ nghĩa (semantic cluster):
- Tối đa 15–20 keyword/nhóm
- Cùng nhóm = cùng landing page
- Đặt tên: `[Sản phẩm] - [Đặc điểm]` (VD: `Tủ Lạnh - Giá Rẻ`)

Xem quy tắc phân nhóm chi tiết → `references/keyword-grouping.md`

### Bước 7 — Xuất file Excel

Lưu dữ liệu từ MCP response vào file JSON tạm, sau đó chạy:

```bash
python3 .claude/skills/keyword-research/generate_excel.py \
  --input /tmp/keyword_data.json \
  --output "[Campaign Name]_Keywords_$(date +%Y%m%d).xlsx"
```

File xuất ra 5 sheets:
1. **Summary** — Tổng quan campaign
2. **All Keywords** — Toàn bộ từ khóa + metrics
3. **By Intent** — Phân loại theo Search Intent
4. **By Topic Group** — Phân nhóm theo chủ đề
5. **For Ad Writer** — Danh sách rút gọn cho `search-ad-writer`

---

## Output Mẫu

```
📁 Output file: TuLanh_Samsung_Keywords_20260516.xlsx
  - Sheet 1: Summary         →  Tổng 87 keywords
  - Sheet 2: All Keywords    →  87 rows, 8 cột
  - Sheet 3: By Intent       →  TRANS: 23 | COM: 31 | INFO: 28 | NAV: 5
  - Sheet 4: By Topic Group  →  8 nhóm chủ đề
  - Sheet 5: For Ad Writer   →  Top 30 (Priority Score ≥ 40)
```

---

## Liên Kết Với Skill Khác

**Sau khi hoàn thành keyword research:**

Sheet **For Ad Writer** được thiết kế để handoff trực tiếp vào skill `search-ad-writer`:
- Cột `Keyword` → dùng làm seed để viết headline/description
- Cột `Intent` → xác định tone và CTA
- Cột `Topic Group` → gợi ý Ad Group structure

Gợi ý user: *"Bạn có muốn chạy tiếp skill `/search-ad-writer` để viết RSA ads cho các keyword này không?"*

---

## Tham Khảo Nội Bộ

- `references/mcp-tools-guide.md` — Tham số chi tiết 4 MCP tools
- `references/keyword-grouping.md` — Quy tắc phân nhóm & đặt tên
- `references/intent-classification.md` — Bộ từ nhận diện search intent
- `generate_excel.py` — Script xuất file .xlsx 5 sheets
