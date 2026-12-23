/* ============================================================================
   TỆP: data/products.js
   NHIỆM VỤ: Lưu danh sách các sản phẩm thủ công truyền thống tại Nam Động –
             Xã Thiên Phủ theo đúng bảng nội dung dự án:
             1) Sản phẩm đũa tre/luồng (sp-dua)
             2) Sản phẩm gùi (sp-gui)
             3) Sản phẩm rổ, rá (sp-ro-ra)

   CÁCH THÊM 1 SẢN PHẨM MỚI (CHỈ CẦN LÀM 3 BƯỚC):
   1. Sao chép 1 khối từ dấu { đến dấu }, bên dưới và dán vào cuối danh sách.
   2. Đổi "id" thành mã riêng không dấu (ví dụ: "sp-moi").
   3. Sửa tên, chọn đúng "craftId" ("dua-tre-luong" hoặc "dan-lat") và "artisanId".
   ============================================================================ */

window.DATA_PRODUCTS = [
  {
    id: "sp-dua",
    craftId: "dua-tre-luong",
    artisanId: "ho-01",
    tenSanPham: "Sản phẩm đũa tre/luồng",
    chatLieu: "Cây tre, luồng già tự nhiên tại địa phương (đủ tuổi từ 3 năm trở lên)",
    dacDiem: "Thớ thịt dày, chắc tay, bề mặt chuốt nhẵn tự nhiên, phơi nắng không hóa chất tẩy trắng, ít cong vênh.",
    congDung: "Dùng trong bữa cơm hằng ngày (đũa ăn) và nấu nướng (đũa bếp), an toàn cho sức khỏe và thân thiện với môi trường.",
    cachSuDung: "Rửa sạch sau mỗi lần dùng, dựng nơi khô thoáng, tránh ngâm nước quá lâu để đũa luôn bền đẹp.",
    giaTri:
      "Gắn bó với đời sống sinh hoạt hằng ngày của bà con Nam Động – xã Thiên Phủ, góp phần tận dụng nguồn nguyên liệu tre luồng bản địa và duy trì sinh kế bền vững.",
    moTaNgan: "Đũa làm từ phần cật tre, luồng già tự nhiên, trải qua 6 công đoạn thủ công từ chọn cây, chẻ nan, chuốt tròn đến phơi nắng.",
    // Danh sách ảnh sản phẩm (có thể thêm trực tiếp tại mục Quản lý ảnh khi bật Admin)
    images: [
      {
        url: "assets/images/sanphamduatreluong.jpg",
        caption: "Sản phẩm đũa tre, luồng thủ công tự nhiên đựng trong ống đan nan"
      }
    ]
  },
  {
    id: "sp-gui",
    craftId: "dan-lat",
    artisanId: "ho-03",
    tenSanPham: "Sản phẩm gùi",
    chatLieu: "Nan giang, tre già chọn lọc và dây mây rừng buộc thủ công",
    dacDiem: "Mắt đan đều tay, đáy vuông chắc chắn, thân đan thoáng, miệng cạp vành mây bền dẻo mang đậm bản sắc vùng cao.",
    congDung: "Dùng đựng nông sản, vật dụng khi đi nương rẫy; đồng thời được sử dụng để trưng bày không gian văn hóa truyền thống.",
    cachSuDung: "Đeo hai dây quai cân bằng trên vai khi mang đồ; sau khi dùng giữ nơi khô ráo, tránh ẩm mốc và vật nặng đè biến dạng.",
    giaTri:
      "Chiếc gùi là hình ảnh quen thuộc gắn với lao động miền núi của đồng bào địa phương, kết tinh sự khéo léo và kinh nghiệm đan lát truyền đời của nghệ nhân xã Thiên Phủ.",
    moTaNgan: "Giới thiệu đặc điểm, công dụng, hình ảnh và thông tin chiếc gùi truyền thống đan tay tỉ mỉ từ tre, giang và mây rừng.",
    images: [
      {
        url: "assets/images/sanphamgui.jpg",
        caption: "Chiếc gùi truyền thống đan tay từ nan tre, giang với nẹp khung chắc chắn"
      }
    ]
  },
  {
    id: "sp-ro-ra",
    craftId: "dan-lat",
    artisanId: "ho-03",
    tenSanPham: "Sản phẩm rổ, rá",
    chatLieu: "Nan tre cật, nan giang vót mỏng và vành cạp mây rừng",
    dacDiem: "Rổ đan lóng thoáng thoát nước nhanh; rá đan nan nhỏ khít đều không lọt hạt gạo; vành cạp dày giữ dáng tròn bền bỉ.",
    congDung: "Dùng rửa rau quả, vo gạo, đãi đỗ, đựng thực phẩm và phơi nông sản sạch trong mỗi gia đình.",
    cachSuDung: "Gõ nhẹ loại bỏ vụn thức ăn, rửa sạch và treo nơi thoáng gió sau khi dùng để kéo dài tuổi thọ sản phẩm.",
    giaTri:
      "Vật dụng thân thuộc trong căn bếp truyền thống, thay thế đồ nhựa dùng một lần bằng chất liệu tre nứa tự nhiên thân thiện với môi trường.",
    moTaNgan: "Giới thiệu hình ảnh, công dụng và tư liệu nghề đan rổ, rá truyền thống bền đẹp, gần gũi với đời sống gia đình.",
    images: [
      {
        url: "assets/images/sanphamrora.jpg",
        caption: "Bộ sản phẩm rổ, rá, mẹt đan tay từ nan tre, giang và vành mây"
      }
    ]
  }
];
