// =========================================================================
// CẤU HÌNH CHUNG PBM - PHẬT BẢN MỆNH (V2.9.3 — POPUP CHỌN TUỔI 0MS & ĐỒNG BỘ 6 MÓN)
// =========================================================================
const PBM_CONFIG = {
  BRAND_NAME: "PBM — Phật Bản Mệnh",
  BRAND_SHORT: "PBM",
  PRICE: 329000,
  PRICE_TEXT: "329.000đ",
  PRICE_TWO: 658000,
  PRICE_TWO_TEXT: "658.000đ",
  OLD_PRICE_TEXT: "913.000đ",
  HOTLINE: "0787.959.222",
  HOTLINE_RAW: "0787959222",
  ZALO_URL: "https://zalo.me/0787959222",
  WORK_HOURS: "08:00 – 21:30 hằng ngày",

  // 1. Dán Facebook Pixel ID thật của bạn vào đây trước khi chạy Ads:
  PIXEL_ID: "927984628956846",

  // 2. Link Google Apps Script của bạn (đã điền sẵn):
  WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbyaz385SmCgF65dR9W18hGvklpvBXD8tvsvLsupWQKHlpmBl-qPGVh3p1Wsk8NYvAZX/exec"
};

// Bảng quy đổi giá trị: Mua 1 Tặng 5 — Nhận đủ 6 món chỉ 329.000đ
const PBM_VALUE_ITEMS = [
  {
    title: "01 Mặt Phật Bản Mệnh Gàu Đồng Nguyên Khối",
    sub: "Đúng vị Phật theo tuổi, bản lề đóng mở chế tác thủ công",
    price: "490.000đ",
    free: false,
    badge: ""
  },
  {
    title: "Tặng 01 Mặt đá cùng vị Phật Bản Mệnh",
    sub: "Đá nguyên khối tự nhiên A2, chế tác sắc nét",
    price: "199.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 02 Vòng tay Tỳ Hưu đen Obsidian",
    sub: "Đá núi lửa tự nhiên hộ thân, hút tài lộc",
    price: "105.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 01 Dây đeo hợp kim + Hộp cứng cao cấp",
    sub: "Sang trọng, chắc chắn — đeo ngay hoặc làm quà biếu",
    price: "89.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 01 Voucher Freeship toàn quốc",
    sub: "Áp dụng riêng cho đơn đặt trước Tết Nguyên Đán",
    price: "30.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 01 Quà Phong Thuỷ ngẫu nhiên",
    sub: "Đặt từ 2 bộ trở lên được TẶNG NGẪU NHIÊN thêm 01 pháp khí cao cấp",
    price: "",
    free: true,
    badge: "Quà hữu duyên",
    isGift: true
  }
];

// 4 Thông số chế tác chuẩn trang sức (hiển thị tại Chặng 3)
const PBM_CRAFT_SPECS = [
  { label: "Chất liệu", val: "Đồng nguyên khối ánh cổ" },
  { label: "Cơ chế", val: "Gàu mở nắp bản lề khít" },
  { label: "Đá viền", val: "Đá xanh lục bảo thủ công" },
  { label: "Đi kèm", val: "Dây đeo + Hộp cứng sang" }
];

// 4 Ảnh cận cảnh chế tác hiển thị dạng lưới 2x2 gọn gàng (Chặng 4)
const PBM_CRAFT_GRID = [
  { src: "assets/images/open1.webp", cap: "Gàu đồng mở nắp bản lề đầm tay" },
  { src: "assets/images/open2.webp", cap: "Tượng mạ vàng & viền đá xanh" },
  { src: "assets/images/matsau1.webp", cap: "Mặt sau chạm nổi hoa sen" },
  { src: "assets/images/matsau2.webp", cap: "Cạnh bên chạm lọng mây cuộn" }
];

