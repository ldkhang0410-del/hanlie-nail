# Thiết kế: Web Portfolio Nail Cá Nhân

**Ngày:** 2026-06-27
**Trạng thái:** Đã duyệt thiết kế, chuẩn bị lập kế hoạch triển khai

## 1. Mục tiêu & Phạm vi

Một website portfolio cá nhân cho một thợ nail, tiếng Việt, dạng single-page cuộn dọc.
Mục đích: trưng bày các mẫu nail đẹp để thu hút khách / thể hiện tay nghề, kèm phần
giới thiệu bản thân và thông tin liên hệ tối thiểu ở footer.

**Trong phạm vi:**
- Trang chủ một trang gồm: Header, Hero, Gallery, Giới thiệu (About), Footer.
- Gallery hiển thị 30 ảnh nail hiện có trong `resource/`.
- Lightbox phóng to ảnh khi bấm.
- Responsive đầy đủ (mobile-first).
- Tên thương hiệu và thông tin liên hệ để **placeholder** (người dùng điền sau).

**Ngoài phạm vi (YAGNI):**
- Đặt lịch online, bảng giá/dịch vụ, đánh giá khách hàng.
- Đa ngôn ngữ, CMS, backend, database.

## 2. Công nghệ

- **Astro** — static site generator, build ra HTML tĩnh thuần.
- Component `<Image>` của Astro để tự nén ảnh, tạo nhiều kích cỡ (srcset) và lazy-load.
- Không backend, không database.
- Host: GitHub Pages hoặc Netlify (tĩnh, miễn phí).

## 3. Phong cách giao diện

**Tối giản hiện đại** (hướng C đã chọn):
- Nền trắng, chữ chính màu đậm (gần đen).
- Font sans-serif đậm cho tiêu đề, để ảnh nail làm điểm nhấn.
- Lưới ảnh xếp sát nhau, "gallery-first".
- Hiệu ứng nhẹ: fade-in khi cuộn tới, hover phóng nhẹ ảnh.

## 4. Cấu trúc trang (cập nhật 2026-06-27 — redesign nhiều khúc + animation)

Thay vì một gallery một cục, ảnh được trải thành nhiều "khúc" với bố cục & chuyển động khác nhau:

1. **Header** — tên/logo + menu neo. Sticky.
2. **Hero** — tên lớn + tagline + nút cuộn. Nền có 1 ảnh mờ **parallax**, chữ **hiện dần**.
3. **Ảnh lớn (statement)** — 1 ảnh nổi bật full-width, **parallax** trôi chậm.
4. **Lưới so le (masonry 1)** — ~8 ảnh cao thấp xen kẽ, **hiện dần so le** khi cuộn.
5. **Dải trôi ngang (marquee)** — ~10 ảnh tự chạy ngang liên tục, **chậm lại khi hover**.
6. **Split 2 cột** — đoạn text "Phong cách" + 2 ảnh chồng (nhịp nghỉ), **hiện dần + hover**.
7. **Lưới so le (masonry 2)** — phần ảnh còn lại, bố cục lệch so với masonry 1.
8. **Giới thiệu (About)** — 1 ảnh + đoạn text (tên, phong cách).
9. **Footer** — liên hệ (IG hwanyie_, Zalo, 0347 380 094).

### Animation (đã chốt — tất cả nhẹ, tôn trọng `prefers-reduced-motion`)
- **Hiện dần khi cuộn** (IntersectionObserver) + **so le thời gian** (transition-delay).
- **Parallax** trôi chậm (JS theo vị trí cuộn) cho hero bg + ảnh statement.
- **Marquee** tự trôi ngang (CSS keyframes), pause/chậm khi hover.
- **Hover** phóng nhẹ + viền cho ảnh (desktop).

### Phân bổ 30 ảnh
Hero bg (1, không vào lightbox) · Statement (1) · Masonry 1 (8) · Marquee (10) · Split (2) · Masonry 2 (8). About dùng lại 1 ảnh làm chân dung.

### Component mới
`Photo.astro` (ảnh bấm mở lightbox dùng chung), `FeatureImage.astro`, `MasonryGrid.astro`, `Marquee.astro`, `Split.astro`. Lightbox gom mọi phần tử `.lb-item` theo thứ tự DOM.

