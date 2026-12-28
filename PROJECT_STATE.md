# PROJECT_STATE — Sinh nhật Khánh Vy (25/01/2027)

> Nguồn sự thật duy nhất của dự án. Đọc tệp này và source thật trước mỗi Build.
> Bản 1.0 (ứng viên phát hành, chờ chạy thử). Trạng thái nghiệm thu: xem KNOWN_LIMITATIONS.md (mới hơn mọi mục bên dưới).

## 1. Trạng thái Build
| Build | Trạng thái |
|---|---|
| 0: Hồ sơ dự án | Hoàn tất |
| 1: Nhà và môi trường | Đang làm (chờ xem thử, còn thiếu chi tiết) |
| 2: Điều khiển và tương tác | Đang làm (chờ thử trên thiết bị) |
| 3: Nhân vật và hội thoại | Đang làm (bản lõi) |
| 4: Thiết bị và media | Đang làm (chờ chạy thử) |
| 5: Cốt truyện | Đủ tính năng chính, chờ chạy thử toàn tuyến |
| 6: Tương thích và tối ưu | Bản lõi (chờ thử trên thiết bị) |
| Hoàn thiện cuối | Chưa thực hiện |

## 2. Mục tiêu
- Game 3D góc nhìn nhập vai: khám phá, tương tác đời sống, câu chuyện sinh nhật có mở đầu, sự kiện, hội thoại, kết thúc.
- Toàn bộ nội dung hiển thị bằng tiếng Việt tự nhiên (tên biến/API được dùng tiếng Anh).
- Anime 3D bán hiện thực; có vật liệu, texture, ánh sáng, bóng, chi tiết. Không dùng khối hộp sơ sài làm sản phẩm cuối.
- Birthday Wish Garden: lời chúc gắn với vật trang trí, mở như món bất ngờ. Lấy ý tưởng từ decomytree.net, không sao chép giao diện, mã, hình hay thương hiệu.
- Độ chặt chẽ kỹ thuật cao; không gọi đây là "phương pháp Harvard" chính thức.

## 3. Nền tảng và ràng buộc
- Người phát triển: ChatGPT Free, chủ yếu trên điện thoại; không giả định có IDE hay build cục bộ.
- Website tĩnh: HTML, CSS, JS, GLB/GLTF, texture, audio, video, JSON. Không PHP/Node/backend.
- GitHub Pages: Settings → Pages → Build and deployment → Deploy from a branch → branch, thư mục `/` (hoặc `/docs` nếu có giải thích).
- Không dùng GitHub Actions, không có `.github/workflows`.
- Đường dẫn tương đối; có `.nojekyll` nếu cần.
- Android 11–16, PC Windows/macOS/Linux, tablet; Chrome/Edge/Firefox, Safari tương thích tính năng. Dọc/ngang, safe area.
- Cảm ứng, chuột, bàn phím, gamepad (nếu hỗ trợ).
- Feature-detect, đồ họa thích ứng, không hứa cùng FPS trên mọi máy.
- Thư viện pin phiên bản; CDN lỗi phải có thông báo. Không dịch vụ trả phí, không API key bí mật.

## 4. Nhân vật
| | Khánh Vy | Phúc An |
|---|---|---|
| Sinh nhật | 25/01/2008 | 07/04/2008 |
| Chiều cao (tỷ lệ/collider) | 1,56 m | 1,70 m |
| Xưng hô | Tui – Ông | Tôi – Bà |
| Tên trong game | Khánh Vy | **Ansel** (hồ sơ: Ansel Pharos) |

- Vy (qua góc nhìn người gửi): dịu dàng, dễ thương, đôi lúc bướng, thấu hiểu, trêu "điên/khùng" thân mật, biết tung hứng.
- Thoại tự nhiên, đúng ngữ cảnh, không lặp máy móc, biết lắng nghe, không tán tỉnh quá đà.
- Không dùng dữ liệu hình thể để chấm điểm hay so sánh ngoại hình.

## 5. Liên kết
- Spotify: https://open.spotify.com/playlist/2tqZa525vuf2lcHoln8e8n
- Facebook Ansel Pharos: https://www.facebook.com/share/1CsMTcNrRY/
- Facebook Khánh Vy: https://www.facebook.com/share/1A3ToQhABy/
- Mở liên kết thật; không giả lập truy cập dữ liệu riêng tư; việc nhúng có thể bị nhà cung cấp hạn chế.

