// Nạp toàn bộ ảnh trong src/assets/nail/ một lần, sắp xếp theo tên để thứ tự ổn định.
const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/nail/*.{jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true }
);

export const images: ImageMetadata[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, mod]) => mod.default);
