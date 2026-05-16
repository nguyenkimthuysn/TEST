#!/bin/bash
# Setup script for search-ad-writer skill
set -e

BASE=".claude/skills/search-ad-writer"
mkdir -p "$BASE/references"
mkdir -p "$BASE/templates"
mkdir -p "$BASE/examples"

# ─────────────────────────────────────────────
# SKILL.md — File chính
# ─────────────────────────────────────────────
cat > "$BASE/SKILL.md" << 'EOF'
# Skill: Search Ad Writer — Viết Responsive Search Ad cho Google Ads

## Mục đích
Tạo 15 headlines + 4 descriptions + paths + URL cho Responsive Search Ad (RSA),
sau đó xuất file Excel chuẩn Google Ads Editor để copy-paste trực tiếp.

---

## ⚡ QUY TẮC VÀNG — Phải áp dụng TRƯỚC KHI viết

1. **Đếm ký tự nghiêm ngặt**: Headline ≤30 ký tự | Description ≤90 ký tự | Path ≤15 ký tự.
   Hiển thị [X/30] hoặc [X/90] bên cạnh mỗi dòng. Không output nếu vượt giới hạn.

2. **Đa dạng nhóm headline**: 15 headlines PHẢI phân bổ theo 5 nhóm:
   - Keyword (3 HL): chứa từ khóa chính / match type
   - Feature (3 HL): tính năng, thông số, đặc điểm nổi bật
   - Benefit (3 HL): lợi ích người dùng nhận được
   - Social Proof (3 HL): số liệu, giải thưởng, đánh giá, thời gian hoạt động
   - CTA / Urgency (3 HL): hành động rõ ràng, tạo sức ép thời gian

3. **Không trùng lặp ý**: Các headlines không được nói cùng 1 ý, dù khác từ.
   Google Ads kết hợp ngẫu nhiên — nếu trùng ý sẽ lãng phí slot.

4. **Description phải standalone**: Mỗi description đọc một mình phải đủ nghĩa,
   vì Google có thể hiển thị chỉ 1 description.

5. **Tối thiểu 2 CTA rõ ràng** trong 4 descriptions:
   VD: "Đăng ký ngay", "Nhận tư vấn miễn phí", "Liên hệ hôm nay".

6. **Path phản ánh landing page**: Path1/Path2 phải khớp với nội dung trang đích
   (VD: /van-phong/quan-1, không dùng Path chung chung như /landing-page).

7. **Đọc best-practices.md TRƯỚC khi viết** để áp dụng các pattern hiệu quả
   và tránh lỗi thường gặp trong ngành cụ thể.

---

## Quy trình 6 bước

### Bước 1 — Thu thập thông tin
Hỏi AM/user các thông tin sau (có thể hỏi 1 lần):
- **Sản phẩm/dịch vụ**: Mô tả ngắn gọn đang quảng cáo là gì?
- **Từ khóa chính**: Top 3-5 từ khóa cần lọc vào headline?
- **USP**: 3 điểm bán hàng mạnh nhất (điểm khác biệt so với đối thủ)?
- **Đối tượng**: Khách hàng mục tiêu là ai?
- **Final URL**: Link trang đích cụ thể?
- **Campaign / Ad Group**: Tên để ghi vào file Excel?
- **Ngành**: Để đọc đúng phần tips trong best-practices.md

### Bước 2 — Đọc tài liệu tham khảo
Đọc các file theo thứ tự:
1. `references/best-practices.md` — Pattern hiệu quả & lỗi cần tránh
2. `references/character-limits.md` — Giới hạn ký tự chính xác
3. `references/brand-voice.md` — Tone & voice (nếu đã được điền)

### Bước 3 — Lên khung 15 headlines
Trước khi viết, liệt kê plan theo 5 nhóm × 3 headlines:
```
Keyword (3):   [concept 1] | [concept 2] | [concept 3]
Feature (3):   [concept 1] | [concept 2] | [concept 3]
Benefit (3):   [concept 1] | [concept 2] | [concept 3]
Social Proof (3): [concept 1] | [concept 2] | [concept 3]
CTA/Urgency (3):  [concept 1] | [concept 2] | [concept 3]
```

### Bước 4 — Viết headlines với đếm ký tự
Viết từng headline, đếm ký tự, hiển thị theo format:
```
[Keyword]
 1. [XX/30] Tên Headline Đây
 2. [XX/30] Headline Thứ Hai
 3. [XX/30] Headline Thứ Ba
[Feature]
 4. [XX/30] ...
```
⚠️ Nếu headline vượt 30 ký tự → viết lại ngay, không giữ nguyên.