## 6. Thời gian và cốt truyện
- Bắt đầu 24/01/2027 23:00. Hệ số 2,5 (150 giây game = 60 giây thật).
- Mở đầu tự động: tạm biệt Ansel, lẩm bẩm buồn vì có lẽ không ai nhớ ngày mai, rồi trao quyền điều khiển.

| Giờ game | Sự kiện | Phút thật từ lúc bắt đầu (tính toán) |
|---|---|---|
| 00:00 | Chọn khách | 24 |
| 00:10 | Khách đến | 28 |
| 00:20 | Chuỗi chúc mừng, mở nhà kho | 32 |
| 01:00 | Khách về, chỉ còn Ansel và Vy | 48 |

- Kết: nói chuyện về việc "sẽ gặp nhau" dù đang đứng đối diện; Ansel nhận ra hai người đang cạnh nhau; Vy nhắc Ansel về vì muộn; Ansel nhìn Vy, ôm Vy; camera bay lên trời; fade to black; hiện lần lượt "Sinh nhật vui vẻ ♥, Moaw" và "Dạ~~~ 😸"; menu chơi lại/thoát.
- Trời đêm: nhiều sao, cực quang, đom đóm nhỏ chỉ bay trong vùng tối.

## 7. Giao diện và tương tác
- Tâm ngắm giữa màn hình; nút hành động ở dưới chỉ hiện khi nhìn vào vật tương tác được.
- Chat bên trái, bật/tắt được. Tự cuộn tới tin mới; người chơi cuộn lịch sử thì tạm dừng, sau 10 giây không thao tác mới cuộn về cuối.
- Camera theo pointer delta: vuốt phải nhìn phải, vuốt lên nhìn lên.
- Mobile: joystick và vùng vuốt camera riêng. Desktop: WASD + chuột.
- Cầm đồ có preview; đặt trên bề mặt/điểm neo hợp lý (kể cả tường); không xuyên, chồng, dính mesh.
- Cửa, cửa sổ, nội thất, thiết bị có tương tác thật.

## 8. Cấu trúc tài nguyên dự kiến
`index.html`, `css/`, `js/`, `data/`, `assets/{audio,videos,images,textures,animations}/`, `assets/models/{characters,house,furniture}/`
- TV phòng khách: `Anvy1.mp4`, `Anvy2.mp4`, `Anvy3.mp4`…
- TV ngoài sân: `ytb1.mp4`…
- Album: `Vyan1.png`, `Vyan2.png`, `Vyan3.png`…
- Đăng ký tệp qua `manifest.json`; thiếu tệp phải báo rõ.
- Ảnh/video người chơi nhập: IndexedDB; cài đặt nhỏ: localStorage. Không đồng bộ giữa thiết bị.

## 9. Tiêu chuẩn chất lượng
- Mỗi vật tương tác là object riêng, có ID ổn định, transform, mesh và collider tách biệt.
- Vẽ mặt bằng/tọa độ trước khi dựng; cửa là lỗ mở thật trên tường.
- Không giao cắt vô lý; có kiểm tra va chạm và danh sách lỗi.
- Physics fixed timestep/accumulator.
- Chỉnh sửa có kiểm soát; không vá chồng; không hai hệ thống cùng điều khiển camera/vật thể/listener.
- Mọi chức năng có trạng thái thật, xử lý lỗi, phản hồi tiếng Việt.
- Phân biệt rõ: đã kiểm tra bằng code hay chỉ là giả định; không bịa đã thử trên thiết bị.

## 10. Hiện trạng source (đọc mã ngày 23/12/2026, chưa chạy thử)
### index.html
- Một phòng 3D; Three.js 0.160.0 (import map), RoundedBoxGeometry, cannon-es 0.20.0, `qrcode-generator` 1.4.4, font Google Quicksand, `phone.js`.
- Có thể giữ/tái cấu trúc: renderer, bóng, raycast, `userData.act`, cầm/đặt/ném, ngồi/nằm, texture canvas, hiệu ứng sao/cực quang/đom đóm.

### phone.js
- IIFE: tin nhắn, gọi điện, camera, album, Spotify embed, ghi âm, QR, ghi chú, máy tính.
- Cốt truyện cũ cần loại bỏ: mảng `S` (Bố/Mẹ) và các liên hệ Bố, Mẹ, Em trai; hội thoại tự động liên quan.
- Ghép với index.html qua biến toàn cục (`openPhone`, `phoneHeld`, `snap`, `look`…).