// 6 Mẫu pháp khí quà tặng cao cấp (CHỈ áp dụng khi đặt từ 2 sản phẩm trở lên)
const PBM_GIFT_GALLERY = [
  { src: "assets/images/qua-1.webp", name: "Gàu Pháp Luân Thần Tài" },
  { src: "assets/images/qua-2.webp", name: "Chày Kim Cang hộ thân" },
  { src: "assets/images/qua-3.webp", name: "Tượng Phật cầm tay" },
  { src: "assets/images/qua-4.webp", name: "Hoàng Thần Tài tọa sen" },
  { src: "assets/images/qua-5.webp", name: "Tượng Bản Mệnh mạ vàng" },
  { src: "assets/images/qua-6.webp", name: "Cửu Cung Bát Quái xoay" }
];

// 3 Thẻ Giá Trị Cốt Lõi (Rút gọn súc tích ~120 chữ, đặt dưới Form cho người kỹ tính đọc thêm)
const PBM_BENEFIT_CARDS = [
  {
    num: "01",
    tag: "Bình an & Vững tâm",
    title: "Điểm tựa tinh thần trước năm nhiều biến động",
    img: "assets/images/nen2.webp",
    desc: "Đeo đúng vị Phật bản mệnh bên mình giúp giữ tâm tĩnh tại, giảm lo âu nóng vội và hạn chế va chạm hiểu lầm nơi làm việc hay khi đi xa."
  },
  {
    num: "02",
    tag: "Sáng suốt giữ tài lộc",
    title: "Tỉnh táo quyết định, giữ chặt thành quả cả năm",
    img: "assets/images/nen4.webp",
    desc: "Tài lộc bền vững bắt nguồn từ cái đầu tỉnh táo — tránh chi tiêu cảm tính, vững phong thái khi đàm phán và tích lũy lâu dài."
  },
  {
    num: "03",
    tag: "Đồng nguyên khối đúc đặc",
    title: "Cầm đầm tay, bền đẹp càng đeo càng lên sắc cổ",
    img: "assets/images/nen5.webp",
    desc: "Khung gàu đúc đồng đặc xử lý ánh cổ chống xỉn, bản lề đóng mở khít bảo vệ tôn tượng bên trong — khác hẳn hàng hợp kim rỗng nhẹ."
  }
];

// 4 Câu hỏi thường gặp (đặt dưới Form, cập nhật giá 329.000đ)
const PBM_FAQS = [
  {
    q: "Tôi có được mở hộp kiểm tra đúng vị Phật theo tuổi trước khi trả tiền không?",
    a: "Hoàn toàn được. Bạn không cần đặt cọc trước; khi bưu tá giao tới, bạn mở nắp bản lề kiểm tra đúng tôn tượng vị Phật theo tuổi, độ đầm tay của gàu đồng và đủ 6 món quà tặng rồi mới thanh toán 329.000đ."
  },
  {
    q: "Đồng nguyên khối đeo lâu có bị đen hay kích ứng da không?",
    a: "Gàu đồng nguyên khối đúc đặc được xử lý bề mặt ánh cổ sang trọng, càng đeo lâu càng lên nước trầm đẹp, không bong tróc lớp sơn như hàng rỗng nhẹ giá rẻ. Khi cần sáng lại chỉ cần lau nhẹ bằng khăn mềm khô."
  },
  {
    q: "Đeo Mặt Phật Bản Mệnh có kiêng kỵ gì không? Đi tắm có cần tháo?",
    a: "Bạn nên tháo khi đi tắm, đi bơi hoặc xịt nước hoa trực tiếp lên mặt đồng để giữ độ bền sáng đẹp lâu nhất. Khi đi ngủ có thể đặt nơi sạch sẽ đầu giường hoặc đeo bình thường nếu thấy thoải mái."
  },
  {
    q: "Mặt đá A2 và vòng tay Tỳ Hưu Obsidian tặng kèm có phải đá tự nhiên không?",
    a: "Cả mặt đá cùng vị Phật (đá nguyên khối tự nhiên A2) và vòng Tỳ Hưu đen (đá núi lửa Obsidian) đều là đá tự nhiên mát tay, không phải nhựa đúc. PBM bảo hành 1 đổi 1 nếu có lỗi chế tác hoặc bong đá."
  }
];