### Bước 5 — Viết 4 descriptions với đếm ký tự
```
D1. [XX/90] Description đầy đủ, standalone, có CTA.
D2. [XX/90] ...
D3. [XX/90] ...
D4. [XX/90] ...
```
⚠️ Nếu description vượt 90 ký tự → rút gọn ngay.

### Bước 6 — Xuất file Excel
Sau khi user xác nhận nội dung, chạy lệnh:
```bash
python3 ".claude/skills/search-ad-writer/generate_excel.py" \
  --campaign "{Tên Campaign}" \
  --adgroup "{Tên Ad Group}" \
  --url "{https://final-url.com}" \
  --path1 "{path1}" \
  --path2 "{path2}" \
  --h1 "Headline 1" --h2 "Headline 2" --h3 "Headline 3" \
  --h4 "Headline 4" --h5 "Headline 5" --h6 "Headline 6" \
  --h7 "Headline 7" --h8 "Headline 8" --h9 "Headline 9" \
  --h10 "Headline 10" --h11 "Headline 11" --h12 "Headline 12" \
  --h13 "Headline 13" --h14 "Headline 14" --h15 "Headline 15" \
  --d1 "Description 1" --d2 "Description 2" \
  --d3 "Description 3" --d4 "Description 4"
```
File lưu tại: `ad-copy-{campaign}-{YYYY-MM-DD}.xlsx`

---

## Ví dụ tham khảo
Xem `examples/sample-ads.md` để biết cách headlines + descriptions được viết
cho các ngành phổ biến (BĐS, e-commerce, giáo dục, tài chính).

---

## Lưu ý cuối
- Viết bằng tiếng Việt (trừ khi user yêu cầu tiếng Anh)
- Viết hoa chữ cái đầu mỗi từ trong headline (Title Case)
- Không dùng dấu chấm than (!) cuối headline — Google không khuyến khích
- Dấu chấm than có thể dùng trong description (tối đa 1 lần/description)
EOF

# ─────────────────────────────────────────────
# references/character-limits.md
# ─────────────────────────────────────────────
cat > "$BASE/references/character-limits.md" << 'EOF'
# Giới hạn ký tự Google Ads RSA

## Responsive Search Ad (RSA)

| Thành phần | Số lượng | Giới hạn ký tự |
|---|---|---|
| Headline | 15 (tối đa) | **≤ 30 ký tự** mỗi cái |
| Description | 4 (tối đa) | **≤ 90 ký tự** mỗi cái |
| Path 1 | 1 | **≤ 15 ký tự** |
| Path 2 | 1 | **≤ 15 ký tự** |
| Final URL | 1 | Không giới hạn hiển thị |
| Display URL | Tự động | Domain + Path 1 + Path 2 |

## Lưu ý quan trọng
- Ký tự được tính **sau khi loại bỏ khoảng trắng thừa**
- Dấu câu ĐÃ tính vào giới hạn ký tự (dấu phẩy, chấm, ...)
- Emoji ĐÃ tính (thường tốn 2 ký tự)
- Google hiển thị tối thiểu 3 headlines và 2 descriptions mỗi lượt

## Kiểm tra nhanh
Để đếm ký tự tiếng Việt chính xác (có dấu):
- "Cho Thuê Văn Phòng Quận 1" = 26 ký tự ✅
- "Thuê Văn Phòng Cao Cấp Quận 1 HCM" = 34 ký tự ❌ (vượt 30)
- "Văn Phòng Linh Hoạt – Vào Làm Ngay" = 36 ký tự ❌

## Google Ads Editor — Tên cột import
| Tên cột trong GAE | Nội dung |
|---|---|
| Campaign | Tên chiến dịch |
| Ad Group | Tên nhóm quảng cáo |
| Headline 1 … Headline 15 | 15 headlines |
| Description 1 … Description 4 | 4 descriptions |
| Path 1 / Path 2 | Đường dẫn hiển thị |
| Final URL | URL đích |
| Ad type | Responsive search ad |
EOF

# ─────────────────────────────────────────────
# references/brand-voice.md
# ─────────────────────────────────────────────
cat > "$BASE/references/brand-voice.md" << 'EOF'
# Brand Voice — Hướng dẫn giọng văn thương hiệu

> ℹ️ File này để trống — AM/Planner điền thông tin của từng khách hàng.
> Claude sẽ đọc file này trước khi viết ad copy.

---

## [Tên thương hiệu]

