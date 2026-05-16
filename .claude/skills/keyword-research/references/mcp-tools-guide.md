# MCP Tools Guide — keywordtool.io

## Tổng Quan 4 Tools

### 1. `keywordtool-quota`
**Mục đích:** Kiểm tra số request đã dùng và còn lại trong ngày.  
**Không tốn quota.** Gọi đầu tiên trong mọi workflow.

```yaml
# Không cần tham số
```

**Kết quả trả về:** Requests used / requests allowed cho mỗi loại tool.

---

### 2. `keywordtool-suggestions`
**Mục đích:** Tạo ý tưởng keyword từ một seed keyword.  
**Tốn 1 quota/request.**

```yaml
keyword:           "tủ lạnh Samsung"       # Seed keyword, bắt buộc, tối đa 80 ký tự
platform:          "google"                # "google" hoặc "bing"
country:           "Vietnam"               # KHÔNG tự suy diễn — chỉ đặt khi user nói rõ
language:          "Vietnamese"            # Tên đầy đủ, không dùng mã ngôn ngữ
type:              "suggestions"           # suggestions | questions | related | prepositions
category:          "web"                   # web | i (Images) | n (News) | yt (YouTube) | sh (Shopping)
metrics_location:  "Vietnam"               # Vị trí địa lý cho volume data
metrics_language:  "vi"                    # Mã ngôn ngữ: "vi", "en"
metrics_currency:  "USD"                   # MCP chỉ hỗ trợ USD
metrics_network:   "googlesearchnetwork"   # Mạng tìm kiếm
limit:             100                     # 1–1000, mặc định 100
next_page:         0                       # Phân trang (0-based)
exclude:           []                      # Keyword muốn loại trừ
```

**4 kiểu `type`:**
| Type | Ví dụ output |
|------|-------------|
| `suggestions` | "tủ lạnh Samsung inverter", "tủ lạnh Samsung 2 cánh" |
| `questions` | "tủ lạnh Samsung có tốt không", "cách dùng tủ lạnh Samsung" |
| `related` | Keyword liên quan từ ads data |
| `prepositions` | "tủ lạnh Samsung cho gia đình", "tủ lạnh Samsung giá rẻ" |

---

### 3. `keywordtool-search-volume`
**Mục đích:** Lấy search volume, CPC, competition cho list keyword có sẵn.  
**Tốn 1 quota/request. Batch tối đa 1000 keyword vào 1 request.**

```yaml
keyword:           ["tủ lạnh Samsung", "tủ lạnh LG", "mua tủ lạnh"]  # Mảng, bắt buộc
platform:          "google"
metrics_location:  "Vietnam"
metrics_language:  "vi"
metrics_currency:  "USD"
metrics_network:   "googlesearchnetwork"
country:           "Global / Worldwide"    # Không tự suy diễn
```

> **Quan trọng:** Luôn batch tất cả keyword vào **1 request duy nhất** thay vì gọi nhiều lần. Tiết kiệm quota tối đa.

---

### 4. `keywordtool-analyze-competitors`
**Mục đích:** Phân tích keyword mà một URL/domain đang target.  
**Tốn 1 quota/request. Chỉ dùng cho Google.**

```yaml
keyword:           "competitor.com"        # URL hoặc domain, chỉ 1 URL/request
metrics_location:  "Vietnam"
metrics_language:  "vi"
metrics_currency:  "USD"
metrics_network:   "googlesearchnetwork"
limit:             100
next_page:         0
exclude:           []
```

> ⚠️ **Lưu ý:** Nếu platform là Bing + input là URL → dùng `keywordtool-suggestions` với `type="related"` thay thế.

---

## Workflow Chuẩn

### Workflow 1 — Nghiên cứu từ đầu (2 quota)
```
1. keywordtool-quota          → kiểm tra quota
2. keywordtool-suggestions    → lấy 100 keyword ideas
3. keywordtool-search-volume  → verify volume cho list (1 batch)
```

### Workflow 2 — Phân tích đối thủ (2 quota)
```
1. keywordtool-quota                  → kiểm tra quota
2. keywordtool-analyze-competitors    → lấy KW của đối thủ
3. keywordtool-search-volume          → verify metrics (1 batch)
```

### Workflow 3 — Tiết kiệm quota tối đa (1 quota)
```
1. keywordtool-quota          → kiểm tra quota
2. keywordtool-suggestions    → lấy KW + volume trong 1 call
   (suggestions đã trả về volume nếu có metrics_location)
```

---

## Tham Số Mặc Định — Thị Trường Việt Nam

```yaml
country:          "Vietnam"
language:         "Vietnamese"
metrics_currency: "USD"
metrics_network:  "googlesearchnetwork"
metrics_location: "Vietnam"
metrics_language: "vi"
limit:            100
platform:         "google"
```

---

## Xử Lý Lỗi Rate Limit (429)

```
Lỗi: HTTP 429 Too Many Requests
→ Dừng gọi tool ngay lập tức
→ Chờ 60 giây
→ Gọi keywordtool-quota để kiểm tra lại
→ Nếu còn quota: thử lại 1 lần duy nhất
→ Nếu vẫn lỗi: thông báo user, dừng hẳn
```

---

## Best Practice Tiết Kiệm Quota

1. **Batch keywords** — Không gọi `search-volume` nhiều lần cho từng keyword riêng lẻ. Gom hết vào 1 request.
2. **Dùng suggestions thay vì hai bước** — `keywordtool-suggestions` đã có volume cơ bản nếu set `metrics_location`.
3. **Giới hạn `limit=100`** — Đủ để phân tích, không lãng phí quota lấy 1000 KW cho campaign nhỏ.
4. **Không gọi `quota` lặp** — Gọi 1 lần ở đầu là đủ, kết quả không thay đổi trong khi chạy skill.
5. **Ưu tiên `suggestions` type `related`** — Trả về KW chất lượng cao hơn `suggestions` thông thường.
6. **Dùng `exclude`** — Loại trừ branded keyword hoặc KW không liên quan để data sạch hơn.
