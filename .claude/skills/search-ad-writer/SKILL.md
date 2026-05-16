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