### Tính cách thương hiệu (Brand Personality)
- Ví dụ: Chuyên nghiệp / Thân thiện / Đáng tin / Trẻ trung / Sang trọng
- Điền: ___

### Tone of Voice
- Nên dùng: ___  (VD: ngắn gọn, mạnh mẽ, dùng số liệu)
- Không nên dùng: ___ (VD: hoa mỹ, mơ hồ, quá kỹ thuật)

### Từ ngữ ưa thích (Words to use)
- ___

### Từ ngữ cần tránh (Words to avoid)
- ___

### Câu tagline / slogan hiện tại
- ___

### Ví dụ copy đã được duyệt (nếu có)
- ___

---
## Hướng dẫn sử dụng
1. AM điền thông tin khách hàng vào đây trước khi dùng skill
2. Claude sẽ tự động đọc và áp dụng tone phù hợp
3. Nếu file trống → Claude dùng tone chuyên nghiệp, trung tính làm mặc định
EOF

# ─────────────────────────────────────────────
# references/best-practices.md — Để trống, user tự điền
# ─────────────────────────────────────────────
cat > "$BASE/references/best-practices.md" << 'EOF'
# Best Practices — Google Ads RSA

> ℹ️ File này để AM/Specialist điền kinh nghiệm thực chiến.
> Claude đọc file này TRƯỚC KHI viết để tránh lỗi và áp dụng pattern hiệu quả.

---

## 1. Cấu trúc Headline hiệu quả

### Pattern hoạt động tốt
<!-- Điền các pattern headline đã test và cho kết quả tốt -->
<!-- Ví dụ: "[Số] + [Lợi ích]", "Miễn Phí + [Hành động]", v.v. -->


### Pattern nên tránh
<!-- Điền các dạng headline thường bị Google đánh giá thấp -->


---

## 2. Cách dùng từ khóa trong Headline

### Keyword insertion rules
<!-- Điền quy tắc về cách nhúng keyword vào headline -->
<!-- VD: Keyword phải xuất hiện ở vị trí nào, dạng match type nào -->


### Dynamic keyword insertion (DKI)
<!-- Ghi chú về việc có dùng {KeyWord:Default} hay không -->


---

## 3. Pattern CTA hiệu quả

### CTA tốt theo mục tiêu
<!-- Điền CTA theo từng loại mục tiêu -->
<!-- Lead gen: ... -->
<!-- E-commerce: ... -->
<!-- Brand: ... -->


### CTA nên tránh
<!-- CTA quá chung chung, không tạo urgency -->


---

## 4. Lỗi thường gặp cần tránh

<!-- Điền các lỗi hay gặp từ kinh nghiệm thực chiến -->
<!-- VD: Headlines trùng ý nhau, vượt ký tự, CTA mơ hồ, v.v. -->


---

## 5. Tips theo ngành

### Bất động sản
<!-- Điền tips riêng cho ngành BĐS -->


### E-commerce / Bán lẻ
<!-- Điền tips riêng cho ngành e-commerce -->


### Dịch vụ B2B
<!-- Điền tips riêng cho B2B -->


### F&B
<!-- Điền tips riêng cho F&B -->


### Giáo dục
<!-- Điền tips riêng cho giáo dục -->


### Tài chính / Bảo hiểm
<!-- Điền tips riêng cho tài chính -->


---
## Ghi chú cập nhật
| Ngày | Người cập nhật | Nội dung thêm |
|---|---|---|
| | | |
EOF

# ─────────────────────────────────────────────
# templates/rsa-template.md
# ─────────────────────────────────────────────
cat > "$BASE/templates/rsa-template.md" << 'EOF'
# RSA Template — Khung viết Responsive Search Ad

## Thông tin campaign
- **Campaign**: ___
- **Ad Group**: ___
- **Final URL**: ___
- **Path 1**: ___ (≤15 ký tự)
- **Path 2**: ___ (≤15 ký tự)

---

## Headlines — 15 dòng (≤30 ký tự/dòng)

### Nhóm 1: Keyword (3 headlines — chứa từ khóa chính)
```
H01. [__/30] ___________________________
H02. [__/30] ___________________________
H03. [__/30] ___________________________
```

### Nhóm 2: Feature (3 headlines — tính năng, đặc điểm)
```
H04. [__/30] ___________________________
H05. [__/30] ___________________________
H06. [__/30] ___________________________
```

### Nhóm 3: Benefit (3 headlines — lợi ích người dùng)
```
H07. [__/30] ___________________________
H08. [__/30] ___________________________
H09. [__/30] ___________________________
```

