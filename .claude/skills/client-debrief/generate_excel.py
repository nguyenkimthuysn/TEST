#!/usr/bin/env python3
"""
Client Debrief Checklist Generator
Tạo file Excel checklist câu hỏi gửi cho khách hàng tự điền.

Usage:
  python3 generate_excel.py \
    --type office_rental \
    --title "CHO THUÊ VĂN PHÒNG HCM" \
    --budget "60-150 triệu/tháng" \
    --platforms "Google + Facebook + TikTok" \
    --agency "SEONGON"
"""

import argparse
import os
import sys
from datetime import datetime

try:
    import openpyxl
    from openpyxl.styles import PatternFill, Font, Alignment, Border, Side
except ImportError:
    print("Cài openpyxl trước: pip3 install openpyxl")
    sys.exit(1)

# ── Màu sắc ──────────────────────────────────
C_TITLE_BG     = "C00000"  # đỏ đậm (title bar)
C_TITLE_FG     = "FFFFFF"  # trắng
C_COL_HDR_BG   = "3D3D3D"  # xám đậm (header cột)
C_COL_HDR_FG   = "FFFFFF"  # trắng
C_GRP_FIRST_BG = "FFF3E0"  # cam nhạt (dòng đầu mỗi nhóm)
C_GRP_REG_BG   = "FFFFFF"  # trắng (dòng bình thường)
C_GRP_BOLD_FG  = "C00000"  # đỏ đậm (tên nhóm, dòng đầu)
C_GRP_ITER_FG  = "7F7F7F"  # xám (tên nhóm, dòng sau)
C_ANSWER_BG    = "FFFEF5"  # vàng rất nhạt (cột trả lời)
C_CHECKBOX_BG  = "F5F5F5"  # xám nhạt (cột trạng thái)
C_BORDER       = "BFBFBF"  # viền xám