// Ảnh thật khách hàng / đóng gói đặt sát ngay trên Form
const PBM_FEEDBACK_PHOTOS = [
  { src: "assets/images/fb-1.webp", cap: "Đóng gói đủ 6 món" },
  { src: "assets/images/fb-2.webp", cap: "Cầm tay đầm chắc" },
  { src: "assets/images/fb-3.webp", cap: "Kiểm tra mới trả tiền" }
];

// 2 Đánh giá xác thực nổi bật đặt ngay trên Form
const PBM_TOP_FEEDBACKS = [
  {
    name: "Anh Nam (Tuổi Thìn 1988 • Bắc Ninh)",
    badge: "Đã kiểm tra hàng",
    text: "Mở ra kiểm tra trước mặt chú giao hàng mới trả tiền. Mặt gàu cầm nặng và chắc tay, mở bản lề thấy tượng Phổ Hiền nét lắm. Vòng đen với mặt đá tặng kèm sờ mát tay."
  },
  {
    name: "Chị Mai (Tuổi Sửu 1985 • Bình Dương)",
    badge: "Thỉnh trước Tết",
    text: "Năm tới tuổi Sửu xung Thái Tuế nên mình đặt sớm 2 bộ cho hai vợ chồng luôn. Nhân viên gọi hỏi kỹ tuổi từng người, nhận đủ 6 món, hộp đựng cứng cáp nhìn rất lịch sự."
  }
];