### Nhóm 4: Social Proof (3 headlines — uy tín, số liệu)
```
H10. [__/30] ___________________________
H11. [__/30] ___________________________
H12. [__/30] ___________________________
```

### Nhóm 5: CTA / Urgency (3 headlines — hành động, thời gian)
```
H13. [__/30] ___________________________
H14. [__/30] ___________________________
H15. [__/30] ___________________________
```

---

## Descriptions — 4 dòng (≤90 ký tự/dòng)

```
D1. [__/90] ___________________________________________________________________
D2. [__/90] ___________________________________________________________________
D3. [__/90] ___________________________________________________________________
D4. [__/90] ___________________________________________________________________
```

---

## Checklist trước khi submit
- [ ] Tất cả headlines ≤30 ký tự
- [ ] Tất cả descriptions ≤90 ký tự
- [ ] Paths ≤15 ký tự mỗi cái
- [ ] Có ≥3 headlines chứa từ khóa chính
- [ ] Có ≥2 CTA rõ ràng trong descriptions
- [ ] Không có 2 headlines trùng ý nhau
- [ ] Mỗi description đọc một mình vẫn đủ nghĩa
- [ ] Final URL đang hoạt động và đúng trang đích
EOF

# ─────────────────────────────────────────────
# examples/sample-ads.md
# ─────────────────────────────────────────────
cat > "$BASE/examples/sample-ads.md" << 'EOF'
# Sample RSA Ad Copies — Ví dụ tham khảo

> Các ví dụ dưới đây minh họa cách phân bổ 15 headlines theo 5 nhóm.
> Số trong ngoặc [] là ký tự thực tế.

---

## Ví dụ 1: Cho thuê văn phòng (Office Rental)

**Campaign**: Van-Phong-HCM | **Ad Group**: Cho-Thue-Van-Phong-Q1
**Path**: van-phong / quan-1
**URL**: https://example.com/cho-thue-van-phong-quan-1

### Headlines
```
[Keyword]
H01. [24/30] Cho Thuê Văn Phòng Quận 1
H02. [26/30] Văn Phòng Cho Thuê Linh Hoạt
H03. [28/30] Thuê Văn Phòng HCM Giá Tốt

[Feature]
H04. [26/30] Trọn Gói Điện Nước Internet
H05. [22/30] Hợp Đồng Từ 1 Tháng
H06. [28/30] Vào Làm Việc Ngay Hôm Nay

[Benefit]
H07. [26/30] Tiết Kiệm Chi Phí Setup
H08. [28/30] Không Cọc Dài Hạn Rủi Ro
H09. [22/30] Linh Hoạt Tăng Giảm Số Chỗ

[Social Proof]
H10. [28/30] 500+ Doanh Nghiệp Đang Thuê
H11. [26/30] 5 Tòa Nhà Trung Tâm HCM
H12. [24/30] 10 Năm Kinh Nghiệm

[CTA / Urgency]
H13. [26/30] Xem Văn Phòng Miễn Phí
H14. [22/30] Liên Hệ Ngay Hôm Nay
H15. [28/30] Nhận Báo Giá Trong 30 Phút
```

### Descriptions
```
D1. [88/90] Văn phòng trọn gói từ 5 triệu/tháng. Hợp đồng linh hoạt, không cọc 6 tháng. Xem ngay!
D2. [86/90] 5 tòa nhà tại Q1, Bình Thạnh, Thủ Đức. Diện tích 20–200 sqm. Tư vấn miễn phí 24/7.
D3. [85/90] Phòng họp, lễ tân, internet tốc độ cao — tất cả đã bao gồm trong giá thuê hàng tháng.
D4. [82/90] Hơn 500 doanh nghiệp tin chọn. Vào làm việc ngay hôm nay. Gọi hotline để đặt lịch xem.
```

---

## Ví dụ 2: Khoá học tiếng Anh online (Education)

**Campaign**: Tieng-Anh-Online | **Ad Group**: Hoc-Tieng-Anh-Giao-Tiep
**Path**: tieng-anh / giao-tiep
**URL**: https://example.com/khoa-hoc-tieng-anh-giao-tiep

