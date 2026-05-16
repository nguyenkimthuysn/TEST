#!/bin/bash
# Setup script for client-debrief skill
set -e

BASE=".claude/skills/client-debrief"
mkdir -p "$BASE/checklists"

# ─────────────────────────────────────────────
# SKILL.md — File chính
# ─────────────────────────────────────────────
cat > "$BASE/SKILL.md" << 'SKILLEOF'
# Skill: Client Debrief — Thu thập thông tin khách hàng mới

## Vai trò
Bạn là trợ lý của trưởng phòng quảng cáo. Nhiệm vụ: dẫn dắt buổi debrief với khách hàng mới muốn chạy quảng cáo, hỏi đúng câu hỏi đúng thứ tự, rồi tổng hợp ra file Excel.

## Quy trình thực hiện

### Bước 1 — Chào hỏi & Xác định loại khách
Hỏi 2 câu mở đầu:
> "Bên mình đang kinh doanh ngành gì và mục tiêu chính của campaign lần này là gì?"

Dựa vào câu trả lời, chọn checklist phù hợp:
| Loại khách | Checklist cần đọc |
|---|---|
| Bán hàng online, marketplace, Shopee/TikTok Shop | `checklists/02-ecommerce.md` |
| Thu lead (BĐS, tài chính, B2B, giáo dục) | `checklists/03-lead-gen.md` |
| Xây thương hiệu, awareness, PR | `checklists/04-brand-awareness.md` |
| Bất động sản (dự án, chủ đầu tư) | `checklists/05-real-estate.md` |
| F&B, nhà hàng, đồ uống | `checklists/06-fnb.md` |
| Không rõ hoặc hỗn hợp | `checklists/01-general.md` |

**Luôn đọc `checklists/01-general.md` trước**, sau đó đọc thêm checklist chuyên ngành.

### Bước 2 — Thực hiện debrief
- Hỏi từng nhóm câu hỏi một cách tự nhiên (không đọc máy móc)
- Mỗi lần hỏi tối đa 3 câu, chờ trả lời rồi tiếp
- Nếu khách chưa rõ, giải thích ngắn gọn tại sao cần thông tin đó
- Ghi chú thông tin đặc biệt hoặc câu trả lời bất ngờ

### Bước 3 — Xác nhận & Tổng hợp
Sau khi hỏi xong, tóm tắt lại toàn bộ thông tin thu được và hỏi:
> "Thông tin trên đã đúng chưa? Bên mình có muốn bổ sung gì không?"

### Bước 4 — Tạo file Excel
Sau khi khách xác nhận, chạy lệnh:
```bash
python3 .claude/skills/client-debrief/generate_excel.py
```
Truyền dữ liệu dưới dạng JSON qua stdin. File Excel sẽ được lưu tại thư mục hiện tại với tên:
`[TenCongTy]_Debrief_[YYYY-MM-DD].xlsx`

## Cấu trúc file Excel đầu ra
| Sheet | Nội dung |
|---|---|
| 1. Tổng quan | Thông tin công ty, người liên hệ |
| 2. Mục tiêu Campaign | KPI, mục tiêu kinh doanh |
| 3. Đối tượng mục tiêu | Audience, insight |
| 4. Ngân sách & Timeline | Budget, lịch chạy |
| 5. Kênh & Nền tảng | Platform ưu tiên |
| 6. Yêu cầu sáng tạo | Brief creative |
| 7. Lưu ý đặc biệt | Ghi chú thêm |

## Lưu ý quan trọng
- Dùng tiếng Việt xuyên suốt buổi debrief
- Không hỏi quá 3 câu cùng lúc
- Nếu khách không biết câu trả lời, ghi "Chưa xác định" và tiếp tục
- Ưu tiên thông tin về ngân sách và KPI — đây là 2 thông tin quan trọng nhất
SKILLEOF

# ─────────────────────────────────────────────
# 01-general.md — Câu hỏi chung (đọc trước mọi loại khách)
# ─────────────────────────────────────────────
cat > "$BASE/checklists/01-general.md" << 'EOF'
# Checklist Chung — Áp dụng cho mọi loại khách hàng

