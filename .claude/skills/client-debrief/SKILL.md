# Skill: Client Debrief Checklist Generator

## Mục đích
Tạo file Excel **checklist câu hỏi gửi cho khách hàng tự điền** trước hoặc trong buổi briefing.
Format đầu ra: `STT | Nhóm | Câu hỏi cần khai thác | Câu trả lời từ khách hàng | Trạng thái (☐)`

## Quy trình

### Bước 1 — Thu thập thông tin cơ bản từ AM
Hỏi nhanh 4 câu:
1. "Ngành nghề / lĩnh vực kinh doanh của khách là gì?"
2. "Ngân sách dự kiến? (VD: 60-150 triệu/tháng)"
3. "Kênh quảng cáo muốn chạy? (Google / Facebook / TikTok / khác)"
4. "Tên agency ghi trên file? (mặc định: SEONGON)"

### Bước 2 — Xác định client_type
Dựa vào ngành, chọn đúng loại để script dùng đúng bộ câu hỏi:

| Ngành | client_type |
|---|---|
| Cho thuê văn phòng, co-working space | `office_rental` |
| Bán hàng online, Shopee, TikTok Shop, e-commerce | `ecommerce` |
| Bất động sản nhà ở, đất nền, căn hộ | `real_estate` |
| F&B, nhà hàng, chuỗi đồ uống, thực phẩm | `fnb` |
| Thu lead chung: tài chính, giáo dục, SaaS, B2B | `lead_gen` |
| Xây dựng thương hiệu, ra mắt sản phẩm, awareness | `brand_awareness` |

### Bước 3 — Tạo file Excel checklist
Chạy lệnh Bash sau (thay các giá trị trong `{}`):

```bash
python3 ".claude/skills/client-debrief/generate_excel.py" \
  --type {client_type} \
  --title "{NGÀNH/TÊN DỰ ÁN — VIẾT HOA}" \
  --budget "{X-Y triệu/tháng}" \
  --platforms "{Google + Facebook + TikTok}" \
  --agency "{TÊN AGENCY}"
```

File sẽ được lưu tại thư mục hiện tại:
`{AGENCY}_Debrief_{title}_{YYYY-MM-DD}.xlsx`

### Bước 4 — Thông báo và hướng dẫn tiếp theo
Sau khi tạo xong, nói với AM:
> "File checklist đã sẵn sàng. Gửi file này cho khách hàng điền vào cột **'Câu trả lời từ khách hàng'**
> và đánh dấu ☑ vào cột **Trạng thái** khi đã trả lời xong từng câu.
> Khi khách gửi lại, bạn có thể dùng `/client-debrief` để phân tích và lên media plan."

## Các loại câu hỏi có sẵn
| client_type | Số nhóm | Tổng câu hỏi |
|---|---|---|
| office_rental | 7 nhóm | ~30 câu |
| ecommerce | 6 nhóm | ~23 câu |
| real_estate | 6 nhóm | ~23 câu |
| lead_gen | 6 nhóm | ~21 câu |
| brand_awareness | 5 nhóm | ~21 câu |
| fnb | 6 nhóm | ~22 câu |

## Lưu ý
- File Excel này **GỬI CHO KHÁCH** tự điền — không phải AM điền sau buổi họp
- Chỉ cần 4 thông tin đầu vào để tạo file, không hỏi thêm gì khác
- Nếu không rõ loại hình → dùng `lead_gen` (bộ câu hỏi tổng quát nhất)
- Tiêu đề file luôn in hoa để chuyên nghiệp
