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