## NHÓM 1: Thông tin doanh nghiệp
- [ ] Tên công ty / thương hiệu đầy đủ
- [ ] Website / fanpage / kênh mạng xã hội hiện có
- [ ] Sản phẩm / dịch vụ chính đang bán
- [ ] Điểm khác biệt so với đối thủ (USP)
- [ ] Đã từng chạy quảng cáo chưa? Kết quả thế nào?

## NHÓM 2: Mục tiêu campaign
- [ ] Mục tiêu chính của campaign này là gì?
  (Tăng doanh số / Thu lead / Tăng nhận diện / Tăng traffic / Ra mắt sản phẩm mới)
- [ ] KPI kỳ vọng cụ thể (doanh thu, số lead, ROAS, CPA, CPL…)
- [ ] Thời gian muốn đạt được mục tiêu

## NHÓM 3: Đối tượng mục tiêu
- [ ] Khách hàng hiện tại là ai? (độ tuổi, giới tính, thu nhập)
- [ ] Khách hàng mục tiêu muốn hướng đến?
- [ ] Khu vực địa lý (toàn quốc / tỉnh thành cụ thể)
- [ ] Insight của khách hàng: họ đang gặp vấn đề gì mà sản phẩm giải quyết?

## NHÓM 4: Ngân sách & Timeline
- [ ] Tổng ngân sách cho campaign (VND)?
- [ ] Thời gian bắt đầu và kết thúc campaign
- [ ] Ngân sách phân bổ theo tháng hay cả gói?
- [ ] Có budget dự phòng không?

## NHÓM 5: Kênh & Nền tảng
- [ ] Kênh đang chạy: Facebook / Google / TikTok / Zalo / YouTube / khác?
- [ ] Kênh nào hiệu quả nhất từ trước đến nay?
- [ ] Kênh nào muốn thử mới trong campaign này?

## NHÓM 6: Thông tin liên hệ & phê duyệt
- [ ] Người phụ trách phía khách hàng (tên, email, số điện thoại)
- [ ] Người duyệt budget và creative là ai?
- [ ] Thời gian phản hồi thông thường (SLA nội bộ)?
EOF

# ─────────────────────────────────────────────
# 02-ecommerce.md
# ─────────────────────────────────────────────
cat > "$BASE/checklists/02-ecommerce.md" << 'EOF'
# Checklist E-commerce — Bán hàng online

## NHÓM A: Sản phẩm & Giá
- [ ] Danh mục sản phẩm chủ lực cần quảng cáo
- [ ] Giá bán lẻ và giá khuyến mãi (nếu có)
- [ ] Sản phẩm nào có margin cao nhất? (để ưu tiên ngân sách)
- [ ] Có sản phẩm hero / flagship không?
- [ ] Chiến lược giá so với đối thủ (rẻ hơn / ngang / cao cấp hơn)?

## NHÓM B: Kênh bán hàng
- [ ] Đang bán trên nền tảng nào? (Website, Shopee, TikTok Shop, Lazada, Tiki)
- [ ] Kênh nào doanh thu cao nhất hiện tại?
- [ ] Muốn tập trung đẩy kênh nào trong campaign?
- [ ] Có landing page riêng cho campaign chưa?

## NHÓM C: Dữ liệu hiện có
- [ ] Tỷ lệ chuyển đổi (CVR) hiện tại trên website/sàn?
- [ ] Giá trị đơn hàng trung bình (AOV)?
- [ ] ROAS hiện tại nếu đã chạy ads trước đó?
- [ ] CPA mục tiêu là bao nhiêu?
- [ ] Có pixel / GA4 / tracking cài đặt chưa?

## NHÓM D: Chương trình khuyến mãi
- [ ] Campaign có kèm khuyến mãi không? (% off, quà tặng, freeship)
- [ ] Voucher code hay tự động giảm giá?
- [ ] Thời gian Flash Sale cụ thể (nếu có)?
- [ ] Ngân sách cho khuyến mãi tính riêng hay tính chung?

## NHÓM E: Creative & Nội dung
- [ ] Đã có hình ảnh / video sản phẩm chưa?
- [ ] Cần agency sản xuất creative hay tự làm?
- [ ] Tone & voice thương hiệu (trẻ trung / chuyên nghiệp / hài hước)?
- [ ] Màu sắc và font chữ thương hiệu?
- [ ] Có brand guideline không?
EOF