// Dữ liệu 12 con giáp năm Đinh Mùi 2027 (V2.9: tinh gọn súc tích + tăng độ sắc nét cho cả 8 tuổi mở vận)
const ZODIAC_DATA = {
  "ty": {
    slug: "ty", name: "Tý", years: "1960, 1972, 1984, 1996", yearsShort: "60 · 72 · 84 · 96",
    buddha: "Thiên Thủ Thiên Nhãn Bồ Tát",
    tag2027: "Hại Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-ty.webp",
    headline: "Lưu tâm tuổi Tý năm 2027: Hại Thái Tuế — đề phòng “làm nhiều hưởng ít, vướng hiểu lầm”",
    sapo: "Bước vào năm Đinh Mùi 2027, người tuổi Tý gặp cục diện Tương Hại với Thái Tuế: các kế hoạch tưởng chừng rất chắc chắn lại dễ trục trặc ở bước chốt cuối và phát sinh khoản chi âm thầm.",
    warnings: [
      { title: "Dễ gặp trục trặc ở bước chốt cuối", desc: "Công việc và hợp tác đang thuận bỗng chững lại, dễ vướng hiểu lầm hoặc tiểu nhân nói sau lưng." },
      { title: "Hao hụt tài chính âm thầm", desc: "Phát sinh nhiều khoản chi ngoài dự tính, cho vay khó thu hồi hoặc vội tin lời mời gọi thiếu chắc chắn." },
      { title: "Tâm trạng căng thẳng, khó ngủ", desc: "Áp lực công việc lẫn gia đình dồn lại khiến đầu óc nặng nề, khó giữ sự tỉnh táo thường ngày." }
    ],
    solution: "Thiên Thủ Thiên Nhãn Bồ Tát độ trì riêng tuổi Tý — chuẩn bị sớm trước Tết Nguyên Đán giúp giữ tâm tĩnh tại, tránh hao tài và nhận diện đúng người đúng việc suốt năm 2027."
  },
  "suu": {
    slug: "suu", name: "Sửu", years: "1961, 1973, 1985, 1997", yearsShort: "61 · 73 · 85 · 97",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Xung Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-suu.webp",
    headline: "Lưu tâm đặc biệt tuổi Sửu 2027: Chính Xung Thái Tuế — biến động mạnh công việc & dòng tiền",
    sapo: "Năm Đinh Mùi 2027 tạo thế Sửu – Mùi tương xung. Đây là năm hoàn cảnh bên ngoài dễ thay đổi đột ngột, một quyết định nóng vội trong lúc căng thẳng có thể làm hao hụt thành quả tích cóp nhiều năm.",
    warnings: [
      { title: "Xáo trộn bất ngờ về việc làm & dòng tiền", desc: "Dễ gặp thay đổi vị trí, hướng kinh doanh hoặc phải xoay xở khoản chi lớn phát sinh đột ngột." },
      { title: "Giao tiếp & đi lại dễ nóng vội", desc: "Tranh luận nhỏ dễ trở nên gay gắt làm mất mối làm ăn; đi lại đường dài cần giữ đầu óc thật tỉnh táo." },
      { title: "Tự ôm đồm lo toan, dễ kiệt sức", desc: "Thói quen gánh vác một mình khi nhiều việc dồn cùng lúc dễ làm suy giảm tinh thần và giấc ngủ." }
    ],
    solution: "Hư Không Tạng Bồ Tát hộ trì người tuổi Sửu — thỉnh sớm từ trước giao thừa để có điểm tựa vững vàng, giữ chặt kho tài lộc và đi qua năm Xung Thái Tuế êm đẹp."
  },
  "dan": {
    slug: "dan", name: "Dần", years: "1962, 1974, 1986, 1998", yearsShort: "62 · 74 · 86 · 98",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Mở vận giữ tài", tagMild: true,
    img: "assets/images/tuoi-suu.webp",
    headline: "Tuổi Dần năm 2027: Tiền vào đều nhưng dễ “vào nhanh ra vội” nếu chủ quan đầu năm",
    sapo: "Năm Đinh Mùi 2027 mở ra nhiều cơ hội tăng thu nhập cho tuổi Dần, nhưng điểm đáng ngại nhất lại là tình trạng làm ra tiền mà khó giữ — dễ hụt tay vì nóng vội hoặc tin nhầm người.",
    warnings: [
      { title: "Hao tài vì xuống tiền quá vội", desc: "Dễ bị cuốn theo lời mời đầu tư sinh lời nhanh khi chưa kiểm kỹ, dẫn tới kẹt vốn và thất thoát." },
      { title: "Thẳng tính dễ mất lòng quý nhân", desc: "Một lời nói bộc trực lúc đàm phán có thể làm hỏng mối hợp tác béo bở ngay trước khi chốt." },
      { title: "Lao lực đầu năm, hụt hơi cuối năm", desc: "Ôm việc dồn dập dễ khiến phán đoán kém sắc bén đúng lúc cần đưa ra quyết định tài chính quan trọng." }
    ],
    solution: "Hư Không Tạng Bồ Tát độ trì tuổi Dần — thỉnh sớm trước Tết giúp tiết chế nóng vội, giữ cái đầu lạnh để khóa chặt tiền tài và đón đúng quý nhân nâng đỡ."
  },
  "mao": {
    slug: "mao", name: "Mão", years: "1963, 1975, 1987, 1999", yearsShort: "63 · 75 · 87 · 99",
    buddha: "Văn Thù Bồ Tát",
    tag2027: "Đón quý nhân", tagMild: true,
    img: "assets/images/tuoi-mao.webp",
    headline: "Tuổi Mão năm 2027: Nhiều cơ duyên tài lộc nhưng dễ vướng thị phi & mất lộc vì cả nể",
    sapo: "Bước sang năm Đinh Mùi 2027, vận quan hệ của người tuổi Mão mở rộng mạnh — nhưng ranh giới giữa gặp quý nhân và vướng rắc rối lời ra tiếng vào lại rất mong manh nếu thiếu tỉnh táo.",
    warnings: [
      { title: "Dễ bị kéo vào thị phi không đáng", desc: "Cả nể chia sẻ nhầm người dễ khiến uy tín cá nhân bị ảnh hưởng, làm chậm đường thăng tiến." },
      { title: "Chần chừ để tuột mất cơ hội tốt", desc: "Bị phân tâm bởi chuyện bên lề dễ khiến bạn do dự đúng lúc cần chốt kèo nâng tầm thu nhập." },
      { title: "Chịu thiệt tài chính vì ngại từ chối", desc: "Dễ đứng ra gánh việc hoặc hỗ trợ tiền bạc cho người khác khiến kế hoạch của mình bị hụt." }
    ],
    solution: "Văn Thù Bồ Tát hộ mệnh tuổi Mão — biểu tượng trí tuệ soi sáng, giúp gia chủ nhìn rõ người nên tin, tránh xa thị phi và nắm trọn cơ hội tài lộc ngay từ đầu năm 2027."
  },
  "thin": {
    slug: "thin", name: "Thìn", years: "1964, 1976, 1988, 2000", yearsShort: "64 · 76 · 88 · 00",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Giữ lộc vững vị thế", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Tuổi Thìn năm 2027: Đề phòng kẹt dòng tiền, sai sót giấy tờ & khoản chi lớn ngoài dự tính",
    sapo: "Người tuổi Thìn mang nhiều dự định lớn trong năm 2027, nhưng chỉ một phút chủ quan khi ký kết hoặc tin lời hứa miệng cũng có thể làm hao hụt khoản tích lũy vất vả mới gây dựng được.",
    warnings: [
      { title: "Rủi ro giấy tờ, hợp đồng & dòng tiền", desc: "Chủ quan bỏ qua chi tiết nhỏ trong thỏa thuận dễ khiến bị động tiền bạc hoặc phát sinh chi phí lớn." },
      { title: "Dễ xuống tiền theo cảm xúc", desc: "Lời mời gọi lợi nhuận nhanh đầu năm dễ làm lung lay nếu không giữ tâm thế thật tĩnh để kiểm chứng." },
      { title: "Áp lực kỳ vọng dễ gây căng thẳng", desc: "Gánh nặng công việc và gia đình chồng chất dễ khiến nóng nảy, làm rạn nứt quan hệ thân cận." }
    ],
    solution: "Phổ Hiền Bồ Tát độ trì tuổi Thìn — thỉnh sớm trước Tết Nguyên Đán làm điểm tựa vững tâm, giữ chặt thành quả và củng cố vị thế tài lộc bền lâu."
  },
  "ty_ran": {
    slug: "ty_ran", name: "Tỵ", years: "1965, 1977, 1989, 2001", yearsShort: "65 · 77 · 89 · 01",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Vững tâm dưỡng lực", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Tuổi Tỵ năm 2027: Tránh hao lực vì ôm đồm & hao tiền vì cả nể chuyện bảo lãnh",
    sapo: "Năm Đinh Mùi 2027 khiến khối lượng công việc của tuổi Tỵ tăng nhanh đột ngột — nếu không giữ sự tỉnh táo và ranh giới rõ ràng trong tiền bạc, bạn rất dễ mệt tâm mà tiền vẫn khó tụ.",
    warnings: [
      { title: "Hao tổn tinh thần, khó ngủ sâu", desc: "Suy nghĩ nhiều đầu mối cùng lúc khiến cơ thể mỏi mệt, dễ mắc sai sót không đáng ở việc chính." },
      { title: "Nguy cơ mất tiền vì cả nể người quen", desc: "Đứng ra bảo lãnh hoặc cho vay thiếu ràng buộc trong năm 2027 rất dễ rơi vào thế khó đòi." },
      { title: "Làm dàn trải khiến tài lộc bị phân tán", desc: "Ôm quá nhiều hướng nhỏ cùng lúc dễ tốn công sức mà kết quả thu về chậm hơn kỳ vọng." }
    ],
    solution: "Phổ Hiền Bồ Tát hộ mệnh tuổi Tỵ — giúp buông bớt lo âu thừa thãi, giữ đầu óc minh mẫn để bảo vệ tiền bạc và đi đường dài vững chắc năm 2027."
  },
  "ngo": {
    slug: "ngo", name: "Ngọ", years: "1966, 1978, 1990, 2002", yearsShort: "66 · 78 · 90 · 02",
    buddha: "Đại Thế Chí Bồ Tát",
    tag2027: "Đón vận bứt phá", tagMild: true,
    img: "assets/images/tuoi-ngo.webp",
    headline: "Tuổi Ngọ năm 2027: Cơ hội bứt phá lớn nhưng dễ lỡ nhịp & sai sót vì chốt quá vội",
    sapo: "Nhịp công việc năm Đinh Mùi 2027 của người tuổi Ngọ tăng tốc rõ rệt. Chỉ cần giữ được cái đầu lạnh ở những khúc cua quan trọng, bạn sẽ bứt lên mạnh; ngược lại, sốt ruột sẽ phải trả giá bằng tiền.",
    warnings: [
      { title: "Chốt vội theo cảm xúc dễ trả giá đắt", desc: "Thiếu 1 nhịp kiểm tra trước khi ký kết hoặc xuống tiền dễ tạo sai sót tốn nhiều công sức sửa chữa." },
      { title: "Nóng tính dễ đánh mất khách & cộng sự", desc: "Áp lực tiến độ dễ khiến lời nói gắt gỏng, vô tình đẩy người sẵn sàng hỗ trợ mình ra xa." },
      { title: "Đi lại, công tác nhiều cần giữ tỉnh táo", desc: "Di chuyển dày đặc trong năm 2027 đòi hỏi sự bình tĩnh tuyệt đối, tránh tâm lý vội vàng." }
    ],
    solution: "Đại Thế Chí Bồ Tát độ trì tuổi Ngọ — dùng ánh sáng trí tuệ tiết chế nóng vội, giữ tâm sáng suốt để biến thời cơ 2027 thành tài lộc thực sự."
  },
  "mui": {
    slug: "mui", name: "Mùi", years: "1967, 1979, 1991, 2003", yearsShort: "67 · 79 · 91 · 03",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Trực Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-mui.webp",
    headline: "Lưu tâm đặc biệt tuổi Mùi 2027: Năm bản mệnh Trực Thái Tuế — chu kỳ 12 năm cần giữ tâm vững nhất",
    sapo: "2027 là năm Đinh Mùi — đúng năm bản mệnh (Trực Thái Tuế) của người tuổi Mùi. Chu kỳ 12 năm lặp lại một lần này thường mang tới nhiều thử thách bất ngờ về công việc, tiền bạc lẫn tinh thần.",
    warnings: [
      { title: "Công việc & làm ăn dễ chững nhịp bất ngờ", desc: "Kế hoạch đang chạy có thể gặp cản trở ngoài dự tính, đòi hỏi sự kiên định gấp đôi bình thường." },
      { title: "Tâm trạng nhạy cảm, dễ nảy sinh hiểu lầm", desc: "Áp lực kéo dài dễ khiến chuyện nhỏ hóa lớn, gây nặng nề trong giao tiếp với người thân và đồng nghiệp." },
      { title: "Rủi ro cao khi mạo hiểm tài chính lớn", desc: "Năm bản mệnh tối kỵ đầu tư liều lĩnh; cần ưu tiên phương án chắc chắn và giữ sức khỏe ổn định." }
    ],
    solution: "Đại Nhật Như Lai độ trì tối cao cho tuổi Mùi — thỉnh sớm trước Tết Nguyên Đán giúp xua tan u ám, vững tâm vượt năm bản mệnh 2027 bình an."
  },
  "than": {
    slug: "than", name: "Thân", years: "1968, 1980, 1992, 2004", yearsShort: "68 · 80 · 92 · 04",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Chọn đúng quý nhân", tagMild: true,
    img: "assets/images/tuoi-mui.webp",
    headline: "Tuổi Thân năm 2027: Cẩn trọng lời mời hợp tác, tránh phân tán vốn và hao phí xã giao",
    sapo: "Năm Đinh Mùi 2027 mang tới nhiều lời mời làm ăn cho người tuổi Thân, nhưng nếu không sàng lọc kỹ sẽ rất dễ dàn trải vốn liếng, tốn chi phí xã giao mà đầu việc chính lại hụt nhịp.",
    warnings: [
      { title: "Hợp tác mập mờ dễ nảy sinh tranh chấp", desc: "Không chốt rạch ròi quyền lợi ngay từ đầu rất dễ mất cả tình cảm lẫn tiền bạc về cuối năm." },
      { title: "Tiền bạc hao hụt vì chi tiêu dàn trải", desc: "Vung tay vào nhiều mối xã giao hoặc kèo nhỏ lẻ khiến quỹ dự phòng mỏng đi lúc cần." },
      { title: "Mất tập trung khỏi nguồn thu chính", desc: "Phân sức quá nhiều hướng dễ khiến bạn bỏ lỡ cơ hội sinh lời chắc chắn nhất ngay trước mắt." }
    ],
    solution: "Đại Nhật Như Lai độ trì tuổi Thân — mang năng lượng quang minh giúp sáng suốt chọn đúng quý nhân đồng hành và giữ trọn tài lộc năm 2027."
  },
  "dau": {
    slug: "dau", name: "Dậu", years: "1969, 1981, 1993, 2005", yearsShort: "69 · 81 · 93 · 05",
    buddha: "Bất Động Minh Vương",
    tag2027: "Vững bản lĩnh tài lộc", tagMild: true,
    img: "assets/images/tuoi-dau.webp",
    headline: "Tuổi Dậu năm 2027: Cạnh tranh gay gắt — giữ lập trường để không mất vốn vì chạy theo đám đông",
    sapo: "Bước sang năm Đinh Mùi 2027, áp lực cạnh tranh trong công việc của người tuổi Dậu tăng cao rõ rệt. Một phút dao động chạy theo trào lưu hoặc mất bình tĩnh khi thương lượng dễ làm hao hụt thành quả.",
    warnings: [
      { title: "Dễ mất vốn vì chạy theo trào lưu ngắn hạn", desc: "Sốt ruột thấy người khác kiếm nhanh mà vội xuống tiền theo số đông là bẫy hao tài lớn nhất năm nay." },
      { title: "Căng thẳng làm mất điểm khi thương lượng", desc: "Sự cầu toàn cộng với áp lực doanh số dễ khiến lời nói cứng nhắc, làm vuột khách hàng tốt." },
      { title: "Tự tạo áp lực quá lớn lên bản thân", desc: "Ôm nặng nỗi lo được mất khiến tinh thần mệt mỏi, giảm độ linh hoạt khi xử lý tình huống khó." }
    ],
    solution: "Bất Động Minh Vương hộ trì tuổi Dậu — biểu tượng ý chí kiên định như núi đá, tiếp thêm bản lĩnh điềm tĩnh để bảo vệ vững chắc thành quả năm 2027."
  },
  "tuat": {
    slug: "tuat", name: "Tuất", years: "1970, 1982, 1994, 2006", yearsShort: "70 · 82 · 94 · 06",
    buddha: "Phật A Di Đà",
    tag2027: "Hình Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Lưu tâm đặc biệt tuổi Tuất 2027: Hình Thái Tuế — cẩn trọng giấy tờ, tránh chịu thiệt vì cả nể",
    sapo: "Năm Đinh Mùi 2027 đưa người tuổi Tuất vào cục diện Tương Hình với Thái Tuế — rất dễ phát sinh trục trặc thủ tục, hiểu lầm lời nói hoặc rơi vào thế chịu thiệt tài chính vì quá tin người.",
    warnings: [
      { title: "Trục trặc giấy tờ, hợp đồng & lời nói", desc: "Hồ sơ, sổ sách nếu làm qua loa dễ phát sinh rắc rối kéo dài; lời nói thẳng dễ bị hiểu sai ý." },
      { title: "Chịu thiệt tiền bạc vì sống quá cả nể", desc: "Giúp đỡ thiếu nguyên tắc rõ ràng trong năm Hình Thái Tuế rất dễ mất tiền mà vẫn mang phiền muộn." },
      { title: "Áp lực bên ngoài ảnh hưởng hòa khí gia đạo", desc: "Giữ bực dọc trong lòng dễ làm không khí gia đình căng thẳng nếu thiếu sự giải tỏa kịp thời." }
    ],
    solution: "Phật A Di Đà độ trì người tuổi Tuất — thỉnh sớm trước giao thừa để giữ tâm thanh tịnh, tỉnh táo trước mọi giấy tờ và đón nhận bình an suốt năm 2027."
  },
  "hoi": {
    slug: "hoi", name: "Hợi", years: "1971, 1983, 1995, 2007", yearsShort: "71 · 83 · 95 · 07",
    buddha: "Phật A Di Đà",
    tag2027: "Đón lộc giữ an", tagMild: true,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Tuổi Hợi năm 2027: Điểm sáng tài lộc mở ra nhưng dễ hao hụt nặng nếu cả tin & ngại từ chối",
    sapo: "Năm Đinh Mùi 2027 đem lại nhiều tín hiệu tài lộc tốt cho người tuổi Hợi, nhưng đức tính hiền hòa và cả nể lại chính là lỗ hổng dễ khiến tiền tích lũy bị thất thoát nếu không giữ nguyên tắc sớm.",
    warnings: [
      { title: "Hao tài vì cho vay mượn, nhờ vả", desc: "Ngại từ chối người quen dễ làm xáo trộn kế hoạch tiết kiệm của cả gia đình trong năm 2027." },
      { title: "Chịu thiệt quyền lợi nơi làm việc", desc: "Nhún nhường quá mức khiến công sức bỏ ra nhiều nhưng thành quả nhận về không tương xứng." },
      { title: "Lo nghĩ về đêm làm hao sức khỏe", desc: "Thói quen ôm chuyện chưa tới vào giấc ngủ dễ khiến tinh thần uể oải, bỏ lỡ vận may ban ngày." }
    ],
    solution: "Phật A Di Đà hộ mệnh tuổi Hợi — nuôi dưỡng sự sáng suốt đi cùng tâm an nhiên tự tại, giúp giữ chặt phúc lộc vẹn tròn cho bản thân và gia đình năm 2027."
  }
};

