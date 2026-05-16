"""generate_excel.py - Xuất Excel bộ từ khóa LCP"""
import json, sys
from datetime import datetime
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

COLORS = {
    'LEAD':        {'fill': 'C0392B', 'font': 'FFFFFF'},
    'COMPETE':     {'fill': 'E67E22', 'font': 'FFFFFF'},
    'PARTICIPATE': {'fill': 'F1C40F', 'font': '000000'},
    'HEADER':      {'fill': '1F3864', 'font': 'FFFFFF'},
}

PARTICIPATE_KWS = ['cách', 'mẹo', 'tips', 'tốt nhất', 'review', 'đánh giá',
                   'hướng dẫn', 'là gì', 'tại sao', 'làm sao', 'thế nào',
                   'có nên', 'so sánh', 'kinh nghiệm']

def classify_lcp(keyword, brand):
    kw_lower = keyword.lower()
    if brand and brand.lower() in kw_lower:
        return 'LEAD'
    if any(pk in kw_lower for pk in PARTICIPATE_KWS):
        return 'PARTICIPATE'
    return 'COMPETE'

def create_excel(data, output_path):
    brand = data.get('brand', 'unknown')
    rows = []
    for topic_data in data.get('topics', []):
        topic = topic_data.get('topic', '')
        for kw in topic_data.get('keywords', []):
            rows.append({
                'topic': topic,
                'keyword': kw.get('keyword', ''),
                'volume': kw.get('volume', 0),
                'lcp': classify_lcp(kw.get('keyword', ''), brand)
            })
    
    order = {'LEAD': 0, 'COMPETE': 1, 'PARTICIPATE': 2}
    rows.sort(key=lambda r: (order[r['lcp']], -r['volume']))
    
    wb = Workbook()
    ws = wb.active
    ws.title = "Keywords LCP"
    
    headers = ['Topic', 'Keyword', 'Search Volume']
    for col_idx, header in enumerate(headers, 1):
        cell = ws.cell(row=1, column=col_idx, value=header)
        cell.font = Font(bold=True, color=COLORS['HEADER']['font'])
        cell.fill = PatternFill(start_color=COLORS['HEADER']['fill'],
                                 end_color=COLORS['HEADER']['fill'],
                                 fill_type='solid')
        cell.alignment = Alignment(horizontal='center', vertical='center')
    
    for row_idx, row_data in enumerate(rows, 2):
        lcp = row_data['lcp']
        color = COLORS[lcp]
        for col_idx, value in enumerate([row_data['topic'], row_data['keyword'], row_data['volume']], 1):
            cell = ws.cell(row=row_idx, column=col_idx, value=value)
            cell.fill = PatternFill(start_color=color['fill'], end_color=color['fill'], fill_type='solid')
            cell.font = Font(color=color['font'])
    
    for col_idx in range(1, 4):
        col_letter = get_column_letter(col_idx)
        max_length = max((len(str(ws.cell(row=r, column=col_idx).value or '')) for r in range(1, ws.max_row + 1)), default=10)
        ws.column_dimensions[col_letter].width = min(max_length + 2, 50)
    
    ws.freeze_panes = 'A2'
    
    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    wb.save(output_path)
    print(f"Da tao file: {output_path}")
    print(f"  Tong keywords: {len(rows)}")
    print(f"  LEAD: {sum(1 for r in rows if r['lcp']=='LEAD')}")
    print(f"  COMPETE: {sum(1 for r in rows if r['lcp']=='COMPETE')}")
    print(f"  PARTICIPATE: {sum(1 for r in rows if r['lcp']=='PARTICIPATE')}")

def main():
    if len(sys.argv) < 2:
        print("Cach dung: python3 generate_excel.py <input.json>")
        sys.exit(1)
    with open(sys.argv[1], 'r', encoding='utf-8') as f:
        data = json.load(f)
    today = datetime.now().strftime('%Y-%m-%d')
    brand_safe = data.get('brand', 'unknown').replace(' ', '-').lower()
    output_path = f"outputs/keywords/keywords-LCP-{brand_safe}-{today}.xlsx"
    create_excel(data, output_path)

if __name__ == '__main__':
    main()