# ─────────────────────────────────────────────
# 03-lead-gen.md
# ─────────────────────────────────────────────
cat > "$BASE/checklists/03-lead-gen.md" << 'EOF'
# Checklist Lead Generation

## NHÓM A: Thông tin lead cần thu
- [ ] Các trường thông tin cần thu (họ tên, SĐT, email, địa chỉ, nhu cầu cụ thể)?
- [ ] Lead được gọi lại trong bao lâu? (SLA sales)
- [ ] Ai xử lý lead sau khi thu về? (sale nội bộ hay thuê ngoài)
- [ ] Lead được phân loại / scoring không?

## NHÓM B: Sản phẩm / Dịch vụ
- [ ] Giá trị sản phẩm / hợp đồng trung bình (để tính CPL hợp lý)?
- [ ] Chu kỳ bán hàng thường kéo dài bao lâu? (từ lead đến chốt đơn)
- [ ] Tỷ lệ chuyển đổi từ lead → khách mua hiện tại?
- [ ] Rào cản lớn nhất khiến khách chưa mua là gì?

## NHÓM C: Form & Landing page
- [ ] Đang dùng form nào? (Facebook Lead Form / Google / Landing page riêng)
- [ ] Landing page hiện có hay cần làm mới?
- [ ] Lead magnet có không? (ebook, tư vấn miễn phí, demo…)
- [ ] Trường nào bắt buộc, trường nào tùy chọn?

## NHÓM D: CPL & Mục tiêu
- [ ] CPL mục tiêu (chi phí mỗi lead)?
- [ ] Số lượng lead cần thu mỗi tháng?
- [ ] Tỷ lệ lead qualified (MQL/SQL) kỳ vọng?
- [ ] Ngân sách cho 1 tháng / cả campaign?

## NHÓM E: Đối thủ cạnh tranh
- [ ] 3 đối thủ lớn nhất hiện tại?
- [ ] Điểm mạnh của mình so với đối thủ?
- [ ] Đối thủ đang chạy kênh nào? (nếu biết)
EOF

# ─────────────────────────────────────────────
# 04-brand-awareness.md
# ─────────────────────────────────────────────
cat > "$BASE/checklists/04-brand-awareness.md" << 'EOF'
# Checklist Brand Awareness

## NHÓM A: Định vị thương hiệu
- [ ] Thương hiệu muốn được nhớ đến với điều gì? (1 câu đơn giản)
- [ ] Giá trị cốt lõi của thương hiệu (brand value)?
- [ ] Cảm xúc muốn gợi lên trong khách hàng?
- [ ] Thương hiệu đang ở giai đoạn nào? (mới ra mắt / tái định vị / mở rộng)

## NHÓM B: Đo lường awareness
- [ ] KPI chính: Reach, Impression, Frequency, Brand Lift, SOV?
- [ ] Có nghiên cứu brand awareness trước campaign không?
- [ ] Muốn đo lường sau campaign bằng cách nào?
- [ ] Benchmark ngành để so sánh?

## NHÓM C: Nội dung & Sáng tạo
- [ ] Key message chính của campaign?
- [ ] Có concept / big idea chưa hay để agency đề xuất?
- [ ] Format ưu tiên: video / static / carousel / story?
- [ ] Thời lượng video (6s bumper / 15s / 30s / 60s)?
- [ ] Người nổi tiếng / KOL / influencer có trong kế hoạch không?

## NHÓM D: Kênh phân phối
- [ ] Kênh nào phù hợp với đối tượng mục tiêu? (YouTube, Facebook, TikTok, Display)
- [ ] Có phối hợp với PR / báo chí không?
- [ ] Offline activation có không? (OOH, event, sampling)
- [ ] Campaign có hashtag hay theme chung không?

## NHÓM E: Timeline & Phê duyệt
- [ ] Ngày phát sóng kỳ vọng?
- [ ] Số vòng chỉnh sửa creative được cho phép?
- [ ] Ai là người duyệt cuối creative?
- [ ] Có tuần lễ / sự kiện đặc biệt cần gắn vào không?
EOF