### Headlines
```
[Keyword]
H01. [26/30] Học Tiếng Anh Giao Tiếp
H02. [28/30] Khoá Học Tiếng Anh Online
H03. [26/30] Tiếng Anh Giao Tiếp Chuẩn

[Feature]
H04. [28/30] Lớp Học 1 Kèm 1 Với Giáo Viên
H05. [24/30] Học Mọi Lúc Mọi Nơi
H06. [26/30] Giáo Trình Chuẩn Cambridge

[Benefit]
H07. [28/30] Tự Tin Giao Tiếp Sau 3 Tháng
H08. [26/30] Nâng Cấp Sự Nghiệp Với Tiếng Anh
H09. [24/30] Từ Mất Gốc Đến Lưu Loát

[Social Proof]
H10. [28/30] 10.000+ Học Viên Đã Thành Công
H11. [24/30] 4.9/5 Sao Từ Học Viên
H12. [26/30] Giáo Viên 5+ Năm Kinh Nghiệm

[CTA / Urgency]
H13. [26/30] Học Thử Miễn Phí 7 Ngày
H14. [28/30] Đăng Ký Ngay – Còn 5 Suất
H15. [24/30] Nhận Lộ Trình Miễn Phí
```

### Descriptions
```
D1. [89/90] Học tiếng Anh giao tiếp 1 kèm 1 với giáo viên bản ngữ. Linh hoạt giờ học. Thử ngay miễn phí!
D2. [87/90] 10.000+ học viên đã lưu loát sau 3–6 tháng. Cam kết đầu ra hoặc hoàn 100% học phí.
D3. [85/90] Giáo trình chuẩn quốc tế, luyện nghe nói đọc viết mỗi buổi. Đăng ký nhận lộ trình hôm nay.
D4. [88/90] Ưu đãi tháng này: giảm 30% học phí + tặng khoá phát âm chuẩn. Số lượng có hạn, đăng ký ngay!
```

---

## Ghi chú khi viết ví dụ mới
- Luôn ghi [XX/30] hoặc [XX/90] để kiểm chứng
- Mỗi nhóm headlines phải rõ ràng về loại (Keyword / Feature / Benefit / Proof / CTA)
- Descriptions nên test nhiều angle khác nhau (giá, lợi ích, social proof, urgency)
EOF

# ─────────────────────────────────────────────
# generate_excel.py
# ─────────────────────────────────────────────
cat > "$BASE/generate_excel.py" << 'PYEOF'
#!/usr/bin/env python3
"""
RSA Excel Generator — Tạo file Excel chuẩn Google Ads Editor
Usage:
  python3 generate_excel.py \
    --campaign "Ten-Campaign" --adgroup "Ten-AdGroup" \
    --url "https://..." --path1 "path1" --path2 "path2" \
    --h1 "HL1" ... --h15 "HL15" \
    --d1 "Desc1" ... --d4 "Desc4"
"""

import argparse
import os
import sys
import re
from datetime import datetime

try:
    import openpyxl
    from openpyxl.styles import PatternFill, Font, Alignment, Border, Side
except ImportError:
    print("Cài openpyxl: pip3 install openpyxl")
    sys.exit(1)

# ── Màu ────────────────────────────────────────
C_TITLE_BG    = "C00000"
C_TITLE_FG    = "FFFFFF"
C_HDR_BG      = "1F4E79"
C_HDR_FG      = "FFFFFF"
C_OK_BG       = "E2EFDA"   # xanh lá nhạt — đạt
C_WARN_BG     = "FCE4D6"   # cam nhạt — cảnh báo
C_HL_BG       = "EBF3FB"   # xanh nhạt — headline rows
C_DESC_BG     = "FFF9F0"   # cam nhạt — description rows
C_PATH_BG     = "F0F0F0"   # xám nhạt — path rows
C_URL_BG      = "FAFAFA"
C_SECTION_BG  = "D9E1F2"   # xanh nhạt đậm hơn — section header
C_WHITE       = "FFFFFF"
C_BORDER      = "BFBFBF"

GROUP_LABELS = {
    1: "Keyword", 2: "Keyword", 3: "Keyword",
    4: "Feature", 5: "Feature", 6: "Feature",
    7: "Benefit", 8: "Benefit", 9: "Benefit",
    10: "Social Proof", 11: "Social Proof", 12: "Social Proof",
    13: "CTA/Urgency", 14: "CTA/Urgency", 15: "CTA/Urgency",
}
GROUP_COLORS = {
    "Keyword":      "E8F5E9",
    "Feature":      "E3F2FD",
    "Benefit":      "FFF3E0",
    "Social Proof": "F3E5F5",
    "CTA/Urgency":  "FCE4D6",
}

def bdr():
    s = Side(style="thin", color=C_BORDER)
    return Border(left=s, right=s, top=s, bottom=s)

def char_count(text: str) -> int:
    return len(text) if text else 0

def status(count: int, limit: int) -> str:
    if count == 0:
        return "⚪ Trống"
    if count <= limit:
        return f"✅ {count}/{limit}"
    return f"❌ {count}/{limit} — VƯỢT!"