### Lỗi/khác biệt so với yêu cầu
1. Camera đang ngược: `rotation.y += dx`, `rotation.x += dy` nên vuốt phải nhìn trái, vuốt lên nhìn xuống.
2. Thời gian: chu kỳ ngày đêm và đồng hồ/lịch dùng cơ chế riêng (có giờ thật của máy), chưa theo mốc 24/01/2027 23:00, hệ số 2,5.
3. Chưa di chuyển (joystick/WASD/gamepad).
4. Ảnh lưu bằng localStorage (tối đa 8), chưa dùng IndexedDB.
5. Máy tính dùng `Function()` để tính; nên thay bằng bộ phân tích biểu thức.
6. Âm thanh được gọi bằng `happybirthday.m4a` ở thư mục gốc; khi chuyển sang `assets/audio/` phải sửa đường dẫn.
7. Chưa có thông báo khi CDN lỗi tải.

### Tài nguyên
- `happybirthday.m4a`: có; AAC, 48 kHz stereo, 19,8 giây, 324.677 byte.
- `happybirthday.m4a` chính là `Happy Birthday To You .m4a` đã đổi tên (người phát triển xác nhận) vì game gọi theo tên này. Giữ nguyên tên `happybirthday.m4a`; không thiếu tệp âm thanh.
- Chưa có video `Anvy*.mp4`, `ytb*.mp4`, ảnh `Vyan*.png`, mô hình GLB.

## 11. Quyết định kỹ thuật
- Build 0 không sửa `index.html`, `phone.js`.

## 12. Cần quyết định
- Với hệ số 2,5, phải chơi 24 phút thật mới tới 00:00. Giữ nguyên, hay thêm nút tua/nghỉ để qua giờ?
- Nguồn mô hình nhân vật và nội thất GLB (tự dựng hay dùng tài nguyên có giấy phép phù hợp).
- Repo/trang công khai sẽ lộ ngày sinh, liên kết Facebook, ảnh của Vy: cần cân nhắc và hỏi Vy (hoặc giữ đến khi tặng).

## 13. Bước tiếp theo
Chờ Prompt Build 1.

## 14. Build 1 (mục này mới hơn mục 10)
**Tệp:** `index.html` viết mới, không còn nạp `phone.js`. Prototype cũ nên đổi tên thành `prototype.html`. Three.js 0.160.0 (OrbitControls, RoundedBoxGeometry).

**Mặt bằng** (mét; x đông, z nam; nhà x −6…6, z −4,5…4,5; tường 0,15; cao 2,8; cửa 0,95–1; bệ cửa sổ 0,9)
| Phòng | x | z | Kích thước |
|---|---|---|---|
| Khách | −6…0 | 0,8…4,5 | 6 × 3,7 |
| Bếp | 0…6 | 0,8…4,5 | 6 × 3,7 |
| Hành lang | −6…6 | −0,6…0,8 | 12 × 1,4 |
| Ngủ 1 | −6…−2,4 | −4,5…−0,6 | 3,6 × 3,9 |
| Ngủ 2 | −2,4…1,2 | −4,5…−0,6 | 3,6 × 3,9 |
| Vệ sinh | 1,2…3,4 | −4,5…−0,6 | 2,2 × 3,9 |
| Tắm | 3,4…6 | −4,5…−0,6 | 2,6 × 3,9 |

Cửa chính (−1,2; 4,5). Kho 3 × 2,6 tại (10,5; −3). Hàng rào bán kính 20.

**Object:** tên và tọa độ đồ nội thất nằm trong mảng `F` của `index.html` (29 món, mỗi món một group riêng); `House_*`, `Wall_*`, `Shed_Door_Locked`.

**Đã kiểm tra:** chồng lấn mặt chiếu bằng giữa 29 món và 5 vùng cửa quét (0 lỗi); cú pháp JavaScript.
**Chưa kiểm tra:** hiển thị trên trình duyệt/thiết bị, giao cắt 3D với tường và chi tiết, z-fighting, FPS. Chưa có ảnh preview.
**Còn thiếu:** normal/roughness/AO map riêng, độ dốc sàn tắm, đầu hồi mái, chi tiết trang trí và vật dụng cá nhân, mô hình GLB, chế độ chất lượng thích ứng.