## 8. Restyle hồng dễ thương + flip (cập nhật 2026-06-27)

Đổi tông từ "tối giản trắng-đen" sang **hồng nude sang, dễ thương**, ảnh bo góc, thêm animation lật.

### Bảng màu (C · Hồng nude sang)
- Nền `#faf3ef`, chữ `#4a3b3f`, muted `#9a7f86`, viền `#f0dcd9`.
- Hồng chủ đạo `#d6889b`, hồng đậm (nhấn/tim) `#c07489`, be `#cdae93`.
- Nút bo tròn màu hồng; header/footer nền hồng nhạt; bóng đổ mềm màu hồng.

### Bo góc & chất dễ thương
- Mọi ảnh bo góc `--radius: 18px`, bóng `0 8px 24px rgba(192,116,137,.16)`.
- Icon trái tim ♥ ở các label khúc, tagline, footer.

### Animation lật (cả hai)
- **Lật hiện ra khi cuộn**: biến thể `reveal-flip-up / -left / -right` (perspective + rotateX/rotateY), gán **xen kẽ theo index** cho ảnh trong lưới/split.
- **Lật khi hover**: mỗi ảnh có cấu trúc `.flip-card` (mặt trước = ảnh, mặt sau = nền hồng + ♥ + "Xem ảnh"); hover/`focus` xoay `rotateY(180deg)`. Bấm vẫn mở lightbox.
- Áp dụng: 2 masonry, marquee, split. Ảnh statement: chỉ bo góc + parallax (không hover-flip).
- Tôn trọng `prefers-reduced-motion`: tắt lật & parallax, hiện ảnh tĩnh.

### File sửa
`global.css` (palette + bo góc + CSS flip-card + biến thể reveal-flip), `Photo.astro` (markup flip), `Marquee.astro` (flip cho ô ảnh), `Header/Hero/About/Footer.astro` (màu hồng + tim), `index.astro` (gán hướng lật xen kẽ).

## 5. Cấu trúc thư mục dự kiến

```
nail/
├── src/
│   ├── pages/index.astro        # trang chính ghép các section
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Gallery.astro
│   │   ├── Lightbox.astro        # hoặc script lightbox dùng chung
│   │   ├── About.astro
│   │   └── Footer.astro
│   ├── data/gallery.ts          # danh sách ảnh (+ caption tùy chọn)
│   └── styles/global.css
├── src/assets/nail/             # 30 ảnh chuyển từ resource/ vào để Astro tối ưu
├── public/                      # favicon, ảnh OG nếu cần
├── astro.config.mjs
└── package.json
```

> Astro tối ưu ảnh tốt nhất khi ảnh nằm trong `src/assets/`. Sẽ chuyển 30 ảnh từ
> `resource/` sang `src/assets/nail/`. Giữ lại `resource/` làm bản gốc cho tới khi xác nhận.

## 6. Tương tác & Chất lượng

- **Responsive** mobile-first; gallery co giãn theo breakpoint.
- **Lightbox**: đóng bằng nút X / phím Esc / bấm nền; chuyển ảnh bằng mũi tên trái/phải;
  hỗ trợ vuốt trên mobile (tùy chọn, không bắt buộc bản đầu).
- **Hiệu ứng**: fade-in ảnh khi cuộn (IntersectionObserver), hover phóng nhẹ.
- **SEO cơ bản**: thẻ title, meta description, Open Graph (tiêu đề, mô tả, ảnh đại diện), lang="vi".
- **Hiệu năng**: ảnh tối ưu qua Astro `<Image>`, lazy-load mặc định.

## 7. Tiêu chí hoàn thành

- `npm run dev` chạy được, hiển thị đủ 5 phần.
- Cả 30 ảnh hiển thị trong gallery, bấm vào mở lightbox và chuyển ảnh được.
- Hiển thị tốt trên mobile và desktop.
- `npm run build` tạo thư mục `dist/` tĩnh, sẵn sàng deploy.
- Tên/liên hệ là placeholder rõ ràng, dễ tìm để sửa.
