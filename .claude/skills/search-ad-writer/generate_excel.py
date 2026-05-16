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

    # Headers theo chuẩn GAE — thứ tự: Campaign > Ad Group > Headlines > Descriptions > Paths > URL
    headers = (
        ["Campaign", "Ad Group", "Ad type"] +
        [f"Headline {i}" for i in range(1, 16)] +
        [f"Description {i}" for i in range(1, 5)] +
        ["Path 1", "Path 2", "Final URL"]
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

    # Data row — thứ tự khớp với headers
    values = (
        [data["campaign"], data["adgroup"], "Responsive search ad"] +
        [data.get(f"h{i}", "") for i in range(1, 16)] +
        [data.get(f"d{i}", "") for i in range(1, 5)] +
        [data.get("path1", ""), data.get("path2", ""), data.get("url", "")]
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