def status_bg(count: int, limit: int) -> str:
    if count == 0:
        return C_WHITE
    return C_OK_BG if count <= limit else C_WARN_BG


def build_review_sheet(wb, data: dict):
    """Sheet 1: Review — xem nội dung + đếm ký tự"""
    ws = wb.create_sheet("📋 Review")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 14   # Loại
    ws.column_dimensions["B"].width = 6    # STT
    ws.column_dimensions["C"].width = 18   # Nhóm
    ws.column_dimensions["D"].width = 45   # Nội dung
    ws.column_dimensions["E"].width = 8    # Ký tự
    ws.column_dimensions["F"].width = 8    # Giới hạn
    ws.column_dimensions["G"].width = 16   # Trạng thái

    row = 1

    # Title
    ws.row_dimensions[row].height = 36
    cell = ws.cell(row=row, column=1,
                   value="SEONGON | RSA Ad Copy Review — " + data["campaign"])
    cell.fill = PatternFill("solid", fgColor=C_TITLE_BG)
    cell.font = Font(bold=True, color=C_TITLE_FG, size=13, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=7)
    row += 1

    # Subtitle
    ws.row_dimensions[row].height = 20
    sub = f"Campaign: {data['campaign']}  |  Ad Group: {data['adgroup']}  |  Ngày: {datetime.now().strftime('%d/%m/%Y')}"
    cell = ws.cell(row=row, column=1, value=sub)
    cell.fill = PatternFill("solid", fgColor="FFF9F0")
    cell.font = Font(italic=True, color="666666", size=9, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=7)
    row += 1

    # Column headers
    ws.row_dimensions[row].height = 26
    for col, text in enumerate(["Loại", "STT", "Nhóm", "Nội dung", "Ký tự", "Giới hạn", "Trạng thái"], 1):
        cell = ws.cell(row=row, column=col, value=text)
        cell.fill = PatternFill("solid", fgColor=C_HDR_BG)
        cell.font = Font(bold=True, color=C_HDR_FG, size=10, name="Calibri")
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = bdr()
    row += 1

    def write_row(ws, row, label, stt, group, content, limit, row_bg):
        count = char_count(content)
        values = [label, stt, group, content, count, limit, status(count, limit)]
        bg_cols = [row_bg, row_bg, row_bg, row_bg, row_bg, row_bg, status_bg(count, limit)]
        aligns = ["center", "center", "center", "left", "center", "center", "center"]
        for col, (val, bg, aln) in enumerate(zip(values, bg_cols, aligns), 1):
            cell = ws.cell(row=row, column=col, value=val)
            cell.fill = PatternFill("solid", fgColor=bg)
            cell.font = Font(size=10, name="Calibri", bold=(col == 1))
            cell.alignment = Alignment(horizontal=aln, vertical="center",
                                       wrap_text=(col == 4))
            cell.border = bdr()
        return row + 1

    # ── Section: Headlines ────────────────────
    ws.row_dimensions[row].height = 22
    cell = ws.cell(row=row, column=1, value="  HEADLINES (15)")
    cell.fill = PatternFill("solid", fgColor=C_SECTION_BG)
    cell.font = Font(bold=True, color="1F4E79", size=10, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center")
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=7)
    for c in range(1, 8):
        ws.cell(row=row, column=c).border = bdr()
    row += 1

    for i in range(1, 16):
        ws.row_dimensions[row].height = 24
        grp = GROUP_LABELS[i]
        content = data.get(f"h{i}", "")
        bg = GROUP_COLORS[grp]
        row = write_row(ws, row, "Headline", f"H{i:02d}", grp, content, 30, bg)

    # ── Section: Descriptions ─────────────────
    ws.row_dimensions[row].height = 22
    cell = ws.cell(row=row, column=1, value="  DESCRIPTIONS (4)")
    cell.fill = PatternFill("solid", fgColor=C_SECTION_BG)
    cell.font = Font(bold=True, color="1F4E79", size=10, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center")
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=7)
    for c in range(1, 8):
        ws.cell(row=row, column=c).border = bdr()
    row += 1

    for i in range(1, 5):
        ws.row_dimensions[row].height = 32
        content = data.get(f"d{i}", "")
        row = write_row(ws, row, "Description", f"D{i}", "—", content, 90, C_DESC_BG)

    # ── Section: Paths & URL ──────────────────
    ws.row_dimensions[row].height = 22
    cell = ws.cell(row=row, column=1, value="  PATHS & URL")
    cell.fill = PatternFill("solid", fgColor=C_SECTION_BG)
    cell.font = Font(bold=True, color="1F4E79", size=10, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center")
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=7)
    for c in range(1, 8):
        ws.cell(row=row, column=c).border = bdr()
    row += 1

    ws.row_dimensions[row].height = 24
    row = write_row(ws, row, "Path 1", "—", "—", data.get("path1", ""), 15, C_PATH_BG)
    ws.row_dimensions[row].height = 24
    row = write_row(ws, row, "Path 2", "—", "—", data.get("path2", ""), 15, C_PATH_BG)
    ws.row_dimensions[row].height = 24
    row = write_row(ws, row, "Final URL", "—", "—", data.get("url", ""), 999, C_URL_BG)

    ws.freeze_panes = "A4"
    return ws


