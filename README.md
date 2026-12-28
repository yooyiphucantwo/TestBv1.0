# Sinh nhật Khánh Vy — 25/01/2027

## Đưa lên GitHub Pages (bằng điện thoại)
1. Giải nén zip.
2. Mở repository bằng trình duyệt, **Add file → Upload files**. Giữ đúng thư mục `css/`, `js/`, `data/`, `assets/`. Nếu điện thoại không chọn được cả thư mục: dùng **Create new file**, gõ `js/tam.txt` để tạo thư mục, rồi vào thư mục đó tải tệp lên.
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch** → `main`, `/ (root)` → Save. Không cần Workflows.
4. Mở trang, thấy “Bản 1.0” là đúng.

Xóa `index.html`, `phone.js` cũ không còn dùng ở thư mục gốc (bản mới dùng `js/phone.js`).

## Tệp bạn tự thêm
- `assets/videos/`: `ytb1.mp4`, `Anvy1.mp4`, `Anvy2.mp4`… (MP4 H.264/AAC)
- `assets/images/`: `Vyan1.png`, `Vyan2.png`…
- Thêm tệp mới: ghi thêm một dòng vào `manifest.json` / `tv-home.json` / `tv-yard.json`.

## Cấu trúc
`index.html` · `css/style.css` · `js/game.js`, `js/phone.js` · `data/dialogue.js` · `assets/`