# ─────────────────────────────────────────────
# 05-real-estate.md
# ─────────────────────────────────────────────
cat > "$BASE/checklists/05-real-estate.md" << 'EOF'
# Checklist Bất động sản

## NHÓM A: Dự án
- [ ] Tên dự án và vị trí cụ thể?
- [ ] Loại hình BĐS: căn hộ / nhà phố / biệt thự / đất nền / thương mại?
- [ ] Diện tích và giá bán (từ - đến)?
- [ ] Số lượng sản phẩm còn hàng cần bán?
- [ ] Tiến độ dự án (đang xây / sắp bàn giao / đã bàn giao)?
- [ ] Pháp lý: đã có sổ chưa? Đang ở bước nào?

## NHÓM B: Chủ đầu tư & Môi giới
- [ ] Chủ đầu tư là ai? Uy tín trên thị trường?
- [ ] Đơn vị phân phối / sàn giao dịch?
- [ ] Hoa hồng cho môi giới / khách hàng giới thiệu?
- [ ] Chính sách bán hàng đặc biệt (ưu đãi lãi suất, chiết khấu)?

## NHÓM C: Khách hàng mục tiêu
- [ ] Phân khúc khách mua: ở thực / đầu tư / cho thuê?
- [ ] Thu nhập hộ gia đình mục tiêu?
- [ ] Khu vực khách hàng đang sống / làm việc?
- [ ] Lý do mua: an cư / đầu tư sinh lời / cho thuê?
- [ ] Điểm đau của khách (tắc nghẽn giao thông, giá cao, pháp lý rủi ro)?

## NHÓM D: Lead & Sales Process
- [ ] CPL mục tiêu (thị trường BĐS thường 500K–2M/lead)?
- [ ] Số lead cần mỗi tháng?
- [ ] Quy trình xử lý lead: ai gọi, trong bao lâu?
- [ ] Có showroom / nhà mẫu không? Địa chỉ?
- [ ] Có sự kiện mở bán / giới thiệu dự án sắp tới không?

## NHÓM E: Creative & Pháp lý quảng cáo
- [ ] Đã có hình 3D / phối cảnh / video fly-through chưa?
- [ ] Nội dung quảng cáo đã được pháp lý duyệt chưa?
- [ ] Có hạn chế gì về nội dung quảng cáo không? (không được cam kết lợi nhuận…)
- [ ] Landing page hiện tại có rồi hay cần làm mới?
EOF

# ─────────────────────────────────────────────
# 06-fnb.md
# ─────────────────────────────────────────────
cat > "$BASE/checklists/06-fnb.md" << 'EOF'
# Checklist F&B — Nhà hàng / Đồ uống / Thực phẩm

## NHÓM A: Thương hiệu & Sản phẩm
- [ ] Tên thương hiệu và mô hình kinh doanh (chain / standalone / cloud kitchen)?
- [ ] Số lượng chi nhánh và địa chỉ các cơ sở?
- [ ] Sản phẩm hero / signature dish cần push?
- [ ] Mức giá trung bình / giá trị đơn hàng?
- [ ] Điểm khác biệt so với đối thủ cùng phân khúc?

## NHÓM B: Mục tiêu campaign
- [ ] Mục tiêu: tăng lượng khách đến / tăng order online / ra mắt sản phẩm mới / tăng doanh thu?
- [ ] Kênh bán hàng: tại chỗ / GrabFood / ShopeeFood / Baemin / website riêng?
- [ ] Giờ cao điểm và thấp điểm cần push?
- [ ] Có chương trình loyalty / thẻ thành viên không?

## NHÓM C: Đối tượng & Khu vực
- [ ] Khách hàng mục tiêu (văn phòng / gia đình / giới trẻ / cao cấp)?
- [ ] Bán kính địa lý muốn target (xung quanh cửa hàng / toàn thành phố)?
- [ ] Thời điểm trong ngày quan trọng nhất (sáng / trưa / tối / cuối tuần)?

## NHÓM D: Khuyến mãi & Nội dung
- [ ] Có deal đặc biệt cho campaign? (combo, giảm giá, 1+1, miễn phí delivery)
- [ ] Nội dung ưu tiên: hình ảnh món ăn / video behind-the-scene / UGC / review?
- [ ] Có hợp tác với food blogger / influencer không?
- [ ] Tone thương hiệu: ấm cúng / sang trọng / vui vẻ / healthy?