## 15. Build 2 (đang làm)
**Điều khiển:** cảm ứng: cần gạt trái, vuốt để nhìn, nút trên màn hình. Chuột: bấm để khóa con trỏ, Esc để thoát. WASD/phím mũi tên, Shift chạy, Space nhảy, E tương tác, F hành động phụ. Gamepad: hai cần, A nhảy, X tương tác. Cài đặt: độ nhạy, đảo trục dọc.
**Vật lý:** bước cố định 1/60 s. Đồ vật dùng cannon-es 0.20.0; nhân vật dùng va chạm AABB riêng (bán kính 0,24; mắt 1,45; đi 2 m/s, chạy 3,5).
**Tương tác:** cửa, công tắc đèn, ghế/sofa/giường, vòi sen, lavabo, vòi bếp, nắp và xả bồn cầu; 6 đồ cầm được (gồm khung ảnh treo tường).
**Chưa làm:** gương phản chiếu, quạt, máy lạnh, rèm, mở cửa sổ, cánh tủ/ngăn kéo, nước đọng/tràn, âm thanh, hoạt ảnh thân nhân vật, pointer mask/collision group, snap, object pooling (nước hiện dùng mesh).
**Đã kiểm tra:** cú pháp, chồng lấn mặt bằng. **Chưa kiểm tra:** chạy trên trình duyệt, đi qua cửa, cầm/đặt/ném, hướng vuốt trên thiết bị thật.

## 16. Sửa lỗi và Build 3 (mới hơn mục 15)
- Sửa: 4 đầu hồi mái (nhà, kho); công tắc phòng tắm (x 4,95) và phòng khách (x −2,05).
- Build 2 thêm: gương phản chiếu, quạt, máy lạnh, 3 bộ rèm. **Còn thiếu:** mở cửa sổ, cánh tủ/ngăn kéo, nước đọng/tràn, âm thanh, collision group, snap, pooling.
- Build 3 có: Ansel đi lại (BFS lưới 0,25 m), nhãn tên; thân Vy thấy qua gương; hồ sơ localStorage khóa `ansel` = `{name, height 1.4–2, photo: dataURL ≤256px}`; giữ 1,5 s để trò chuyện; chat; trạng thái Idle/Walk/Talk (procedural).
- Dữ liệu thoại `DIALOG`: 6 chủ đề, 6 câu mở, 18 lựa chọn, 18 phản hồi, xoay vòng theo thứ tự (chưa phụ thuộc lịch sử).
- API: `spawnCharacter(profile)`, `editCharacterProfile()`, `startDialogue()`, `endDialogue()`.
- **Build 3 còn thiếu:** model GLB/skeleton (đang dùng mô hình tạm), AnimationMixer và các clip Run/Turn/Sit/Lie/Wave/Hug…, biểu cảm, thoại nhóm 3–5, đủ 11 chủ đề, ảnh lên khuôn mặt, chọn thoại bằng gamepad.
- **Đã kiểm tra:** cú pháp. **Chưa kiểm tra:** chạy trên trình duyệt.

## 17. Bổ sung Build 2–3 (mới hơn mục 14–16; chờ chạy thử)
- Build 2: cửa sổ trượt, cánh tủ, nước đọng, âm thanh WebAudio, bắt điểm 10 cm.
- Build 3: 11 chủ đề hai người (11 câu mở, 33 lựa chọn, 33 phản hồi), chống lặp 5 chủ đề, câu nối theo lựa chọn trước; 1 đoạn thoại nhóm 4 người với 3 lựa chọn; 2 bạn tên tạm (Minh, Thảo; xưng mình – bạn); chớp mắt, miệng; hoạt ảnh wave/celebrate/sit/lie/hug/blow qua `setAnim(npc,tên,giây)`; ảnh chân dung nổi trên đầu; lưu 60 dòng chat; chọn bằng gamepad (D-pad, A).
- Model: tự nạp `assets/models/characters/ansel.glb` nếu có (clip `idle`, `walk`, `talk`).
- **Chưa đạt tiêu chí:** model anime có rig (cần tệp), ảnh ghép UV khuôn mặt, ngăn kéo, va chạm cánh tủ, collision group. Chưa thử trên trình duyệt/thiết bị.

