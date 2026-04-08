# Scene Visualizer (Text → Layout)

**Scene Visualizer** là một extension dành cho SillyTavern, cho phép chuyển đổi mô tả cảnh (text) thành bố cục trực quan 2D theo thời gian thực. Công cụ này giúp người dùng dễ dàng hình dung vị trí nhân vật, không gian và tương tác trong các đoạn roleplay hoặc storytelling phức tạp.

---

## Mục tiêu

- Giải quyết vấn đề “mù không gian” khi đọc hoặc viết cảnh dài  
- Tăng tính trực quan trong roleplay  
- Hỗ trợ xây dựng combat scene, staging, và blocking nhân vật  
- Là nền tảng cho các hệ thống simulation phức tạp hơn  

---

## Tính năng chính

### 1. Text → Scene Layout
- Phân tích nội dung hội thoại để trích xuất quan hệ không gian  
- Tự động xác định vị trí tương đối giữa các thực thể  
- Hiển thị dưới dạng sơ đồ 2D trực quan  

### 2. Scene Graph Engine
- Chuyển đổi text thành cấu trúc dữ liệu (scene graph)  
- Dễ dàng mở rộng cho AI parsing hoặc logic nâng cao  
- Hỗ trợ nhiều loại quan hệ: trái/phải/trước/sau  

### 3. Canvas Rendering
- Hiển thị nhân vật và đối tượng trên canvas  
- Cập nhật realtime khi generate scene  
- Nhẹ, không phụ thuộc thư viện ngoài  

### 4. Modular Architecture
- Tách riêng parser và renderer  
- Dễ bảo trì và mở rộng  
- Phù hợp tích hợp thêm AI hoặc physics logic  

---

## Kiến trúc hệ thống

```
Chat Text
↓
Parser (Regex / AI)
↓
Scene Graph (JSON)
↓
Renderer (Canvas 2D)
```

---

## Use Cases

- Roleplay nhiều nhân vật  
- Combat scene cần xác định vị trí  
- Visual hóa narrative phức tạp  
- Debug logic không gian trong story  
- Xây dựng nền tảng cho AI Dungeon Master  

---

## Định hướng phát triển

- AI-based parsing (LLM extraction)  
- Drag & drop chỉnh sửa vị trí trực tiếp  
- Grid system cho combat  
- Hỗ trợ vật thể (object, environment)  
- Mini-map & fog of war  
- 3D visualization (WebGL / Three.js)  
- Đồng bộ realtime multi-user  

---

## Hạn chế hiện tại

- Parser còn đơn giản (rule-based)  
- Chưa xử lý ngôn ngữ tự nhiên phức tạp  
- Chưa có hệ tọa độ chuẩn hóa  
- Không có collision hoặc physics  

---

## Đóng góp

Mọi đóng góp đều được hoan nghênh:
- Cải thiện parser  
- Tối ưu rendering  
- Thêm tính năng mới  
- Báo lỗi và đề xuất  

---

## Giấy phép

MIT License
```
