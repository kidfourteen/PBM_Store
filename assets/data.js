// =========================================================================
// CẤU HÌNH CHUNG PBM - PHẬT BẢN MỆNH (V2.7)
// =========================================================================
const PBM_CONFIG = {
  BRAND_NAME: "PBM — Phật Bản Mệnh",
  BRAND_SHORT: "PBM",
  PRICE: 389000,
  PRICE_TEXT: "389.000đ",
  OLD_PRICE_TEXT: "913.000đ",
  HOTLINE: "0787.959.222",
  HOTLINE_RAW: "0787959222",
  ZALO_URL: "https://zalo.me/0787959222",
  WORK_HOURS: "08:00 – 21:30 hằng ngày",

  // 1. Dán Facebook Pixel ID thật của bạn vào đây trước khi chạy Ads:
  PIXEL_ID: "YOUR_FACEBOOK_PIXEL_ID",

  // 2. Link Google Apps Script của bạn (đã điền sẵn):
  WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbyaz385SmCgF65dR9W18hGvklpvBXD8tvsvLsupWQKHlpmBl-qPGVh3p1Wsk8NYvAZX/exec"
};

// Bảng quy đổi giá trị: Mua 1 Tặng 5 — Nhận đủ 6 món chỉ 389.000đ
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
    sub: "Đá nguyên khối tự nhiên A2, chế tác thủ công sắc nét",
    price: "199.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 01 Vòng tay Tỳ Hưu màu đen",
    sub: "Chế tác từ đá núi lửa Obsidian hộ thân, hút tài lộc",
    price: "105.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 01 Dây đeo hợp kim + Hộp đựng trang sức cứng cáp",
    sub: "Hộp sang trọng, chắc chắn — dùng đeo ngay hoặc làm quà biếu",
    price: "89.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 01 Voucher Freeship toàn quốc",
    sub: "Chỉ áp dụng cho đơn đặt trước Tết Nguyên Đán",
    price: "30.000đ",
    free: true,
    badge: "Miễn phí"
  },
  {
    title: "Tặng 01 Món quà phong thủy ngẫu nhiên tại cửa hàng",
    sub: "Quà tặng ngẫu nhiên theo giá trị đơn (thỉnh từ 2 bộ trở lên được TẶNG NGẪU NHIÊN thêm 01 pháp khí cao cấp bên dưới)",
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
  { label: "Đi kèm", val: "Dây đeo hợp kim + Hộp cứng" }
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

// 4 Câu hỏi thường gặp (gỡ rào cản trước Form)
const PBM_FAQS = [
  {
    q: "Đeo Mặt Phật Bản Mệnh có kiêng kỵ gì không? Đi tắm, đi ngủ có cần tháo?",
    a: "Bạn nên tháo khi đi tắm, đi bơi hoặc xịt nước hoa trực tiếp lên mặt đồng để giữ độ bền sáng đẹp lâu nhất. Khi đi ngủ có thể đặt nơi sạch sẽ đầu giường hoặc đeo bình thường nếu thấy thoải mái."
  },
  {
    q: "Đồng nguyên khối đeo lâu có bị đen hay kích ứng da không?",
    a: "Gàu đồng nguyên khối đúc đặc được xử lý bề mặt ánh cổ sang trọng, càng đeo lâu càng lên nước trầm đẹp, không bong tróc lớp sơn như hàng rỗng nhẹ giá rẻ. Khi cần sáng lại chỉ cần lau nhẹ bằng khăn mềm khô."
  },
  {
    q: "Tôi có được mở hộp kiểm tra đúng vị Phật theo tuổi trước khi trả tiền không?",
    a: "Hoàn toàn được. Bạn không cần đặt cọc trước; khi bưu tá giao tới, bạn mở nắp bản lề kiểm tra đúng tôn tượng vị Phật theo tuổi, độ đầm tay của gàu đồng và đủ 6 món quà tặng rồi mới thanh toán 389.000đ."
  },
  {
    q: "Mặt đá A2 và vòng tay Tỳ Hưu Obsidian tặng kèm có phải đá tự nhiên không?",
    a: "Cả mặt đá cùng vị Phật (đá nguyên khối tự nhiên A2) và vòng Tỳ Hưu đen (đá núi lửa Obsidian) đều là đá tự nhiên mát tay, không phải nhựa đúc. PBM bảo hành 1 đổi 1 nếu có lỗi chế tác hoặc bong đá."
  }
];

// 2 Đánh giá xác thực nổi bật đặt ngay trên Form (giọng tự nhiên, đời thường)
const PBM_TOP_FEEDBACKS = [
  {
    name: "Anh Nam (Tuổi Thìn 1988 • Bắc Ninh)",
    badge: "Đã kiểm tra hàng",
    text: "Vừa nhận hàng lúc sáng, mở ra kiểm tra trước mặt chú giao hàng mới trả tiền. Mặt gàu cầm nặng và chắc tay, mở bản lề thấy tượng Phổ Hiền nét lắm. Vòng đen với mặt đá tặng kèm sờ mát tay."
  },
  {
    name: "Chị Mai (Tuổi Sửu 1985 • Bình Dương)",
    badge: "Thỉnh trước Tết",
    text: "Năm tới tuổi Sửu xung Thái Tuế nên mình đặt sớm 2 bộ cho hai vợ chồng luôn. Bạn tư vấn gọi hỏi kỹ tuổi từng người, nhận đủ 6 món, hộp đựng cứng cáp nhìn lịch sự."
  }
];

// =========================================================================
// CẬN CẢNH CHẾ TÁC (01 & 02 - NỀN ĐEN STUDIO)
// =========================================================================
const PBM_DETAIL_SECTIONS = [
  {
    title: "01. Mặt Trước Mở Nắp Bản Lề & Tôn Tượng Chạm Nổi",
    desc: "Khung gàu đúc đồng nguyên khối có bản lề đóng mở chắc chắn. Bên trong tôn tượng Phật mạ vàng sắc nét, viền đính đá xanh lục bảo, cầm đầm tay và vừa vặn khi đeo hằng ngày.",
    images: [
      "assets/images/open1.webp",
      "assets/images/open2.webp"
    ]
  },
  {
    title: "02. Mặt Sau Chạm Hoa Sen & Viền Mây Cuộn",
    desc: "Mặt lưng xử lý sắc trầm cổ điển, chạm nổi hoa sen mạ vàng tinh xảo, cạnh bên chạm lọng hoa văn mây cuộn tỉ mỉ.",
    images: [
      "assets/images/matsau1.webp",
      "assets/images/matsau2.webp"
    ]
  }
];

// =========================================================================
// CHẶNG 4B: 3 GIÁ TRỊ CỐT LÕI (RÚT GỌN DỄ ĐỌC TRÊN NỀN SÁNG, AN TOÀN FB ADS)
// =========================================================================
const PBM_BENEFIT_SECTIONS = [
  {
    tag: "Giá trị 01 • Bình an & Điểm tựa tinh thần",
    title: "Vững Tâm Đi Qua Năm Hạn, Giữ An Định Trước Sóng Gió",
    img: "assets/images/nen2.webp",
    alt: "Đeo Mặt Phật Bản Mệnh sát lồng ngực",
    paragraphs: [
      "Theo truyền thống phương Đông, mỗi con giáp đều ứng với một vị Phật độ mệnh riêng. Những năm gặp cục diện Thái Tuế hoặc nhiều biến động, điều dễ khiến gia chủ hụt bước nhất chính là <strong>tâm trạng lo âu, nóng vội và dễ vướng hiểu lầm</strong>.",
      "Đeo đúng vị Phật Bản Mệnh bên mình là cách tạo dựng <strong>điểm tựa tinh thần vững vàng mỗi ngày</strong> — nhắc bản thân chậm lại một nhịp trước áp lực công việc hay chuyện thị phi, giữ đầu óc tỉnh táo để đưa ra lựa chọn sáng suốt."
    ],
    points: [
      "<strong>Giữ tâm tĩnh tại:</strong> Tạo cảm giác nhẹ nhàng, an định tinh thần trong những giai đoạn nhiều áp lực.",
      "<strong>Hạn chế va chạm không đáng:</strong> Nhắc nhở sự điềm đạm khi giao tiếp, giảm nguy cơ hiểu lầm nơi làm việc.",
      "<strong>An tâm khi đi xa:</strong> Người hay công tác, lái xe đường dài hoặc về khuya luôn có điểm tựa bình an bên ngực."
    ]
  },
  {
    tag: "Giá trị 02 • Tài lộc & Công việc hanh thông",
    title: "Nuôi Dưỡng Trí Tuệ Sáng Suốt, Giữ Chặt Thành Quả & Tiền Tài",
    img: "assets/images/nen4.webp",
    alt: "Mặt Phật Bản Mệnh chạm mạ vàng trang trọng",
    paragraphs: [
      "Trong quan niệm phong thủy, <strong>tài lộc bền vững bắt nguồn từ cái đầu tỉnh táo</strong> để nhìn đúng thời cơ và sự kiên định để giữ thành quả. Rất nhiều người làm ra tiền đều nhưng vẫn hao hụt vì một phút cả tin hoặc quyết định cảm tính.",
      "Mỗi vị Phật mang một hạnh nguyện riêng — như Hư Không Tạng tượng trưng cho kho tàng phúc đức, Phổ Hiền đại diện cho sự bền bỉ, Văn Thù khơi mở trí tuệ... Mang theo bên mình giúp gia chủ giữ phong thái điềm tĩnh, <strong>thuận lợi trong đàm phán và tích lũy lâu dài</strong>."
    ],
    points: [
      "<strong>Sáng suốt chuyện tiền bạc:</strong> Giảm thói quen chi tiêu cảm tính hoặc ký kết vội vàng thiếu kiểm chứng.",
      "<strong>Vững phong thái trước đối tác:</strong> Giữ sự chín chắn, uy tín giúp công việc và hợp tác thêm hanh thông.",
      "<strong>Hướng tới phúc lộc dài lâu:</strong> Đeo bản thân hoặc biếu người thân dịp trước Tết đều mang ý nghĩa cầu chúc trọn vẹn."
    ]
  },
  {
    tag: "Giá trị 03 • Chất liệu đúc đồng truyền thống",
    title: "Vì Sao Nên Chọn Gàu Đồng Nguyên Khối Thay Vì Hàng Hợp Kim Nhẹ?",
    img: "assets/images/nen5.webp",
    alt: "Chi tiết gàu đồng nguyên khối đúc đặc",
    paragraphs: [
      "Trong văn hóa tâm linh Việt Nam, chuông chùa, đỉnh thờ đến pháp khí trang nghiêm đều ưu tiên <strong>đúc bằng đồng nguyên khối</strong>. Theo ngũ hành, đồng thuộc hành Kim — chắc chắn, bền bỉ và mang cảm giác trang trọng khi đeo sát cơ thể.",
      "Khung gàu PBM được <strong>đúc đặc nguyên khối, xử lý lớp bề mặt ánh cổ chống xỉn</strong> kết hợp lòng tượng mạ vàng sắc nét. Cầm lên thấy rõ độ đầm tay, bản lề đóng mở khít sát — khác hẳn các mẫu rỗng ruột, sơn bóng rẻ tiền dùng vài tuần đã bong tróc."
    ],
    points: [
      "<strong>Đầm chắc ngay lần cầm đầu:</strong> Trọng lượng thật tay, bản lề bảo vệ kín đáo tôn tượng Phật chạm nổi bên trong.",
      "<strong>Độ bền vượt thời gian:</strong> Không dễ nứt vỡ như mặt đá mỏng, càng đeo lâu càng lên sắc trầm cổ sang trọng.",
      "<strong>Dễ phối đồ &amp; vệ sinh:</strong> Đeo hợp với cả áo sơ mi, áo phông lẫn áo dài; lau nhẹ khăn khô là sạch sáng."
    ]
  }
];

// Ảnh thật khách hàng / đóng gói hiển thị ngay trên Form (kèm chú thích ngắn)
const PBM_FEEDBACK_PHOTOS = [
  { src: "assets/images/fb-1.webp", cap: "Đóng gói đủ 6 món" },
  { src: "assets/images/fb-2.webp", cap: "Cầm tay thực tế" },
  { src: "assets/images/fb-3.webp", cap: "Kiểm tra mới trả tiền" }
];

// Dữ liệu 12 con giáp năm Đinh Mùi 2027
// - 4 tuổi Thái Tuế (tagMild: false): Highlight Đỏ Son cảnh báo
// - 8 tuổi còn lại (tagMild: true): Highlight Vàng Kim Tài Lộc kích thích tò mò & ham muốn
const ZODIAC_DATA = {
  "ty": {
    slug: "ty", name: "Tý", years: "1972, 1984, 1996, 2008",
    buddha: "Thiên Thủ Thiên Nhãn Bồ Tát",
    tag2027: "Hại Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-ty.webp",
    headline: "Lưu tâm tuổi Tý năm Đinh Mùi 2027: Cục diện Hại Thái Tuế, đề phòng “làm nhiều hưởng ít, vướng hiểu lầm”",
    sapo: "Bước vào năm Đinh Mùi 2027, theo tử vi cổ truyền người tuổi Tý gặp cục diện Tương Hại với Thái Tuế — một trong bốn dạng Thái Tuế thường được khuyên nên chuẩn bị tâm thế kỹ lưỡng về quan hệ và tài chính.",
    bodyParas: [
      "Người tuổi Tý vốn nhanh nhẹn, chăm chỉ và hay tính toán kỹ lưỡng. Thế nhưng trong những năm phạm Hại Thái Tuế, các kế hoạch tưởng chừng rất chắc chắn đôi khi lại nảy sinh trục trặc bất ngờ ngay ở bước cuối.",
      "Điều đáng lưu tâm hơn cả là những rắc rối âm ỉ kéo dài: lời nói dễ bị hiểu sai ý, áp lực từ người xung quanh hoặc những khoản chi nhỏ lẻ lặp lại liên tục khiến khoản tích lũy cả năm vơi đi lúc nào không hay."
    ],
    warnings: [
      { title: "Dễ gặp trục trặc ở bước chốt cuối", desc: "Công việc và kế hoạch hợp tác đang thuận bỗng chững lại, dễ phát sinh hiểu lầm với đồng nghiệp hoặc đối tác gần gũi." },
      { title: "Nguy cơ hao hụt tài chính âm thầm", desc: "Dễ phát sinh khoản chi ngoài dự tính, cho vay khó thu hồi hoặc vội tin vào các lời mời gọi thiếu chắc chắn." },
      { title: "Tâm trạng dễ căng thẳng, khó ngủ", desc: "Áp lực từ công việc lẫn chuyện gia đình dễ khiến người tuổi Tý lo nghĩ nhiều, khó giữ được sự nhẹ nhàng thường ngày." }
    ],
    pullQuote: "“Trong năm Hại Thái Tuế, điều khiến nhiều người tiếc nhất không phải vì thiếu nỗ lực — mà vì chủ quan không chuẩn bị điểm tựa tinh thần sớm trước khi năm mới bắt đầu.”",
    solution: "Thiên Thủ Thiên Nhãn Bồ Tát là vị Phật bản mệnh độ trì riêng cho người tuổi Tý — biểu tượng của lòng từ bi và sự soi sáng, giúp gia chủ giữ tâm tĩnh tại, nhận diện đúng người đúng việc suốt năm 2027."
  },
  "suu": {
    slug: "suu", name: "Sửu", years: "1973, 1985, 1997, 2009",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Xung Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-suu.webp",
    headline: "Lưu tâm đặc biệt tuổi Sửu 2027: Chính Xung Thái Tuế — năm nhiều biến động về công việc và dòng tiền",
    sapo: "Năm Đinh Mùi 2027 tạo thế Sửu – Mùi tương xung. Theo quan niệm tử vi truyền thống, năm Xung Thái Tuế thường mang lại nhiều thay đổi bất ngờ, đòi hỏi gia chủ giữ vững tay chèo ngay từ đầu năm.",
    bodyParas: [
      "Người tuổi Sửu cả đời chịu thương chịu khó, đi lên bằng thực lực. Tuy nhiên ở năm Xung Thái Tuế, hoàn cảnh bên ngoài rất dễ thay đổi đột ngột: điều chuyển công việc, xoay hướng làm ăn hoặc phát sinh khoản chi lớn trong gia đình.",
      "Nếu thiếu sự điềm tĩnh và điểm tựa tinh thần vững vàng, một quyết định nóng vội trong lúc căng thẳng hoàn toàn có thể ảnh hưởng kéo dài sang cả những năm tiếp theo."
    ],
    warnings: [
      { title: "Thay đổi bất ngờ trong công việc và thu nhập", desc: "Dễ gặp sự xáo trộn về vị trí làm việc, hướng kinh doanh hoặc phải xoay xở các khoản chi phát sinh ngoài dự tính." },
      { title: "Giao tiếp và đi lại cần giữ cái đầu lạnh", desc: "Tranh luận nhỏ dễ trở nên gay gắt nếu thiếu kiềm chế; việc di chuyển đường dài cũng cần giữ sự tập trung cao." },
      { title: "Mệt mỏi kéo dài vì tự ôm đồm lo toan", desc: "Thói quen gánh vác một mình dễ khiến giấc ngủ chập chờn và tinh thần xuống sức khi nhiều việc dồn cùng lúc." }
    ],
    pullQuote: "“Xung Thái Tuế không phải để hoang mang — mà là lời nhắc quan trọng nhất để người tuổi Sửu chuẩn bị sẵn sự vững vàng cho mình ngay từ trước Tết.”",
    solution: "Hư Không Tạng Bồ Tát là vị Phật bản mệnh hộ trì người tuổi Sửu — tượng trưng cho trí tuệ rộng lớn và kho tàng phúc đức, giúp gia chủ giữ tâm ổn định và vững bước qua năm biến động."
  },
  "dan": {
    slug: "dan", name: "Dần", years: "1974, 1986, 1998, 2010",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Mở vận giữ tài", tagMild: true,
    img: "assets/images/tuoi-suu.webp",
    headline: "Vận trình tuổi Dần năm 2027: Thời cơ mở rộng nhưng cần giữ chặt túi tiền, tránh “vào nhanh ra vội”",
    sapo: "Bước sang năm Đinh Mùi 2027, người tuổi Dần có nhiều tín hiệu khởi sắc trong công việc, nhưng theo tử vi lại dễ hao lộc nếu chủ quan hoặc chi tiêu, đầu tư quá vội vàng.",
    bodyParas: [
      "Người tuổi Dần có khí phách quyết đoán, dám nghĩ dám làm. Trong năm 2027, cơ hội tăng thu nhập mở ra khá rõ, nhưng ranh giới giữa giữ được của và hụt tay lại nằm ở sự tỉnh táo khi ra quyết định.",
      "Không ít người tuổi Dần gặp cảnh tiền vào rất đều nhưng chỉ vì vài lần đầu tư dàn trải hoặc thẳng tính làm phật lòng người nâng đỡ mà thành quả tích cóp nhiều tháng bị vơi đi đáng tiếc."
    ],
    warnings: [
      { title: "Hao hụt tài chính vì quyết định vội vàng", desc: "Dễ bị cuốn theo lời mời gọi sinh lời nhanh mà thiếu khâu kiểm chứng kỹ, dẫn tới kẹt dòng tiền." },
      { title: "Thẳng tính vô tình đánh mất thiện cảm", desc: "Lời nói bộc trực nơi công sở hoặc khi đàm phán dễ khiến đối tác hiểu nhầm, lỡ cơ hội hợp tác tốt." },
      { title: "Mất cân bằng giữa công việc và nghỉ ngơi", desc: "Nhịp làm việc dồn dập dễ khiến cơ thể mệt mỏi, giảm sự sắc bén khi đứng trước việc lớn." }
    ],
    pullQuote: "“Kiếm được tiền là bản lĩnh, nhưng giữ trọn phúc lộc qua một năm nhiều cơ hội lại cần một cái đầu lạnh và tâm thế thật tĩnh.”",
    solution: "Hư Không Tạng Bồ Tát độ trì tuổi Dần — điểm tựa giúp tiết chế nóng vội, khai mở trí tuệ sáng suốt để giữ chặt thành quả và đón đúng quý nhân đồng hành."
  },
  "mao": {
    slug: "mao", name: "Mão", years: "1975, 1987, 1999, 2011",
    buddha: "Văn Thù Bồ Tát",
    tag2027: "Đón quý nhân", tagMild: true,
    img: "assets/images/tuoi-mao.webp",
    headline: "Vận trình tuổi Mão năm 2027: Nhiều cơ duyên mới nhưng cần giữ tâm sáng, tránh vướng lời ra tiếng vào",
    sapo: "Năm Đinh Mùi 2027 mang tới nhiều mối quan hệ mới cho người tuổi Mão, song đi kèm với đó là bài toán giữ uy tín cá nhân và quyết đoán đúng lúc trước bước ngoặt công việc.",
    bodyParas: [
      "Người tuổi Mão sống trọng tình cảm và mềm mỏng nên đôi khi vì cả nể mà đứng giữa những câu chuyện rắc rối không thuộc về mình. Nếu thiếu ranh giới rõ ràng, lời bàn tán xung quanh rất dễ ảnh hưởng đến uy tín gây dựng bấy lâu.",
      "Bên cạnh đó, việc phân tâm vì những chuyện bên lề có thể khiến bạn do dự đúng thời điểm cần chốt cơ hội tốt cho sự nghiệp và tài chính."
    ],
    warnings: [
      { title: "Dễ bị cuốn vào chuyện thị phi không đáng", desc: "Cần chọn lọc người chia sẻ để giữ uy tín cá nhân và bảo vệ các mối hợp tác quan trọng." },
      { title: "Do dự đúng lúc thời cơ mở ra", desc: "Tâm trạng thiếu dứt khoát dễ khiến bạn chậm một nhịp trước các quyết định nâng tầm thu nhập." },
      { title: "Giữ hòa khí trong gia đạo", desc: "Tránh mang những áp lực và bực dọc bên ngoài về làm nặng không khí trong gia đình." }
    ],
    pullQuote: "“Giữa nhiều mối quan hệ đan xen, một tâm trí sáng suốt và vững vàng chính là tấm khiên tốt nhất giúp tuổi Mão đón đúng quý nhân.”",
    solution: "Văn Thù Bồ Tát là vị Phật bản mệnh của người tuổi Mão — biểu tượng của trí tuệ tối thượng, giúp gia chủ nhìn thấu bản chất sự việc, tránh xa thị phi và nắm bắt đúng thời cơ."
  },
  "thin": {
    slug: "thin", name: "Thìn", years: "1976, 1988, 2000, 2012",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Giữ lộc vững vị thế", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Lưu tâm tuổi Thìn năm Đinh Mùi 2027: Giữ vững vị thế, cẩn trọng dòng tiền và các kế hoạch hợp tác",
    sapo: "Bước sang năm Đinh Mùi 2027, người tuổi Thìn mang nhiều dự định lớn nhưng theo tử vi lại cần đặc biệt thận trọng trong quản lý dòng tiền, rà soát giấy tờ và giữ tâm thế điềm tĩnh.",
    bodyParas: [
      "Người tuổi Thìn thường gánh trên vai nhiều kỳ vọng — từ bản thân, gia đình cho tới công việc. Cũng vì quen ở thế chủ động nên đôi khi dễ chủ quan khi duyệt các khoản chi lớn hoặc tin tưởng quá nhanh vào lời hứa miệng.",
      "Trong năm 2027, chỉ cần chậm lại một bước để kiểm kỹ điều khoản và giữ tinh thần ổn định, bạn sẽ tránh được những khoản hao hụt ngoài ý muốn và từng bước củng cố nền tảng tài lộc vững chắc."
    ],
    warnings: [
      { title: "Cẩn trọng giấy tờ, hợp đồng và khoản chi lớn", desc: "Cần rà soát kỹ các điều khoản hợp tác để tránh bị động dòng tiền hoặc phát sinh chi phí ngoài dự kiến." },
      { title: "Tỉnh táo trước lời mời gọi lợi nhuận nhanh", desc: "Không nên vội xuống tiền theo cảm xúc khi chưa nắm chắc độ an toàn và khả năng thu hồi." },
      { title: "Giải tỏa áp lực kỳ vọng kéo dài", desc: "Cân bằng giữa công việc và nghỉ ngơi để giữ tinh thần nhẹ nhàng, tránh nóng nảy với người thân cận." }
    ],
    pullQuote: "“Người có hoài bão lớn không ngại đường xa — chỉ cần một tâm thế đủ tĩnh và điểm tựa vững vàng để đi chậm mà chắc.”",
    solution: "Phổ Hiền Bồ Tát là vị Phật bản mệnh độ trì tuổi Thìn — biểu tượng của đức hạnh, sự bền bỉ và bình an, giúp gia chủ vững vàng trước áp lực và tích tụ phúc lộc lâu dài."
  },
  "ty_ran": {
    slug: "ty_ran", name: "Tỵ", years: "1977, 1989, 2001, 2013",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Vững tâm dưỡng lực", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Vận trình tuổi Tỵ năm 2027: An tâm dưỡng lực, tránh ôm đồm quá sức và cả nể chuyện tiền bạc",
    sapo: "Vốn sâu sắc và cẩn trọng, nhưng bước vào năm Đinh Mùi 2027, người tuổi Tỵ dễ rơi vào nhịp bận rộn nhiều đầu mối cùng lúc — cần biết giữ sức và đặt ranh giới rõ ràng trong tài chính.",
    bodyParas: [
      "Điểm cần lưu tâm nhất với tuổi Tỵ trong năm 2027 là khối lượng công việc tăng lên nhanh, dễ khiến tâm trí luôn trong trạng thái suy nghĩ nhiều và ảnh hưởng chất lượng giấc ngủ.",
      "Bên cạnh đó, sự cả nể khi người quen nhờ đứng ra bảo lãnh hoặc hỗ trợ tài chính cũng cần được cân nhắc kỹ để bảo vệ sự an toàn cho chính gia đình mình."
    ],
    warnings: [
      { title: "Tránh suy tư quá độ làm hao tổn tinh thần", desc: "Nên sắp xếp nhịp nghỉ ngơi điều độ, giữ giấc ngủ sâu để tinh thần luôn minh mẫn." },
      { title: "Thận trọng khi đứng ra bảo lãnh tài chính", desc: "Cần rõ ràng nguyên tắc tiền bạc để giữ trọn cả tài sản lẫn tình cảm với người xung quanh." },
      { title: "Tập trung đầu việc trọng tâm", desc: "Tránh dàn trải quá nhiều việc cùng lúc khiến kết quả chậm như kỳ vọng." }
    ],
    pullQuote: "“Khi sức khỏe và sự bình ổn trong tâm trí được giữ vững, mọi kế hoạch tài lộc trong năm 2027 mới có nền tảng để đi đường dài.”",
    solution: "Thỉnh Phổ Hiền Bồ Tát hộ mệnh giúp người tuổi Tỵ giữ tâm an nhiên, buông bớt lo toan thừa thãi và duy trì phong độ vững vàng suốt năm mới."
  },
  "ngo": {
    slug: "ngo", name: "Ngọ", years: "1978, 1990, 2002, 2014",
    buddha: "Đại Thế Chí Bồ Tát",
    tag2027: "Đón vận bứt phá", tagMild: true,
    img: "assets/images/tuoi-ngo.webp",
    headline: "Vận trình tuổi Ngọ năm 2027: Cơ hội bứt phá mở ra, giữ cái đầu lạnh để không lỡ nhịp vì nóng vội",
    sapo: "Năm Đinh Mùi 2027 mở ra nhiều hướng phát triển mới cho người tuổi Ngọ, nhưng đi cùng tốc độ nhanh là bài toán tiết chế sự sốt ruột ở những khâu quyết định quan trọng.",
    bodyParas: [
      "Người tuổi Ngọ năng động, thích làm nhanh và ghét chờ đợi. Tuy nhiên trong năm nhịp sống tăng tốc, những quyết định chốt quá vội đôi khi lại tạo ra sai sót nhỏ nhưng tốn nhiều công sức sửa chữa.",
      "Ngoài ra, năm nay tuổi Ngọ có xu hướng di chuyển, công tác nhiều hơn nên việc giữ tinh thần tỉnh táo, bình tĩnh trên mọi chặng đường là điều rất cần thiết."
    ],
    warnings: [
      { title: "Tiết chế quyết định nhanh theo cảm xúc", desc: "Chậm lại kiểm tra thêm một nhịp trước khi ký kết hoặc xuống tiền sẽ giúp bảo toàn lợi thế." },
      { title: "Giữ hòa khí với cộng sự và khách hàng", desc: "Sự khiêm nhường và điềm đạm giúp bạn ghi điểm uy tín và mở rộng mạng lưới hỗ trợ." },
      { title: "Tập trung cao độ khi đi lại, công tác xa", desc: "Tránh tâm lý vội vàng làm phân tâm trên những hành trình dài ngày." }
    ],
    pullQuote: "“Trong năm 2027, ai giữ được sự điềm tĩnh hơn ở khúc cua quyết định, người đó sẽ nắm trọn thành quả.”",
    solution: "Đại Thế Chí Bồ Tát độ trì tuổi Ngọ — dùng ánh sáng trí tuệ soi chiếu, giúp gia chủ tiết chế nóng nảy, giữ tâm sáng suốt và biến cơ hội thành tài lộc bền vững."
  },
  "mui": {
    slug: "mui", name: "Mùi", years: "1979, 1991, 2003, 2015",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Trực Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-mui.webp",
    headline: "Lưu tâm đặc biệt tuổi Mùi 2027: Năm bản mệnh Trực Thái Tuế — chu kỳ 12 năm cần giữ tâm vững nhất",
    sapo: "2027 là năm Đinh Mùi — năm bản mệnh (Trực Thái Tuế) của người tuổi Mùi. Theo quan niệm cổ truyền, chu kỳ 12 năm lặp lại một lần này thường mang tới nhiều thử thách về tinh thần, công việc lẫn gia đạo.",
    bodyParas: [
      "Trong dân gian, năm tuổi luôn là năm được nhắc nhở thận trọng hơn cả. Khi bước vào thế Trực Thái Tuế, tâm lý gia chủ thường nhạy cảm và chịu nhiều sức ép hơn bình thường — dễ khiến chuyện nhỏ trở nên nặng nề nếu không giữ được sự bình tĩnh.",
      "Các dự định lớn về làm ăn, đầu tư hay thay đổi chỗ ở trong năm bản mệnh đều nên cân nhắc kỹ lưỡng, chuẩn bị sẵn sự bình an trong tâm trí từ trước Tết để mọi bước đi thêm vững vàng."
    ],
    warnings: [
      { title: "Nhiều thử thách đòi hỏi kiên trì gấp đôi", desc: "Công việc và kinh doanh dễ gặp giai đoạn chững nhịp bất ngờ, cần giữ vững tinh thần để đi qua êm đẹp." },
      { title: "Tâm trạng nhạy cảm, dễ nảy sinh hiểu lầm", desc: "Áp lực kéo dài dễ khiến bạn căng thẳng hoặc hiểu sai ý người thân, đồng nghiệp xung quanh." },
      { title: "Thận trọng với các quyết định tài chính lớn", desc: "Hạn chế mạo hiểm quá đà, ưu tiên phương án an toàn và giữ gìn sức khỏe đều đặn." }
    ],
    pullQuote: "“12 năm mới có một lần năm bản mệnh — chuẩn bị tâm thế vững vàng và điểm tựa bình an sớm từ trước Tết luôn là cách đi khôn ngoan nhất.”",
    solution: "Đại Nhật Như Lai là vị Phật bản mệnh tối cao độ trì tuổi Mùi — ánh sáng trí tuệ xua tan u ám, giúp gia chủ đi qua năm bản mệnh 2027 nhẹ nhàng và vững tâm."
  },
  "than": {
    slug: "than", name: "Thân", years: "1980, 1992, 2004, 2016",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Chọn đúng quý nhân", tagMild: true,
    img: "assets/images/tuoi-mui.webp",
    headline: "Vận trình tuổi Thân năm 2027: Tập trung đúng hướng sinh lời, rõ ràng hợp tác để giữ trọn tài lộc",
    sapo: "Sự thông minh, linh hoạt là thế mạnh lớn của người tuổi Thân, nhưng bước vào năm Đinh Mùi 2027 cần tránh phân tán nguồn lực vào quá nhiều mục tiêu cùng lúc.",
    bodyParas: [
      "Khi có nhiều lời mời hợp tác cùng xuất hiện, người tuổi Thân dễ bị cuốn vào việc làm dàn trải. Kết quả là thời gian và chi phí xã giao tăng lên trong khi đầu việc chính lại chưa đạt hiệu suất cao nhất.",
      "Chỉ cần thống nhất rạch ròi quyền lợi ngay từ đầu và dồn lực vào hướng đi chắc chắn nhất, năm 2027 vẫn mở ra nhiều kết quả rất đáng kỳ vọng cho bạn."
    ],
    warnings: [
      { title: "Rõ ràng thỏa thuận khi hợp tác làm ăn", desc: "Thống nhất minh bạch từ đầu giúp tránh những hiểu lầm không đáng về sau." },
      { title: "Kiểm soát chi phí xã giao và quỹ dự phòng", desc: "Cân đối chi tiêu hợp lý để tài chính luôn chủ động trước mọi cơ hội tốt." },
      { title: "Tập trung sâu thay vì dàn trải", desc: "Chọn 1–2 mục tiêu quan trọng nhất để giữ năng lượng và chất lượng quyết định." }
    ],
    pullQuote: "“Chọn đúng người đồng hành và tập trung đúng một hướng đi chắc chắn sẽ giúp tuổi Thân giữ trọn thành quả năm 2027.”",
    solution: "Đại Nhật Như Lai độ trì tuổi Thân — mang lại nguồn năng lượng quang minh giúp gia chủ sáng suốt chọn đúng hướng và giữ vững tài lộc."
  },
  "dau": {
    slug: "dau", name: "Dậu", years: "1981, 1993, 2005, 2017",
    buddha: "Bất Động Minh Vương",
    tag2027: "Vững bản lĩnh tài lộc", tagMild: true,
    img: "assets/images/tuoi-dau.webp",
    headline: "Vận trình tuổi Dậu năm 2027: Giữ vững lập trường giữa cạnh tranh, tránh chạy theo tâm lý đám đông",
    sapo: "Năm Đinh Mùi 2027 đặt người tuổi Dậu vào môi trường cạnh tranh rõ nét hơn. Giữ được bản lĩnh điềm tĩnh và tránh tự tạo áp lực quá lớn sẽ là chìa khóa bảo vệ thành quả.",
    bodyParas: [
      "Sự cầu toàn vốn có giúp tuổi Dậu làm việc rất chỉn chu, nhưng khi áp lực doanh số hoặc so sánh xung quanh tăng lên, bạn lại dễ căng thẳng và mất kiên nhẫn trong giao tiếp.",
      "Về tiền bạc, năm 2027 ưu tiên chiến lược chắc chắn — giữ vững lập trường thay vì vội chạy theo trào lưu đám đông sẽ giúp bảo toàn vốn liếng an toàn."
    ],
    warnings: [
      { title: "Giữ sự điềm đạm khi thương lượng", desc: "Kiểm soát tốt lời nói trong lúc chịu áp lực giúp giữ uy tín và mối quan hệ bền lâu." },
      { title: "Tỉnh táo trước các trào lưu ngắn hạn", desc: "Ưu tiên sự an toàn tài chính thay vì mạo hiểm theo số đông chưa kiểm chứng." },
      { title: "Giảm bớt áp lực cầu toàn lên bản thân", desc: "Giữ nhịp sống cân bằng giúp bạn linh hoạt và sáng suốt hơn khi xử lý việc khó." }
    ],
    pullQuote: "“Giữa một năm nhiều biến chuyển, người giữ được lập trường kiên định như núi đá sẽ là người bảo vệ tốt nhất thành quả của mình.”",
    solution: "Bất Động Minh Vương hộ trì tuổi Dậu — biểu tượng của ý chí kiên định không lay chuyển, tiếp thêm sự điềm tĩnh và bản lĩnh để gia chủ vững bước."
  },
  "tuat": {
    slug: "tuat", name: "Tuất", years: "1982, 1994, 2006, 2018",
    buddha: "Phật A Di Đà",
    tag2027: "Hình Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Lưu tâm đặc biệt tuổi Tuất 2027: Cục diện Hình Thái Tuế — cẩn trọng giấy tờ, tránh chịu thiệt vì cả nể",
    sapo: "Bước sang năm Đinh Mùi 2027, người tuổi Tuất gặp cục diện Tương Hình với Thái Tuế — thường được nhắc nhở chú ý đến thủ tục, giấy tờ và ranh giới rõ ràng trong các mối quan hệ.",
    bodyParas: [
      "Người tuổi Tuất sống chân thành, trọng chữ tín và hay nhận phần thiệt về mình để giữ hòa khí. Nhưng trong năm phạm Hình Thái Tuế, chính sự cả nể ấy đôi khi lại khiến bạn vướng hiểu lầm hoặc rơi vào thế bất lợi không đáng.",
      "Từ giấy tờ hành chính, sổ sách cho tới lời ăn tiếng nói hằng ngày đều cần sự cẩn trọng và điềm tĩnh để tránh chuyện nhỏ kéo dài thành phiền muộn."
    ],
    warnings: [
      { title: "Cẩn trọng giấy tờ, thủ tục và lời nói", desc: "Kiểm tra kỹ hồ sơ, hợp đồng trước khi ký và diễn đạt rõ ràng để tránh bị hiểu sai ý." },
      { title: "Tránh cả nể dẫn đến chịu thiệt tài chính", desc: "Giúp đỡ người xung quanh trong khả năng hợp lý, có nguyên tắc rõ ràng để giữ cả tình lẫn tiền." },
      { title: "Giữ sự bao dung và yên ấm trong gia đạo", desc: "Chia sẻ nhẹ nhàng với người thân giúp giải tỏa áp lực và duy trì hòa khí suốt năm." }
    ],
    pullQuote: "“Trong năm Hình Thái Tuế, sự tử tế đi cùng tỉnh táo và một điểm tựa tâm an sẽ giúp người tuổi Tuất đi qua mọi việc thật êm ấm.”",
    solution: "Phật A Di Đà độ trì người tuổi Tuất — biểu tượng của ánh sáng vô lượng và sự an lạc sâu lắng, giúp gia chủ giữ tâm thanh tịnh và đón nhận bình an."
  },
  "hoi": {
    slug: "hoi", name: "Hợi", years: "1983, 1995, 2007, 2019",
    buddha: "Phật A Di Đà",
    tag2027: "Đón lộc giữ an", tagMild: true,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Vận trình tuổi Hợi năm 2027: Nhiều điểm sáng tài lộc nhưng cần tỉnh táo để không hao hụt vì cả tin",
    sapo: "Năm Đinh Mùi 2027 mở ra nhiều tín hiệu tích cực cho người tuổi Hợi, tuy nhiên sự hiền hòa và cả nể vẫn là điểm cần lưu tâm để giữ trọn phúc lộc cho gia đình.",
    bodyParas: [
      "Người tuổi Hợi sống tình cảm, ngại từ chối khi người quen nhờ vả. Sang năm 2027, chỉ cần biết cách cân đối giữa giúp người và bảo vệ kế hoạch tài chính của bản thân, bạn sẽ giữ được nguồn tích lũy rất ổn định.",
      "Ngoài ra, nên hạn chế thức khuya lo nghĩ chuyện chưa tới để giữ tinh thần tươi tỉnh và sức khỏe dẻo dai."
    ],
    warnings: [
      { title: "Tỉnh táo khi cho vay mượn hoặc nhờ vả", desc: "Giữ nguyên tắc rõ ràng về tài chính để kế hoạch tiết kiệm của gia đình không bị xáo trộn." },
      { title: "Chủ động bảo vệ thành quả công việc", desc: "Mạnh dạn trao đổi thẳng thắn quyền lợi xứng đáng với công sức bạn bỏ ra." },
      { title: "Chăm sóc giấc ngủ và nhịp nghỉ ngơi", desc: "Ngủ đủ giấc giúp tinh thần sáng suốt, đón trọn năng lượng tích cực mỗi ngày." }
    ],
    pullQuote: "“Sống thiện là gốc phước, đi cùng sự tỉnh táo để bảo vệ chính mình và gia đình sẽ tạo nên bình an bền lâu.”",
    solution: "Thỉnh mặt Phật A Di Đà bên mình giúp người tuổi Hợi nuôi dưỡng sự sáng suốt, giữ tâm an nhiên tự tại và bảo toàn phúc lộc vẹn tròn năm 2027."
  }
};

// Cảm nhận khách hàng phía dưới (giọng tự nhiên, đời thường hơn)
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
