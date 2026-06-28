# Thiết kế: Font Cinzel + Hiệu ứng background pastel liquid

**Ngày:** 2026-06-28
**Dự án:** Website Hanlie Nail (Astro)
**Phạm vi:** Hai cải tiến trực quan độc lập nhưng triển khai cùng nhau — (1) áp dụng font Cinzel cho tiêu đề/branding, (2) hiệu ứng background pastel chảy mềm (mesh gradient CSS).

---

## 1. Mục tiêu

- Nâng cảm giác sang trọng, cổ điển cho thương hiệu bằng font chữ La Mã in hoa **Cinzel** ở các thành phần tiêu đề.
- Thêm hiệu ứng nền **pastel liquid gradient** (lấy cảm hứng từ video "Pastel Liquid Gradient with LED Mood Light") ở khu vực Hero và các khoảng nghỉ giữa section, hài hòa với tông hồng/be pastel sẵn có.
- Không làm rối mắt khu gallery ảnh nail; không hy sinh hiệu năng trên mobile và GitHub Pages.

## 2. Phần 1 — Font Cinzel

### Phạm vi áp dụng
- **Dùng Cinzel:** `h1, h2, h3`, `.brand` (logo header), `.hero-title`, `.label`.
- **Giữ sans-serif hệ thống (`--font` hiện có):** `body` và toàn bộ đoạn văn/thân nội dung. Lý do: Cinzel là font display chỉ có chữ in hoa kiểu Roman caps, không phù hợp đoạn văn dài.

### Cách tải font
- Self-host qua package **`@fontsource/cinzel`** (không gọi server ngoài, ổn định trên GitHub Pages, không lộ dữ liệu khách).
- Chỉ import các weight cần: **400** (regular) và **700** (bold) để giữ trang nhẹ.
- Import vào entrypoint chung được mọi trang dùng (`src/styles/global.css` qua `@import`, hoặc import trong layout/`index.astro`). Chọn cách import đảm bảo CSS font được nạp một lần cho toàn site.

### Thay đổi CSS (`src/styles/global.css`)
- Thêm biến trong `:root`: `--font-display: "Cinzel", serif;`
- Gán `font-family: var(--font-display)` cho nhóm selector branding ở trên.
- Điều chỉnh `letter-spacing` của nhóm tiêu đề: hiện `h1,h2,h3` đang `-0.02em`; đổi sang **dương** (vd `0.02em`) cho nhóm display để chữ in hoa thoáng và sang hơn. Áp dụng riêng cho nhóm display, không đổi spacing mặc định của thân văn.
- `.label` giữ `text-transform: uppercase` (hợp với Cinzel).

### File đụng tới
- `package.json` — thêm dependency `@fontsource/cinzel`.
- `src/styles/global.css` — biến font, gán selector, chỉnh letter-spacing, dòng import font.

## 3. Phần 2 — Background pastel liquid (CSS mesh gradient)

### Kỹ thuật
- Thuần CSS, **không JavaScript**.
- Một lớp nền chứa nhiều `radial-gradient` màu pastel — dùng bảng màu sẵn có: rose `#d6889b`, rose-deep `#c07489`, beige `#cdae93`, cùng các tông hồng/kem nhạt.
- Làm mềm bằng `filter: blur()`.
- Cho các mảng màu trôi bằng `@keyframes`: animate `transform` (dịch vị trí + scale chậm) và/hoặc `opacity`, chu kỳ ~18–25s, lặp vô hạn → cảm giác chất lỏng chảy mềm.

### Cấu trúc & vị trí
- **Hero (hiệu ứng đầy đủ):** thêm phần tử nền trong `Hero.astro`, vd `<div class="liquid-bg" aria-hidden="true">`, đặt `position: absolute; inset: 0; z-index: 0`. Nội dung `.hero-inner` nâng `z-index: 1` để chữ Cinzel tối màu đọc rõ trên nền pastel sáng.
- **Khoảng nghỉ giữa section (bản nhạt):** tạo class dùng lại được `.liquid-bg` + biến thể `.liquid-bg--soft` (opacity/độ bão hòa thấp hơn) trong `global.css`, dùng cho các dải phân cách/section giới thiệu.
- **Gallery giữ nền sạch** để ảnh nail nổi bật — không phủ hiệu ứng lên khu gallery.

### Hiệu năng & khả năng tiếp cận
- Tôn trọng `prefers-reduced-motion: reduce` (đã có block sẵn trong `global.css`): tắt animation, giữ nền gradient tĩnh.
- Keyframes chỉ animate `transform`/`opacity` (GPU-friendly), tránh thuộc tính gây reflow.
- Đảm bảo độ tương phản chữ đủ đọc trên nền pastel.
- Nền `aria-hidden="true"` (trang trí, không đọc bởi screen reader).

### File đụng tới
- `src/components/Hero.astro` — thêm div nền + style hiệu ứng.
- `src/styles/global.css` — class `.liquid-bg` / `.liquid-bg--soft` dùng chung cho các khoảng nghỉ.

## 4. Kiểm thử

- `npm run dev`:
  - Font Cinzel hiển thị đúng ở logo header, hero title, các tiêu đề section, label; thân văn vẫn sans-serif.
  - Hiệu ứng background pastel chảy mượt ở Hero; bản nhạt ở các khoảng nghỉ; chữ vẫn đọc rõ; gallery giữ nền sạch.
  - Bật `prefers-reduced-motion` (giả lập trong DevTools) → animation tắt, nền tĩnh.
- `npm run build` chạy không lỗi.

## 5. Ngoài phạm vi (YAGNI)

- Không dùng canvas/WebGL/shader cho background.
- Không áp Cinzel cho thân văn, `.btn`, footer (trừ khi yêu cầu thêm sau).
- Không phủ hiệu ứng nền lên khu gallery.
- Không refactor các phần không liên quan.