## NHÓM E: Đo lường
- [ ] KPI chính: lượt đặt bàn / số order online / doanh thu từ kênh cụ thể?
- [ ] Có dùng coupon code để tracking không?
- [ ] Tích hợp với hệ thống POS / CRM không?
EOF

# ─────────────────────────────────────────────
# generate_excel.py
# ─────────────────────────────────────────────
cat > "$BASE/generate_excel.py" << 'PYEOF'
#!/usr/bin/env python3
"""
Client Debrief Excel Generator
Usage: python3 generate_excel.py
Reads JSON from stdin, writes Excel to current directory.
"""

import json
import sys
import os
from datetime import datetime

try:
    import openpyxl
    from openpyxl.styles import (
        PatternFill, Font, Alignment, Border, Side
    )
    from openpyxl.utils import get_column_letter
except ImportError:
    print("Cài openpyxl trước: pip3 install openpyxl")
    sys.exit(1)

# ── Màu sắc thương hiệu ──────────────────────
COLOR_HEADER_BG  = "1F4E79"   # xanh navy
COLOR_SECTION_BG = "D6E4F0"   # xanh nhạt
COLOR_ALT_ROW    = "F2F7FB"   # xanh rất nhạt
COLOR_ACCENT     = "2E86C1"   # xanh đậm
COLOR_WHITE      = "FFFFFF"
COLOR_LABEL_BG   = "EAF2FB"

def thin_border():
    s = Side(style="thin", color="BFBFBF")
    return Border(left=s, right=s, top=s, bottom=s)

def make_header_cell(ws, row, col, value, span=1):
    cell = ws.cell(row=row, column=col, value=value)
    cell.fill = PatternFill("solid", fgColor=COLOR_HEADER_BG)
    cell.font = Font(bold=True, color=COLOR_WHITE, size=11, name="Calibri")
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = thin_border()
    if span > 1:
        ws.merge_cells(start_row=row, start_column=col,
                       end_row=row, end_column=col + span - 1)
    return cell