def build_gae_sheet(wb, data: dict):
    """Sheet 2: Google Ads Editor — import-ready"""
    ws = wb.create_sheet("📤 Google Ads Editor")
    ws.sheet_view.showGridLines = False

    # Headers theo chuẩn GAE
    headers = (
        ["Campaign", "Ad Group", "Ad type", "Final URL", "Path 1", "Path 2"] +
        [f"Headline {i}" for i in range(1, 16)] +
        [f"Description {i}" for i in range(1, 5)]
    )

    ws.row_dimensions[1].height = 36
    cell = ws.cell(row=1, column=1, value="Google Ads Editor — Import Ready")
    cell.fill = PatternFill("solid", fgColor=C_TITLE_BG)
    cell.font = Font(bold=True, color=C_TITLE_FG, size=12, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=len(headers))

    ws.row_dimensions[2].height = 24
    for col, h in enumerate(headers, 1):
        cell = ws.cell(row=2, column=col, value=h)
        cell.fill = PatternFill("solid", fgColor=C_HDR_BG)
        cell.font = Font(bold=True, color=C_HDR_FG, size=9, name="Calibri")
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = bdr()

    # Data row
    values = (
        [data["campaign"], data["adgroup"], "Responsive search ad",
         data.get("url", ""), data.get("path1", ""), data.get("path2", "")] +
        [data.get(f"h{i}", "") for i in range(1, 16)] +
        [data.get(f"d{i}", "") for i in range(1, 5)]
    )

    ws.row_dimensions[3].height = 40
    for col, val in enumerate(values, 1):
        cell = ws.cell(row=3, column=col, value=val)
        cell.fill = PatternFill("solid", fgColor=C_OK_BG)
        cell.font = Font(size=9, name="Calibri")
        cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
        cell.border = bdr()

    # Column widths
    for col in range(1, 3):
        ws.column_dimensions[chr(64 + col)].width = 20
    ws.column_dimensions["C"].width = 22
    ws.column_dimensions["D"].width = 35
    ws.column_dimensions["E"].width = 14
    ws.column_dimensions["F"].width = 14
    for col in range(7, 22):    # Headlines
        ws.column_dimensions[chr(64 + col) if col < 27 else f"A{chr(64 + col - 26)}"].width = 26
    for col in range(22, 26):   # Descriptions
        letter = chr(64 + col) if col < 27 else f"A{chr(64 + col - 26)}"
        ws.column_dimensions[letter].width = 38

    ws.freeze_panes = "A3"
    return ws