# ── Question Banks ────────────────────────────
QUESTION_BANKS = {
    "office_rental": [
        {
            "group": "Sản phẩm",
            "questions": [
                "Phân khúc văn phòng (Hạng A / B / C / Co-working / Serviced Office)\nvà vị trí cụ thể tòa nhà (quận nào)?",
                "Diện tích còn trống cần cho thuê (sqm)?\nDiện tích tối thiểu/tối đa mỗi sàn?",
                "Đơn giá thuê (USD hoặc VNĐ/sqm/tháng) – đã gồm phí quản lý chưa?\nCó chính sách ưu đãi gì đang chạy?",
                "Tiện ích nổi bật & pháp lý: PCCC, parking, BMS,\nchứng chỉ LEED/Green Mark, giấy phép cho thuê?",
                "3 USP mạnh nhất so với đối thủ cùng phân khúc trong khu vực?\n(lý do khách đã thuê chọn mình)",
            ],
        },
        {
            "group": "Khách hàng & Đối thủ",
            "questions": [
                "Mô tả Tệp doanh nghiệp mục tiêu.\nVD: quy mô nhân sự (startup <20, SME 20-100, hay MNC >100)?",
                "Tệp nhắm quảng cáo:\n- Địa lý, độ tuổi, giới tính, khác...",
                "Ngành nghề ưu tiên & quốc tịch (VN, FDI Nhật/Hàn/Trung/Mỹ/EU)?\nCó target broker không?",
                "Người ra quyết định thuê (CEO, Admin, HR, Procurement)?\nNgười tìm thông tin ban đầu là ai?",
                "Top 3-5 đối thủ trực tiếp (cùng phân khúc, cùng khu vực)\n- tên cụ thể + website/fanpage?",
            ],
        },
        {
            "group": "Mục tiêu",
            "questions": [
                "Mục tiêu chính chiến dịch: lấp đầy sàn trống,\nra mắt tòa mới, hay duy trì pipeline?",
                "Số lead/tháng kỳ vọng?\nĐịnh nghĩa thế nào là 1 lead chất lượng (MQL)?",
                "CPL chấp nhận tối đa (theo từng kênh nếu có)?\nAverage Deal Value của 1 hợp đồng thuê?",
                "Tỷ lệ Lead =>> Site visit =>> Closed deal\nhiện tại đang là bao nhiêu %?",
            ],
        },
        {
            "group": "Ngân sách & Timeline",
            "questions": [
                "Tổng ngân sách media/tháng?\nPhân bổ theo kênh (Google / Facebook / TikTok / khác) ra sao?",
                "Thời gian chạy campaign (từ ngày nào đến ngày nào)?",
                "Có mốc quan trọng cần đẩy mạnh không?\n(khai trương tòa mới, cuối quý, sự kiện...)",
                "Ngân sách có thể tăng linh hoạt nếu kết quả tốt không?",
            ],
        },
        {
            "group": "Landing page & Tracking",
            "questions": [
                "Có landing page riêng chưa? URL là gì?\nCVR hiện tại (nếu biết)?",
                "Đã cài pixel/tracking chưa?\n(Google Tag Manager, Meta Pixel, GA4, LinkedIn Insight Tag)",
                "Form lead gồm những trường nào?\nAi nhận thông báo khi có lead mới?",
                "Quy trình xử lý lead: ai gọi lại, trong bao lâu?\n(SLA gọi lại lead)",
            ],
        },
        {
            "group": "Creative & Tài nguyên",
            "questions": [
                "Có hình ảnh/video thực tế tòa nhà chưa?\nChất lượng chuyên nghiệp hay ảnh điện thoại?",
                "Có video tour, drone shot, ảnh 360° không?",
                "Tone quảng cáo mong muốn:\nsang trọng / chuyên nghiệp / thân thiện / nhấn mạnh giá tốt?",
                "Có testimonial, case study, review từ khách đang thuê không?",
                "Có brand guideline (màu sắc, font, logo chuẩn) không?\nGửi file đính kèm nếu có.",
            ],
        },
        {
            "group": "Lịch sử quảng cáo",
            "questions": [
                "Đã từng chạy quảng cáo digital chưa?\nKênh nào? CPL tốt nhất đạt được?",
                "Những gì đã thử mà KHÔNG hiệu quả?\n(để tránh lặp lại)",
                "Yêu cầu đặc biệt hoặc nội dung CẤM trong quảng cáo?",
            ],
        },
    ],

    "ecommerce": [
        {
            "group": "Sản phẩm & Giá",
            "questions": [
                "Danh mục sản phẩm chủ lực cần quảng cáo trong campaign này?",
                "Giá bán lẻ và giá khuyến mãi (nếu có)?\nSản phẩm nào có margin cao nhất?",
                "Sản phẩm hero / flagship là gì?\nLý do khách hàng chọn mua?",
                "Chiến lược giá so với đối thủ: rẻ hơn / ngang / cao cấp hơn?",
                "Có flash sale, voucher, combo đặc biệt trong campaign không?\nThời điểm cụ thể?",
            ],
        },
        {
            "group": "Kênh bán hàng",
            "questions": [
                "Đang bán trên nền tảng nào?\n(Website, Shopee, TikTok Shop, Lazada, Tiki)",
                "Kênh nào doanh thu cao nhất hiện tại?\nMuốn tập trung đẩy kênh nào?",
                "Có landing page riêng cho campaign chưa? URL là gì?",
                "Tỷ lệ chuyển đổi (CVR) hiện tại trên website/sàn là bao nhiêu?",
            ],
        },
        {
            "group": "Đối tượng & Insight",
            "questions": [
                "Khách hàng hiện tại chủ yếu là ai?\n(độ tuổi, giới tính, thu nhập, khu vực)",
                "Lý do họ mua sản phẩm của bạn thay vì đối thủ?",
                "Khách hàng thường mua lần đầu hay mua lặp lại? Tần suất mua lại?",
                "Pain point lớn nhất của khách hàng mà sản phẩm giải quyết?",
            ],
        },
        {
            "group": "Mục tiêu & KPI",
            "questions": [
                "Mục tiêu campaign:\ntăng doanh thu / ra mắt sản phẩm mới / tăng thị phần / xả hàng?",
                "ROAS mục tiêu? Doanh thu kỳ vọng từ campaign?",
                "CPA hoặc CPO mục tiêu (chi phí mỗi đơn hàng)?",
                "Thời gian chạy campaign? Có gắn vào ngày sale đặc biệt không?\n(11/11, 12/12, lễ Tết...)",
            ],
        },
        {
            "group": "Ngân sách & Kênh",
            "questions": [
                "Tổng ngân sách media/tháng? Phân bổ theo kênh ra sao?",
                "Kênh nào đang hiệu quả nhất? ROAS / CPO hiện tại?",
                "Có Pixel / GA4 / tracking cài đặt đầy đủ chưa?",
            ],
        },
        {
            "group": "Creative & Nội dung",
            "questions": [
                "Có hình ảnh/video sản phẩm chất lượng cao chưa?\nCần agency sản xuất thêm không?",
                "Tone thương hiệu: trẻ trung / chuyên nghiệp / hài hước / cao cấp?",
                "Màu sắc và font thương hiệu? Có brand guideline không?",
                "3 đối thủ lớn nhất đang quảng cáo gì? (nếu biết)",
            ],
        },
    ],

    "real_estate": [
        {
            "group": "Dự án",
            "questions": [
                "Tên dự án và vị trí cụ thể?\nLoại hình BĐS: căn hộ / nhà phố / biệt thự / đất nền?",
                "Diện tích và giá bán (từ - đến)?\nSố lượng sản phẩm còn hàng cần bán?",
                "Tiến độ dự án: đang xây / sắp bàn giao / đã bàn giao?\nNgày bàn giao dự kiến?",
                "Pháp lý hiện tại: đã có sổ chưa?\nĐang ở bước nào trong quá trình pháp lý?",
                "Chính sách bán hàng đặc biệt:\nưu đãi lãi suất, chiết khấu, quà tặng kèm?",
            ],
        },
        {
            "group": "Chủ đầu tư & Phân phối",
            "questions": [
                "Chủ đầu tư là ai?\nUy tín & các dự án đã bàn giao trước đây?",
                "Đơn vị phân phối / sàn giao dịch chính thức?",
                "Hoa hồng cho môi giới / broker?\nChương trình giới thiệu khách hàng?",
            ],
        },
        {
            "group": "Khách hàng mục tiêu",
            "questions": [
                "Phân khúc khách mua: ở thực / đầu tư / cho thuê?\nTỷ lệ từng nhóm?",
                "Thu nhập hộ gia đình mục tiêu?\nKhu vực khách hàng đang sống/làm việc?",
                "Lý do mua: an cư / đầu tư sinh lời / cho thuê?\nĐòn bẩy tài chính có không?",
                "Pain point của khách: lo ngại pháp lý, giá cao,\nvị trí xa trung tâm, uy tín CĐT?",
                "Người ra quyết định mua: vợ/chồng, cá nhân, hay cả gia đình?",
            ],
        },
        {
            "group": "Mục tiêu & Lead",
            "questions": [
                "Mục tiêu campaign: bao nhiêu giao dịch?\nSố lead cần thu mỗi tháng?",
                "CPL mục tiêu?\n(thị trường BĐS thường 500K–2M/lead)",
                "Định nghĩa 1 lead chất lượng (MQL):\nđặt cọc, site visit, hay chỉ để SĐT?",
                "Tỷ lệ Lead → Site visit → Đặt cọc → Ký HĐ\nhiện tại là bao nhiêu %?",
            ],
        },
        {
            "group": "Ngân sách & Timeline",
            "questions": [
                "Tổng ngân sách media/tháng? Ưu tiên kênh nào?",
                "Thời gian campaign? Có sự kiện mở bán nào\ncần đẩy mạnh không?",
                "Có showroom / nhà mẫu? Địa chỉ? Giờ mở cửa?",
            ],
        },
        {
            "group": "Creative & Pháp lý QC",
            "questions": [
                "Đã có hình 3D / phối cảnh / video fly-through chưa?",
                "Nội dung quảng cáo đã được pháp lý duyệt chưa?\nCó hạn chế gì không?",
                "Landing page hiện tại có rồi hay cần làm mới? URL?",
                "3-5 đối thủ cùng phân khúc, cùng khu vực\nđang quảng cáo gì?",
            ],
        },
    ],

    "lead_gen": [
        {
            "group": "Sản phẩm / Dịch vụ",
            "questions": [
                "Mô tả ngắn gọn sản phẩm/dịch vụ cần thu lead?\nGiá trị hợp đồng trung bình?",
                "Điểm khác biệt lớn nhất so với đối thủ? (USP)",
                "Chu kỳ bán hàng thường kéo dài bao lâu?\n(từ lead đến chốt đơn)",
                "Rào cản lớn nhất khiến khách chưa mua hoặc chưa đăng ký?",
            ],
        },
        {
            "group": "Đối tượng mục tiêu",
            "questions": [
                "Khách hàng mục tiêu là ai?\n(độ tuổi, giới tính, nghề nghiệp, thu nhập, khu vực)",
                "Người ra quyết định và người tìm kiếm thông tin là ai?\n(có thể khác nhau)",
                "Hành vi tìm kiếm: họ hay dùng kênh nào để tìm thông tin?",
                "Pain point & insight chính của đối tượng mục tiêu?",
            ],
        },
        {
            "group": "Thông tin Lead cần thu",
            "questions": [
                "Các trường thông tin bắt buộc trong form?\n(họ tên, SĐT, email, nhu cầu...)",
                "Trường nào quan trọng nhất để qualify lead?",
                "Ai nhận và xử lý lead sau khi về? SLA gọi lại?",
                "Có hệ thống CRM để nhận lead tự động không?\n(HubSpot, Salesforce, Zalo OA...)",
            ],
        },
        {
            "group": "Mục tiêu & KPI",
            "questions": [
                "Số lead cần thu mỗi tháng?",
                "CPL mục tiêu theo từng kênh (nếu có)?",
                "Tỷ lệ lead chất lượng (MQL/SQL) kỳ vọng?",
                "Tỷ lệ chuyển đổi từ lead → khách mua hiện tại?",
            ],
        },
        {
            "group": "Ngân sách & Kênh",
            "questions": [
                "Tổng ngân sách media/tháng? Phân bổ theo kênh?",
                "Kênh nào đang hiệu quả nhất? CPL hiện tại?",
                "Có landing page riêng chưa? Tracking đầy đủ chưa?",
                "Lead magnet có không?\n(ebook miễn phí, tư vấn, demo, dùng thử...)",
            ],
        },
        {
            "group": "Đối thủ & Creative",
            "questions": [
                "Top 3 đối thủ lớn nhất? Họ đang quảng cáo gì?",
                "Tone quảng cáo mong muốn? Có tài nguyên creative sẵn không?",
                "Yêu cầu đặc biệt hoặc nội dung cấm trong quảng cáo?",
            ],
        },
    ],

    "brand_awareness": [
        {
            "group": "Định vị thương hiệu",
            "questions": [
                "Thương hiệu muốn được nhớ đến với điều gì?\n(1 câu đơn giản, rõ ràng)",
                "Giá trị cốt lõi của thương hiệu?\nCảm xúc muốn gợi lên trong khách hàng?",
                "Thương hiệu đang ở giai đoạn nào?\n(mới ra mắt / tái định vị / mở rộng)",
                "Hiện tại mức độ nhận diện thương hiệu ra sao?\nCó nghiên cứu/số liệu không?",
            ],
        },
        {
            "group": "Đối tượng mục tiêu",
            "questions": [
                "Chân dung khách hàng mục tiêu?\n(độ tuổi, giới tính, thu nhập, khu vực, sở thích)",
                "Họ đang biết đến thương hiệu chưa?\nCảm nhận hiện tại về thương hiệu là gì?",
                "Kênh truyền thông nào họ sử dụng nhiều nhất?",
            ],
        },
        {
            "group": "Mục tiêu & KPI",
            "questions": [
                "KPI chính: Reach, Impression, Frequency,\nBrand Lift, Share of Voice?",
                "Target Reach/Impression mong muốn sau campaign?",
                "Có kế hoạch đo lường Brand Lift sau campaign không?",
                "Muốn so sánh với benchmark ngành không?\nCó số liệu baseline hiện tại không?",
            ],
        },
        {
            "group": "Nội dung & Sáng tạo",
            "questions": [
                "Key message chính của campaign?",
                "Có concept / big idea chưa hay để agency đề xuất?",
                "Format ưu tiên: video / static / carousel / story?\nThời lượng video (6s / 15s / 30s / 60s)?",
                "Có KOL / influencer / người nổi tiếng trong kế hoạch không?",
                "Tone & Voice mong muốn:\nsang trọng / trẻ trung / chuyên nghiệp / hài hước / ấm áp?",
            ],
        },
        {
            "group": "Kênh & Timeline",
            "questions": [
                "Kênh ưu tiên: YouTube / Facebook / TikTok\n/ Display / OOH / TV?",
                "Có phối hợp PR, báo chí, event không?",
                "Ngày phát sóng kỳ vọng?\nCó gắn vào dịp đặc biệt không?",
                "Tổng ngân sách campaign? Chia theo kênh ra sao?",
            ],
        },
    ],

    "fnb": [
        {
            "group": "Thương hiệu & Sản phẩm",
            "questions": [
                "Tên thương hiệu và mô hình kinh doanh:\nchain / standalone / cloud kitchen?",
                "Số lượng chi nhánh và địa chỉ các cơ sở cần quảng cáo?",
                "Sản phẩm hero / signature dish cần push\ntrong campaign này?",
                "Mức giá trung bình / giá trị đơn hàng?\nPhân khúc: bình dân / tầm trung / cao cấp?",
                "Điểm khác biệt so với đối thủ cùng phân khúc?",
            ],
        },
        {
            "group": "Kênh bán hàng",
            "questions": [
                "Kênh bán: tại chỗ / GrabFood / ShopeeFood\n/ Baemin / website riêng?",
                "Kênh nào doanh thu cao nhất hiện tại?",
                "Giờ cao điểm và thấp điểm cần push\n(sáng / trưa / chiều / tối / cuối tuần)?",
                "Có chương trình loyalty / thẻ thành viên không?",
            ],
        },
        {
            "group": "Đối tượng & Khu vực",
            "questions": [
                "Khách hàng mục tiêu:\nvăn phòng / gia đình / giới trẻ / cao cấp?",
                "Bán kính địa lý muốn target:\nxung quanh cửa hàng hay toàn thành phố?",
                "3 đối thủ cùng phân khúc, cùng khu vực?\nHọ đang quảng cáo gì?",
            ],
        },
        {
            "group": "Mục tiêu & KPI",
            "questions": [
                "Mục tiêu: tăng lượng khách đến / tăng order online\n/ ra mắt sản phẩm / tăng doanh thu?",
                "KPI cụ thể: số lượt đặt bàn, doanh thu kênh online,\nsố order giao hàng/ngày?",
                "Có dùng coupon/code để tracking kết quả không?",
            ],
        },
        {
            "group": "Khuyến mãi & Nội dung",
            "questions": [
                "Có deal đặc biệt cho campaign?\n(combo, giảm %, 1+1, miễn phí delivery)",
                "Nội dung ưu tiên: hình ảnh món ăn / video\nbehind-the-scene / UGC / review?",
                "Có hợp tác với food blogger / influencer không?\nĐã có list chưa?",
                "Tone thương hiệu:\nấm cúng / sang trọng / vui vẻ / healthy / trendy?",
            ],
        },
        {
            "group": "Ngân sách & Tracking",
            "questions": [
                "Tổng ngân sách media/tháng? Kênh ưu tiên?",
                "Thời gian chạy campaign?\nCó sự kiện đặc biệt cần đẩy mạnh không?",
                "Tích hợp với hệ thống POS / CRM không?\nTracking đầy đủ chưa?",
            ],
        },
    ],
}