def make_section_cell(ws, row, col, value, span=1):
    cell = ws.cell(row=row, column=col, value=value)
    cell.fill = PatternFill("solid", fgColor=COLOR_SECTION_BG)
    cell.font = Font(bold=True, color=COLOR_ACCENT, size=10, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center")
    cell.border = thin_border()
    if span > 1:
        ws.merge_cells(start_row=row, start_column=col,
                       end_row=row, end_column=col + span - 1)
    return cell

def make_label_cell(ws, row, col, value):
    cell = ws.cell(row=row, column=col, value=value)
    cell.fill = PatternFill("solid", fgColor=COLOR_LABEL_BG)
    cell.font = Font(bold=True, size=10, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    cell.border = thin_border()
    return cell

def make_value_cell(ws, row, col, value, alt=False):
    cell = ws.cell(row=row, column=col, value=value)
    bg = COLOR_ALT_ROW if alt else COLOR_WHITE
    cell.fill = PatternFill("solid", fgColor=bg)
    cell.font = Font(size=10, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    cell.border = thin_border()
    return cell

def build_sheet(wb, title, sections, data):
    """
    sections: list of (section_name, [(label, data_key), ...])
    data: dict
    """
    ws = wb.create_sheet(title=title)
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 35
    ws.column_dimensions["B"].width = 55

    # Header
    ws.row_dimensions[1].height = 36
    make_header_cell(ws, 1, 1, title.upper(), span=2)

    row = 2
    alt = False
    for section_name, fields in sections:
        ws.row_dimensions[row].height = 22
        make_section_cell(ws, row, 1, f"  {section_name}", span=2)
        row += 1
        for label, key in fields:
            ws.row_dimensions[row].height = 20
            make_label_cell(ws, row, 1, label)
            make_value_cell(ws, row, 2, data.get(key, ""), alt)
            alt = not alt
            row += 1

    ws.freeze_panes = "A2"
    return ws


def generate_excel(data: dict, output_dir: str = "."):
    company = data.get("company_name", "KhachHang").replace(" ", "_")
    date_str = datetime.now().strftime("%Y-%m-%d")
    filename = f"{company}_Debrief_{date_str}.xlsx"
    filepath = os.path.join(output_dir, filename)

    wb = openpyxl.Workbook()
    wb.remove(wb.active)  # xóa sheet mặc định

    # ── Sheet 1: Tổng quan ──────────────────
    build_sheet(wb, "1. Tổng quan", [
        ("Thông tin doanh nghiệp", [
            ("Tên công ty / thương hiệu", "company_name"),
            ("Ngành nghề", "industry"),
            ("Website", "website"),
            ("Fanpage / Mạng xã hội", "social_media"),
            ("Sản phẩm / Dịch vụ chính", "main_product"),
        ]),
        ("Người liên hệ", [
            ("Tên người phụ trách", "contact_name"),
            ("Chức vụ", "contact_title"),
            ("Email", "contact_email"),
            ("Số điện thoại", "contact_phone"),
            ("Người duyệt budget", "budget_approver"),
        ]),
        ("Tổng quan campaign", [
            ("Loại hình khách hàng", "client_type"),
            ("Ngày debrief", "debrief_date"),
            ("Account Manager phụ trách", "account_manager"),
        ]),
    ], data)

    # ── Sheet 2: Mục tiêu campaign ──────────
    build_sheet(wb, "2. Mục tiêu Campaign", [
        ("Mục tiêu kinh doanh", [
            ("Mục tiêu chính", "campaign_objective"),
            ("Mục tiêu phụ", "secondary_objective"),
            ("Giai đoạn thương hiệu", "brand_stage"),
        ]),
        ("KPI kỳ vọng", [
            ("KPI chính", "main_kpi"),
            ("Giá trị KPI mục tiêu", "kpi_target"),
            ("KPI phụ", "secondary_kpi"),
            ("Thời hạn đạt KPI", "kpi_deadline"),
        ]),
        ("Đối thủ cạnh tranh", [
            ("Đối thủ chính (Top 3)", "competitors"),
            ("Điểm mạnh của mình", "usp"),
            ("Điểm yếu cần cải thiện", "weaknesses"),
        ]),
    ], data)

    # ── Sheet 3: Đối tượng mục tiêu ─────────
    build_sheet(wb, "3. Đối tượng Mục tiêu", [
        ("Nhân khẩu học", [
            ("Độ tuổi", "target_age"),
            ("Giới tính", "target_gender"),
            ("Thu nhập / Phân khúc", "target_income"),
            ("Khu vực địa lý", "target_location"),
            ("Nghề nghiệp / Nhóm", "target_occupation"),
        ]),
        ("Tâm lý & Hành vi", [
            ("Vấn đề / Pain point", "pain_points"),
            ("Insight quan trọng", "customer_insight"),
            ("Hành vi mua sắm", "buying_behavior"),
            ("Kênh thông tin họ hay dùng", "media_habit"),
        ]),
    ], data)

    # ── Sheet 4: Ngân sách & Timeline ───────
    build_sheet(wb, "4. Ngân sách & Timeline", [
        ("Ngân sách", [
            ("Tổng ngân sách campaign (VND)", "total_budget"),
            ("Ngân sách media (VND)", "media_budget"),
            ("Ngân sách sản xuất creative (VND)", "creative_budget"),
            ("Ngân sách dự phòng", "backup_budget"),
            ("Hình thức thanh toán", "payment_terms"),
        ]),
        ("Timeline", [
            ("Ngày bắt đầu", "start_date"),
            ("Ngày kết thúc", "end_date"),
            ("Các mốc quan trọng", "key_milestones"),
            ("Deadline nộp creative", "creative_deadline"),
            ("Sự kiện / Dịp đặc biệt gắn vào", "special_events"),
        ]),
    ], data)

    # ── Sheet 5: Kênh & Nền tảng ────────────
    build_sheet(wb, "5. Kênh & Nền tảng", [
        ("Kênh hiện tại", [
            ("Kênh đang chạy", "current_channels"),
            ("Kênh hiệu quả nhất", "best_channel"),
            ("Kết quả / ROAS hiện tại", "current_performance"),
        ]),
        ("Kế hoạch kênh mới", [
            ("Kênh muốn thử", "new_channels"),
            ("Phân bổ ngân sách theo kênh", "channel_budget_split"),
            ("Tracking / Pixel đã cài chưa", "tracking_setup"),
        ]),
    ], data)

    # ── Sheet 6: Yêu cầu sáng tạo ──────────
    build_sheet(wb, "6. Yêu cầu Sáng tạo", [
        ("Định hướng creative", [
            ("Key message chính", "key_message"),
            ("Tone & Voice", "tone_voice"),
            ("Format ưu tiên", "creative_format"),
            ("Màu sắc / Font thương hiệu", "brand_colors"),
        ]),
        ("Tài nguyên hiện có", [
            ("Có hình ảnh / video sẵn không?", "existing_assets"),
            ("Brand guideline", "brand_guideline"),
            ("Cần agency sản xuất không?", "production_needed"),
            ("Số vòng chỉnh sửa", "revision_rounds"),
        ]),
        ("KOL / Influencer", [
            ("Có dùng KOL không?", "use_kol"),
            ("KOL đã có hay để agency đề xuất?", "kol_status"),
            ("Budget cho KOL", "kol_budget"),
        ]),
    ], data)

    # ── Sheet 7: Lưu ý đặc biệt ─────────────
    build_sheet(wb, "7. Lưu ý Đặc biệt", [
        ("Thông tin bổ sung", [
            ("Yêu cầu đặc biệt từ khách", "special_requirements"),
            ("Nội dung KHÔNG được đề cập", "content_restrictions"),
            ("Đối thủ KHÔNG được nhắc tên", "competitor_restrictions"),
            ("Pháp lý / Compliance cần lưu ý", "compliance_notes"),
        ]),
        ("Ghi chú từ buổi debrief", [
            ("Quan sát của Account Manager", "am_notes"),
            ("Cơ hội upsell tiềm năng", "upsell_opportunities"),
            ("Rủi ro cần theo dõi", "risk_notes"),
            ("Bước tiếp theo", "next_steps"),
        ]),
    ], data)

    wb.save(filepath)
    print(f"✅ Đã tạo file: {filepath}")
    return filepath


if __name__ == "__main__":
    if sys.stdin.isatty():
        # Demo mode — tạo file mẫu
        sample = {
            "company_name": "Công ty Mẫu ABC",
            "industry": "E-commerce / Thời trang",
            "website": "https://abc.vn",
            "social_media": "facebook.com/abc",
            "main_product": "Quần áo thời trang nữ",
            "contact_name": "Nguyễn Thị A",
            "contact_title": "Marketing Manager",
            "contact_email": "a@abc.vn",
            "contact_phone": "0901234567",
            "budget_approver": "Giám đốc Marketing",
            "client_type": "E-commerce",
            "debrief_date": datetime.now().strftime("%d/%m/%Y"),
            "account_manager": "",
            "campaign_objective": "Tăng doanh số mùa hè 2026",
            "main_kpi": "ROAS ≥ 4",
            "kpi_target": "Doanh thu +30% so với cùng kỳ",
            "total_budget": "500,000,000 VND",
            "start_date": "01/06/2026",
            "end_date": "31/08/2026",
            "current_channels": "Facebook Ads, Google Shopping",
            "key_message": "Thời trang nữ cao cấp — giá hợp lý",
            "next_steps": "Gửi proposal trong 3 ngày làm việc",
        }
        generate_excel(sample)
    else:
        try:
            data = json.load(sys.stdin)
            output_dir = sys.argv[1] if len(sys.argv) > 1 else "."
            generate_excel(data, output_dir)
        except json.JSONDecodeError as e:
            print(f"❌ Lỗi JSON: {e}")
            sys.exit(1)
PYEOF

chmod +x "$BASE/generate_excel.py"

echo ""
echo "✅ Skill client-debrief đã được tạo thành công!"
echo ""
echo "📁 Cấu trúc:"
find "$BASE" -type f | sort | sed 's/^/   /'
echo ""
echo "👉 Sử dụng: /client-debrief"
echo "👉 Test Excel: python3 $BASE/generate_excel.py"