def build_checklist_sheet(wb, data: dict):
    """Sheet 3: Checklist trước khi submit"""
    ws = wb.create_sheet("✅ Checklist")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 50
    ws.column_dimensions["B"].width = 14
    ws.column_dimensions["C"].width = 30

    ws.row_dimensions[1].height = 32
    cell = ws.cell(row=1, column=1, value="Checklist Kiểm Tra Trước Khi Submit")
    cell.fill = PatternFill("solid", fgColor=C_TITLE_BG)
    cell.font = Font(bold=True, color=C_TITLE_FG, size=12, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=3)

    checks = []

    # Check 1–15: Headlines ≤30
    hl_ok = all(char_count(data.get(f"h{i}", "")) <= 30 for i in range(1, 16))
    checks.append(("Tất cả 15 Headlines ≤ 30 ký tự", hl_ok, ""))

    # Check descriptions ≤90
    desc_ok = all(char_count(data.get(f"d{i}", "")) <= 90 for i in range(1, 5))
    checks.append(("Tất cả 4 Descriptions ≤ 90 ký tự", desc_ok, ""))

    # Check paths ≤15
    p1_ok = char_count(data.get("path1", "")) <= 15
    p2_ok = char_count(data.get("path2", "")) <= 15
    checks.append((f"Path 1 ≤ 15 ký tự ({char_count(data.get('path1',''))}/15)", p1_ok, ""))
    checks.append((f"Path 2 ≤ 15 ký tự ({char_count(data.get('path2',''))}/15)", p2_ok, ""))

    # Check Final URL
    url = data.get("url", "")
    url_ok = url.startswith("http")
    checks.append(("Final URL bắt đầu bằng http(s)://", url_ok, url[:40] if url else "—"))

    # Check có đủ 15 headlines
    h_count = sum(1 for i in range(1, 16) if data.get(f"h{i}", "").strip())
    checks.append((f"Đủ 15 Headlines ({h_count}/15)", h_count == 15, ""))

    # Check có đủ 4 descriptions
    d_count = sum(1 for i in range(1, 5) if data.get(f"d{i}", "").strip())
    checks.append((f"Đủ 4 Descriptions ({d_count}/4)", d_count == 4, ""))

    checks.append(("Ad Group name đã điền", bool(data.get("adgroup", "").strip()), ""))
    checks.append(("Campaign name đã điền", bool(data.get("campaign", "").strip()), ""))

    row = 2
    for item, passed, note in checks:
        ws.row_dimensions[row].height = 24
        icon = "✅" if passed else "❌"
        bg = C_OK_BG if passed else C_WARN_BG
        for col, val in enumerate([item, icon, note], 1):
            cell = ws.cell(row=row, column=col, value=val)
            cell.fill = PatternFill("solid", fgColor=bg)
            cell.font = Font(size=10, name="Calibri",
                             bold=(col == 2))
            cell.alignment = Alignment(horizontal="center" if col == 2 else "left",
                                       vertical="center")
            cell.border = bdr()
        row += 1

    return ws


def main():
    parser = argparse.ArgumentParser(description="Tạo RSA Excel chuẩn Google Ads Editor")
    parser.add_argument("--campaign", required=True)
    parser.add_argument("--adgroup", required=True)
    parser.add_argument("--url", required=True)
    parser.add_argument("--path1", default="")
    parser.add_argument("--path2", default="")
    for i in range(1, 16):
        parser.add_argument(f"--h{i}", default="", metavar=f"HL{i}")
    for i in range(1, 5):
        parser.add_argument(f"--d{i}", default="", metavar=f"DESC{i}")
    parser.add_argument("--output", default=".", help="Thư mục lưu file")
    args = parser.parse_args()

    data = vars(args)
    data["campaign"] = args.campaign
    data["adgroup"] = args.adgroup

    # Tạo workbook
    wb = openpyxl.Workbook()
    wb.remove(wb.active)

    build_review_sheet(wb, data)
    build_gae_sheet(wb, data)
    build_checklist_sheet(wb, data)

    # Lưu file
    safe_name = re.sub(r"[^\w\-]", "-", args.campaign)[:30]
    date_str = datetime.now().strftime("%Y-%m-%d")
    filename = f"ad-copy-{safe_name}-{date_str}.xlsx"
    filepath = os.path.join(args.output, filename)
    wb.save(filepath)

    # Báo cáo
    print(f"\n✅ Đã tạo: {filepath}")
    print(f"\n📊 Kiểm tra ký tự:")
    all_ok = True
    for i in range(1, 16):
        h = data.get(f"h{i}", "")
        n = char_count(h)
        flag = "✅" if n <= 30 else "❌ VƯỢT"
        if n > 30:
            all_ok = False
        print(f"  H{i:02d}. [{n:2d}/30] {flag}  {h[:35]}")
    print()
    for i in range(1, 5):
        d = data.get(f"d{i}", "")
        n = char_count(d)
        flag = "✅" if n <= 90 else "❌ VƯỢT"
        if n > 90:
            all_ok = False
        print(f"  D{i}.  [{n:2d}/90] {flag}  {d[:50]}")
    print()
    if all_ok:
        print("🎉 Tất cả nội dung đạt giới hạn ký tự. Sẵn sàng import Google Ads Editor!")
    else:
        print("⚠️  Có dòng vượt giới hạn ký tự — vui lòng chỉnh sửa trước khi submit.")

if __name__ == "__main__":
    main()
PYEOF

chmod +x "$BASE/generate_excel.py"

echo ""
echo "✅ Skill search-ad-writer đã được tạo thành công!"
echo ""
echo "📁 Cấu trúc:"
find "$BASE" -type f | sort | sed 's/^/   /'
echo ""
echo "👉 Sử dụng: /search-ad-writer"
echo "👉 Test Excel: python3 $BASE/generate_excel.py --help"