// Cảm nhận khách hàng phía dưới
const PBM_FEEDBACKS = [
  {
    name: "Anh Tuấn (Tuổi Sửu - 1985)",
    meta: "Hà Nội • Đã nhận hàng",
    text: "Cầm ngoài đời đầm tay hơn tưởng tượng. Nắp bản lề đóng mở chắc chắn, bên trong tượng Phật nét. Thấy tặng thêm mặt đá với vòng Tỳ Hưu nên chốt luôn cho vợ 1 bộ nữa."
  },
  {
    name: "Chị Hằng (Tuổi Mùi - 1991)",
    meta: "TP.HCM • Thỉnh cho năm tuổi 2027",
    text: "Năm tới tuổi Mùi trực Thái Tuế nên mua sớm từ trước Tết cho yên tâm. Hộp đựng cứng đẹp, đeo đi làm hằng ngày gọn gàng không bị cồng kềnh."
  },
  {
    name: "Anh Bảo (Tuổi Tuất - 1982)",
    meta: "Đà Nẵng • Đặt 2 bộ",
    text: "Giao nhanh, đúng miễn phí ship. Mình mở ra xem đúng tượng Phật A Di Đà tuổi Tuất với đủ 6 món rồi mới gửi tiền cho shipper."
  },
  {
    name: "Chị Lan (Tuổi Tý - 1984)",
    meta: "Hải Phòng • Khách hữu duyên",
    text: "Mặt sau chạm hoa sen nổi đẹp lắm, đeo áo sơ mi hay áo dài đều hợp. Hỏi gì bên shop cũng nhắn Zalo hướng dẫn kỹ."
  }
];

function pbmFallbackImg(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <rect width="600" height="600" fill="#14110f"/>
    <rect x="24" y="24" width="552" height="552" fill="none" stroke="#8c6a2b" stroke-width="1" stroke-opacity="0.4"/>
    <text x="300" y="285" text-anchor="middle" fill="#c8a45d" font-family="Georgia,serif" font-size="22" font-weight="bold">PBM — PHẬT BẢN MỆNH</text>
    <text x="300" y="325" text-anchor="middle" fill="#8a7e74" font-family="sans-serif" font-size="16">${label || "Thả ảnh 1:1 vào assets/images/"}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getUtmQueryString() {
  const params = new URLSearchParams(window.location.search);
  const keep = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
  const out = new URLSearchParams();
  keep.forEach((k) => { if (params.get(k)) out.set(k, params.get(k)); });
  return out.toString();
}