## 18. Build 4 (chờ chạy thử)
- `phone.js` viết mới, không còn cốt truyện cũ. API cho Build 5: `Dev.openPhone()`, `Dev.openTV('home'|'yard')`, `Dev.receiveMessage(tên,nội dung)`, `Dev.close()`.
- Manifest: `[{"file":"…","title":"…"}]` trong `assets/images/manifest.json`, `assets/videos/tv-home.json`, `tv-yard.json`. Thêm media: chép tệp vào cùng thư mục rồi thêm một dòng.
- Ảnh người dùng: IndexedDB `vy-media`. Tin nhắn, ghi chú, nhật ký: localStorage.
- Embed: Spotify (có nút mở ngoài). Facebook, Google, YouTube, TikTok mở tab mới.
- TV hiện video ở lớp phủ (giữ tỷ lệ, không cắt), chưa chiếu lên màn hình 3D.
- **Chưa làm:** widget, cử chỉ vuốt, màn hình điện thoại trên model 3D, quản lý dung lượng chi tiết.
- **Đã kiểm tra:** cú pháp. **Chưa kiểm tra:** trình duyệt, camera thật, giải mã âm thanh/video.

## 19. Sửa lỗi và Build 5 (chờ chạy thử)
- TV phát trên màn hình 3D (giữ tỷ lệ); cầm điều khiển trong 6 m sẽ hiện nút TV. Đồ vật dùng trọng lực AABB riêng (`itemStep`), không còn dùng cannon để rơi. Điện thoại có bàn phím số.
- Mốc (giây game từ 23:00): intro 0 → pick 3600 → arrive 4200 → party 4800 → end 7200. Lưu `localStorage.story` = `{t,done,m,f}`; chơi lại chỉ xóa khóa này.
- Thử nhanh: thêm `?debug=1` vào địa chỉ để hiện nút nhảy mốc.
- **Chưa đạt:** bút sửa hồ sơ cho khách ngoài Ansel; Ansel bê TV và cắm dây bằng hoạt ảnh; thảm/đồ ăn mới ở mức đơn giản; mở dở cảnh giữa chừng rồi tải lại sẽ không diễn lại đoạn đó; tiếng nến/pháo.
- **Đã kiểm tra:** cú pháp. **Chưa kiểm tra:** chạy toàn tuyến trên trình duyệt.

## 20. Build 5.1
- Thêm: bút sửa hồ sơ cho mọi khách (lưu trong `story.g`), Ansel bê TV và cắm dây, thảm tiệc, tiếng pháo/nến.
- Media: thử `assets/...` trước, sau đó thư mục gốc; thiếu manifest thì dùng tên mặc định.
- Tải lại giữa cảnh: cảnh đó diễn lại từ đầu (checkpoint chỉ lưu khi cảnh đã xong).
- **Chưa kiểm tra:** chạy toàn tuyến trên trình duyệt/thiết bị.

## 21. Build 6
- Cài đặt (`opt`, v:1), tự chỉnh đồ họa theo thời gian khung hình trung bình, lưu vị trí, xuất/nhập JSON, xóa dữ liệu (giữ Album), báo thiếu WebGL2 và mất context.
- TV bỏ qua tệp thiếu và quay vòng. YouTube, TikTok, Facebook: nhúng theo link bài/video; trang chủ và trang cá nhân phải mở ngoài (nhà cung cấp chặn).
- Mức đồ họa: Thấp (pixel ratio ≤0,75), Trung bình (≤1), Cao (≤1,5). Mục tiêu: máy mạnh 60 FPS, trung bình 30–45.
- Ma trận thử (tất cả **chưa thử**): Android 11–16 Chrome; Windows/macOS/Linux Chrome, Edge, Firefox; iPadOS Safari.
- **Chưa làm:** instancing, lazy-load, nén texture, migration IndexedDB, âm lượng thoại riêng (game không có giọng đọc), motion blur, màn hình tải có tiến trình.

## 22. Bản 6.2 (thay mốc thời gian ở mục 6 và 19)
- Chơi khoảng 6–7 phút. Cảnh chạy nối tiếp; thời gian rảnh: trước 00:00 40 s, sau khi khách đến 6 s, chụp ảnh 50 s, sau bài hát 30 s. Đồng hồ game nội suy theo mốc 23:00, 00:00, 00:10, 00:20, 00:35 (bài hát), 01:00; bỏ hệ số 2,5.
- Trong cảnh tự động: camera tự quay, ẩn mọi nút, phụ đề ở dưới. Chỉ còn bảng chọn khách (tự xác nhận sau 10 s). Nút “⏩ Tua” bỏ qua thời gian rảnh. Bỏ chế độ `?debug=1`.
- **Chưa chạy thử trên trình duyệt.**

## 23. Cấu trúc bản 1.0
`css/style.css`, `js/game.js`, `js/phone.js`, `data/dialogue.js`. Mọi nhắc đến mã trong `index.html` hay `phone.js` ở gốc là cũ.