def make_border():
    s = Side(style="thin", color=C_BORDER)
    return Border(left=s, right=s, top=s, bottom=s)


def generate_checklist(
    client_type: str,
    title: str,
    budget: str,
    platforms: str,
    agency: str = "SEONGON",
    output_dir: str = ".",
) -> str:
    questions_data = QUESTION_BANKS.get(client_type)
    if not questions_data:
        available = ", ".join(QUESTION_BANKS.keys())
        print(f"❌ Không tìm thấy loại '{client_type}'. Các loại có sẵn: {available}")
        sys.exit(1)

    date_str = datetime.now().strftime("%Y-%m-%d")
    safe_title = title.replace(" ", "_").replace("/", "-")[:30]
    filename = f"{agency}_Debrief_{safe_title}_{date_str}.xlsx"
    filepath = os.path.join(output_dir, filename)

    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Debrief Checklist"
    ws.sheet_view.showGridLines = False

    # Độ rộng cột
    ws.column_dimensions["A"].width = 6    # STT
    ws.column_dimensions["B"].width = 22   # Nhóm
    ws.column_dimensions["C"].width = 52   # Câu hỏi
    ws.column_dimensions["D"].width = 42   # Câu trả lời
    ws.column_dimensions["E"].width = 12   # Trạng thái

    row = 1

    # ── Dòng 1: Tiêu đề ──────────────────────
    ws.row_dimensions[row].height = 40
    cell = ws.cell(row=row, column=1,
                   value=f"{agency} | DEBRIEF CHECKLIST – {title.upper()}")
    cell.fill = PatternFill("solid", fgColor=C_TITLE_BG)
    cell.font = Font(bold=True, color=C_TITLE_FG, size=14, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=5)
    row += 1

    # ── Dòng 2: Phụ đề ───────────────────────
    ws.row_dimensions[row].height = 22
    subtitle = (
        f"Các câu hỏi MUST-HAVE để lên Media Plan {platforms}"
        f" | Ngân sách: {budget}"
    )
    cell = ws.cell(row=row, column=1, value=subtitle)
    cell.fill = PatternFill("solid", fgColor="FFF9F0")
    cell.font = Font(italic=True, color="666666", size=10, name="Calibri")
    cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=5)
    row += 1

    # ── Dòng 3: Header cột ───────────────────
    ws.row_dimensions[row].height = 30
    headers = [
        ("STT", "center"),
        ("Nhóm", "center"),
        ("Câu hỏi cần khai thác", "center"),
        ("Câu trả lời từ khách hàng", "center"),
        ("Trạng thái", "center"),
    ]
    for col_idx, (text, align) in enumerate(headers, start=1):
        cell = ws.cell(row=row, column=col_idx, value=text)
        cell.fill = PatternFill("solid", fgColor=C_COL_HDR_BG)
        cell.font = Font(bold=True, color=C_COL_HDR_FG, size=10, name="Calibri")
        cell.alignment = Alignment(horizontal=align, vertical="center")
        cell.border = make_border()
    row += 1

    # ── Dòng câu hỏi ─────────────────────────
    stt = 1
    for group_data in questions_data:
        group_name = group_data["group"]
        for i, question in enumerate(group_data["questions"]):
            is_first = (i == 0)
            ws.row_dimensions[row].height = 48

            row_bg = C_GRP_FIRST_BG if is_first else C_GRP_REG_BG

            # Cột A: STT
            cell = ws.cell(row=row, column=1, value=stt)
            cell.fill = PatternFill("solid", fgColor=row_bg)
            cell.font = Font(size=10, bold=is_first, name="Calibri", color="333333")
            cell.alignment = Alignment(horizontal="center", vertical="center")
            cell.border = make_border()

            # Cột B: Nhóm
            cell = ws.cell(row=row, column=2, value=group_name)
            cell.fill = PatternFill("solid", fgColor=row_bg)
            if is_first:
                cell.font = Font(bold=True, color=C_GRP_BOLD_FG, size=10, name="Calibri")
            else:
                cell.font = Font(italic=True, color=C_GRP_ITER_FG, size=10, name="Calibri")
            cell.alignment = Alignment(
                horizontal="left", vertical="center", wrap_text=True, indent=1
            )
            cell.border = make_border()

            # Cột C: Câu hỏi
            cell = ws.cell(row=row, column=3, value=question)
            cell.fill = PatternFill("solid", fgColor=row_bg)
            cell.font = Font(size=10, name="Calibri", color="1A1A1A")
            cell.alignment = Alignment(
                horizontal="left", vertical="top", wrap_text=True, indent=1
            )
            cell.border = make_border()

            # Cột D: Câu trả lời (để trống cho khách điền)
            cell = ws.cell(row=row, column=4, value="")
            cell.fill = PatternFill("solid", fgColor=C_ANSWER_BG)
            cell.border = make_border()

            # Cột E: Trạng thái (checkbox)
            cell = ws.cell(row=row, column=5, value="☐")
            cell.fill = PatternFill("solid", fgColor=C_CHECKBOX_BG)
            cell.font = Font(size=14, name="Calibri", color="555555")
            cell.alignment = Alignment(horizontal="center", vertical="center")
            cell.border = make_border()

            stt += 1
            row += 1

    ws.freeze_panes = "A4"

    wb.save(filepath)
    print(f"✅ Đã tạo: {filepath}")
    print(f"   Tổng số câu hỏi: {stt - 1} câu | {len(questions_data)} nhóm")
    return filepath


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Tạo Debrief Checklist Excel gửi khách hàng tự điền"
    )
    parser.add_argument(
        "--type", required=True, choices=list(QUESTION_BANKS.keys()),
        metavar="TYPE",
        help=f"Loại hình: {', '.join(QUESTION_BANKS.keys())}",
    )
    parser.add_argument("--title", required=True,
                        help='Tiêu đề. VD: "CHO THUÊ VĂN PHÒNG HCM"')
    parser.add_argument("--budget", required=True,
                        help='Ngân sách. VD: "60-150 triệu/tháng"')
    parser.add_argument("--platforms", required=True,
                        help='Kênh. VD: "Google + Facebook + TikTok"')
    parser.add_argument("--agency", default="SEONGON",
                        help="Tên agency (mặc định: SEONGON)")
    parser.add_argument("--output", default=".",
                        help="Thư mục lưu file (mặc định: thư mục hiện tại)")
    args = parser.parse_args()

    generate_checklist(
        client_type=args.type,
        title=args.title,
        budget=args.budget,
        platforms=args.platforms,
        agency=args.agency,
        output_dir=args.output,
    )
