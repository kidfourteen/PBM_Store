// =========================================================================
// CẤU HÌNH CHUNG PBM - PHẬT BẢN MỆNH (V2.3)
// =========================================================================
const PBM_CONFIG = {
  BRAND_NAME: "PBM — Phật Bản Mệnh",
  BRAND_SHORT: "PBM",
  PRICE: 389000,
  PRICE_TEXT: "389.000đ",
  OLD_PRICE_TEXT: "913.000đ",
  HOTLINE: "09xx.xxx.xxx",

  // 1. Dán Facebook Pixel ID của bạn vào đây:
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
    sub: "Giá trị đơn hàng càng cao càng được tặng sản phẩm giá trị cao",
    price: "",
    free: true,
    badge: "Quà hữu duyên",
    isGift: true
  }
];

// 4 Câu hỏi thường gặp (gỡ rào cản trước Form)
const PBM_FAQS = [
  {
    q: "Đeo Mặt Phật Bản Mệnh có kiêng kỵ gì không? Đi tắm, đi ngủ có cần tháo?",
    a: "Bạn nên tháo khi đi tắm, đi bơi hoặc xịt nước hoa trực tiếp lên mặt đồng để giữ độ bền sáng đẹp lâu nhất. Khi đi ngủ có thể tháo đặt nơi sạch sẽ đầu giường hoặc đeo bình thường nếu thấy thoải mái. Quan trọng nhất là giữ tâm thành kính và gọn gàng."
  },
  {
    q: "Đồng nguyên khối đeo lâu có bị đen hay kích ứng da không?",
    a: "Gàu đồng nguyên khối đúc đặc càng đeo theo hơi ấm cơ thể càng lên màu trầm cổ sang trọng, không bị bong tróc lớp sơn như hàng hợp kim rỗng giá rẻ. Nếu muốn sáng lại chỉ cần lau nhẹ bằng khăn mềm khô."
  },
  {
    q: "Tôi có được mở hộp kiểm tra đúng vị Phật theo tuổi trước khi trả tiền không?",
    a: "Hoàn toàn được. Bạn không cần chuyển khoản cọc trước; khi bưu tá giao tới, bạn mở nắp bản lề kiểm tra đúng tôn tượng vị Phật theo tuổi, độ đầm tay của đồng nguyên khối và đủ 6 món quà tặng rồi mới thanh toán 389.000đ."
  },
  {
    q: "Mặt đá A2 và vòng tay Tỳ Hưu Obsidian tặng kèm có phải đá tự nhiên không?",
    a: "Cả mặt đá cùng vị Phật (đá nguyên khối tự nhiên A2) và vòng Tỳ Hưu đen (đá núi lửa Obsidian) đều là đá tự nhiên mát tay, không phải nhựa đúc. Nếu phát hiện lỗi chế tác hoặc bong đá trong quá trình sử dụng, PBM bảo hành 1 đổi 1."
  }
];

// 2 Đánh giá xác thực nổi bật đặt ngay trên Form
const PBM_TOP_FEEDBACKS = [
  {
    name: "Anh Hoàng Nam (Tuổi Thìn - 1988 • Bắc Ninh)",
    badge: "Đã kiểm tra hàng",
    text: "Mình mở hộp kiểm tra ngay trước mặt shipper: gàu đồng cầm rất đầm tay, mở nắp bản lề ra thấy tượng Phổ Hiền chạm nổi rất rõ. Quà tặng kèm mặt đá A2 với vòng Obsidian đen đều là đá mát lạnh, đáng tiền thật."
  },
  {
    name: "Chị Thanh Mai (Tuổi Sửu - 1985 • Bình Dương)",
    badge: "Thỉnh trước Tết",
    text: "Năm nay tuổi Sửu xung Thái Tuế nên mình thỉnh sớm cho cả hai vợ chồng. Shop gọi xác nhận đúng tuổi cẩn thận, hộp đựng cứng cáp lắm, nhận đủ 6 món không thiếu món nào."
  }
];

// =========================================================================
// CẬN CẢNH CHẾ TÁC: GIỮ MỤC 01 & 02 (ĐÃ BỎ MỤC 03 "TỔNG HỢP 8 VỊ PHẬT...")
// =========================================================================
const PBM_DETAIL_SECTIONS = [
  {
    title: "01. Mặt Trước Mở Nắp Bản Lề & Tôn Tượng Chạm Nổi",
    desc: "Khung gàu đúc đồng nguyên khối có bản lề đóng mở chắc chắn. Bên trong tôn tượng Phật mạ vàng sắc nét, viền đính đá xanh lục bảo, cầm chắc tay và vừa vặn khi đeo.",
    images: [
      "assets/images/open1.webp",
      "assets/images/open2.webp"
    ]
  },
  {
    title: "02. Mặt Sau Chạm Hoa Sen & Viền Mây Cuộn",
    desc: "Mặt lưng chạm nổi hoa sen mạ vàng trên nền đồng nhám cổ, cạnh bên chạm lọng hoa văn mây cuộn tỉ mỉ.",
    images: [
      "assets/images/matsau1.webp",
      "assets/images/matsau2.webp"
    ]
  }
];

// =========================================================================
// THAY THẾ MỤC 03: LỢI ÍCH KHI THỈNH PHẬT BẢN MỆNH (3 TRỤ CỘT CHUYÊN SÂU)
// =========================================================================
const PBM_BENEFIT_SECTIONS = [
  {
    tag: "Lợi ích 01 • Bình an & Hộ mệnh",
    title: "Hóa Giải Vận Hạn, Giữ Vững Tâm An Trước Sóng Gió",
    img: "assets/images/nen2.webp",
    alt: "Đeo Mặt Phật Bản Mệnh sát lồng ngực",
    paragraphs: [
      "Theo quan niệm Phật giáo mật tông và tử vi phương Đông, mỗi người khi sinh ra đều có một vị Phật hoặc Bồ Tát độ mệnh tương ứng với con giáp của mình. Những năm bước vào cục diện xung, trực, hại, hình Thái Tuế hoặc gặp sao hạn, năng lượng tinh thần thường dễ bị dao động: làm việc dễ căng thẳng, đi lại bất an, các mối quan hệ xung quanh cũng dễ nảy sinh hiểu lầm không đáng có.",
      "Việc thỉnh và mang đúng vị Phật Bản Mệnh sát bên lồng ngực không phải là sự mê tín thụ động, mà là cách tạo dựng một điểm tựa tinh thần vững chắc mỗi ngày. Khi đối mặt với áp lực công việc, thị phi hay biến cố đột ngột, sự nhắc nhở thầm lặng từ tôn tượng giúp gia chủ chậm lại một nhịp, giữ đầu óc tỉnh táo và tránh những phản ứng nóng vội có thể đẩy sự việc đi xa hơn."
    ],
    points: [
      "<strong>An định tinh thần:</strong> Hỗ trợ xua tan cảm giác bất an, lo âu kéo dài trong những giai đoạn nhiều xáo trộn.",
      "<strong>Đề phòng thị phi, tiểu nhân:</strong> Giúp gia chủ giữ sự điềm đạm, nhìn nhận rõ đúng sai để hạn chế vướng vào tranh cãi vô ích.",
      "<strong>Vững tâm khi di chuyển:</strong> Người thường xuyên đi công tác, lái xe đường dài hay làm việc khuya luôn có cảm giác được chở che và tĩnh tại."
    ]
  },
  {
    tag: "Lợi ích 02 • Tài lộc & Sự nghiệp",
    title: "Đem Lại Sự Thịnh Vượng, Hanh Thông & Giữ Chặt Tiền Tài",
    img: "assets/images/nen4.webp",
    alt: "Mặt Phật Bản Mệnh dát vàng tượng trưng cho thịnh vượng",
    paragraphs: [
      "Trong triết lý phong thủy Á Đông, tiền tài bền vững hiếm khi đến từ sự nóng vội hay may rủi thoáng qua — mà bắt nguồn từ trí tuệ sáng suốt để chọn đúng cơ hội và sự kiên định để giữ chặt thành quả. Rất nhiều người không hề thiếu năng lực, nhưng vẫn rơi vào cảnh “tiền vào cửa trước, ra cửa sau” chỉ vì một phút cả tin, một quyết định đầu tư cảm tính hay sự chần chừ đúng lúc thời cơ mở ra.",
      "Tám vị Phật Bản Mệnh mang những hạnh nguyện riêng bổ trợ trực tiếp cho con đường làm ăn và tài vận: Hư Không Tạng Bồ Tát tượng trưng cho kho tàng phúc đức, Phổ Hiền đại diện cho sự tích lũy bền bỉ, Văn Thù khơi mở trí tuệ quyết đoán... Mang theo vị Phật hợp tuổi bên mình là cách nuôi dưỡng tâm thái sáng tỏ, từ đó thuận lợi gặp gỡ quý nhân, hanh thông trong đàm phán và từng bước bồi đắp sự thịnh vượng lâu dài."
    ],
    points: [
      "<strong>Sáng suốt trước quyết định tiền bạc:</strong> Giảm rủi ro ký kết vội vàng, đầu tư theo cảm xúc hoặc cả nể cho vay mượn thiếu an toàn.",
      "<strong>Hỗ trợ công việc hanh thông:</strong> Giữ phong thái bình tĩnh, uy tín trước đối tác và khách hàng, dễ thu hút sự nâng đỡ của quý nhân.",
      "<strong>Tích tụ phúc lộc bền vững:</strong> Không chỉ hướng tới khoản thu trước mắt mà nuôi dưỡng nền tảng tài chính ổn định, lâu dài cho cả gia đình."
    ]
  },
  {
    tag: "Lợi ích 03 • Chất liệu truyền thống",
    title: "Vì Sao Nên Chọn Đồng Nguyên Khối Thay Vì Hợp Kim Rẻ Tiền?",
    img: "assets/images/nen5.webp",
    alt: "Chi tiết đồng nguyên khối đúc đặc bền đẹp",
    paragraphs: [
      "Từ hàng trăm năm nay trong văn hóa tâm linh Việt Nam và Á Đông, những pháp khí trang trọng nhất — từ chuông chùa, đỉnh thờ, lư hương cho tới tượng Phật — hầu như đều được đúc từ đồng thay vì nhựa hay hợp kim rỗng nhẹ. Theo ngũ hành truyền thống, đồng thuộc hành Kim, mang đặc tính dương ấm, cứng cáp và bền bỉ, thường được xem là chất liệu có khả năng lưu giữ sinh khí ổn định và tạo cảm giác trang nghiêm khi đặt gần cơ thể.",
      "So với các mẫu mặt dây chuyền rỗng ruột, phủ sơn bóng rẻ tiền chỉ dùng vài tuần đã bong tróc hoặc xỉn mốc, gàu đồng nguyên khối mang lại trải nghiệm hoàn toàn khác biệt ngay từ lần cầm đầu tiên: trọng lượng đầm chắc tay, bản lề đóng mở khít sát, từng đường chạm lọng hoa sen và mây cuộn đều sắc nét. Càng đeo lâu theo hơi ấm cơ thể, lớp đồng càng lên màu cổ trầm sang trọng và dễ dàng vệ sinh lau bóng lại bất cứ lúc nào."
    ],
    points: [
      "<strong>Tụ khí &amp; trang nghiêm theo phong thủy:</strong> Chất liệu hành Kim thuần tính, đúc đặc nguyên khối phù hợp làm vật hộ mệnh gắn bó lâu dài.",
      "<strong>Độ bền vượt thời gian:</strong> Không nứt vỡ như đá mỏng hay bong tróc lớp sơn xi; bản lề bảo vệ kín đáo tôn tượng Phật bên trong.",
      "<strong>Càng đeo càng đẹp (lên nước đồng):</strong> Bề mặt tạo sắc trầm cổ điển đặc trưng, đầm tay và không lỗi mốt khi phối cùng sơ mi, áo dài hay đồ thường ngày.",
      "<strong>An tâm khi đeo sát da:</strong> Không dùng nhựa tái chế hay lớp mạ kém chất lượng dễ phai màu lem vào cổ áo khi ra mồ hôi."
    ]
  }
];

// Ảnh thật khách hàng / đóng gói hiển thị ngay trên Form (kèm chú thích ngắn)
const PBM_FEEDBACK_PHOTOS = [
  { src: "assets/images/fb-1.webp", cap: "Đóng gói đủ 6 món" },
  { src: "assets/images/fb-2.webp", cap: "Cầm tay thực tế" },
  { src: "assets/images/fb-3.webp", cap: "Kiểm tra mới trả tiền" }
];

// Dữ liệu 12 con giáp năm Đinh Mùi 2027 (Nâng cấp giọng văn bài báo cảnh báo)
const ZODIAC_DATA = {
  "ty": {
    slug: "ty", name: "Tý", years: "1972, 1984, 1996, 2008",
    buddha: "Thiên Thủ Thiên Nhãn Bồ Tát",
    tag2027: "Hại Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-ty.webp",
    headline: "Cảnh báo tuổi Tý năm Đinh Mùi 2027: Cục diện Hại Thái Tuế, coi chừng “tiểu nhân cản lối, làm nhiều hưởng ít”",
    sapo: "Bước vào năm Đinh Mùi 2027, người tuổi Tý rơi thẳng vào cục diện Tương Hại với Thái Tuế — một trong bốn dạng Thái Tuế được giới tử vi đặc biệt nhắc nhở cẩn trọng về thị phi, hao tài ngầm và áp lực tinh thần.",
    bodyParas: [
      "Nhiều người tuổi Tý vốn nổi tiếng nhanh nhẹn, chăm chỉ và luôn tính toán trước sau. Thế nhưng theo quan niệm tử vi truyền thống, khi bước sang năm phạm Hại Thái Tuế, chính những kế hoạch tưởng chừng chắc chắn nhất lại dễ nảy sinh trục trặc bất ngờ vào đúng phút chót.",
      "Đáng lo ngại hơn cả không phải là khó khăn trước mắt, mà là những rắc rối âm ỉ kéo dài: sự đố kỵ từ người xung quanh, lời nói bị hiểu sai ý hoặc những khoản hao hụt nhỏ lẻ nhưng liên tục lặp lại khiến công sức tích cóp cả năm vơi đi lúc nào không hay."
    ],
    warnings: [
      { title: "Dễ gặp tiểu nhân cản trở, đổ vỡ ở bước cuối", desc: "Công việc và dự án hợp tác đang thuận lợi bỗng chững lại, phát sinh tranh chấp hoặc hiểu lầm với đồng nghiệp, đối tác thân cận." },
      { title: "Nguy cơ thất thoát tiền bạc âm thầm", desc: "Dễ rơi vào cảnh chi tiêu ngoài dự tính, cho vay khó đòi lại hoặc bị cuốn theo những lời mời gọi lợi nhuận thiếu chắc chắn." },
      { title: "Tinh thần bất an, mất ngủ kéo dài", desc: "Áp lực kép từ công việc lẫn gia đạo dễ khiến người tuổi Tý rơi vào trạng thái lo âu, dễ nóng giận làm rạn nứt hòa khí." }
    ],
    pullQuote: "“Trong năm Hại Thái Tuế, điều khiến nhiều người tiếc nuối nhất không phải vì thiếu cố gắng — mà vì chủ quan không phòng bị sớm khi vận khí còn chưa kịp trở mình.”",
    solution: "Thiên Thủ Thiên Nhãn Bồ Tát là vị Phật bản mệnh độ trì riêng cho người tuổi Tý — biểu tượng của lòng từ bi và đôi mắt soi sáng mọi góc khuất, giúp gia chủ giữ tâm tĩnh tại, nhận diện đúng người đúng việc trước khi biến cố kịp lớn."
  },
  "suu": {
    slug: "suu", name: "Sửu", years: "1973, 1985, 1997, 2009",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Xung Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-suu.webp",
    headline: "Báo động tuổi Sửu năm Đinh Mùi 2027: Chính Xung Thái Tuế — dễ đối mặt biến động lớn về công việc và tài chính",
    sapo: "Năm Đinh Mùi 2027 tạo thế Sửu – Mùi tương xung trực diện. Theo tử vi cổ truyền, Xung Thái Tuế thường là cục diện nhiều biến động nhất, đòi hỏi gia chủ phải giữ vững tâm thế và chuẩn bị đường lui từ sớm.",
    bodyParas: [
      "Người tuổi Sửu cả đời chịu thương chịu khó, đi lên bằng chính sức lực của mình. Nhưng nghịch lý ở những năm Xung Thái Tuế là dù bạn làm việc thận trọng gấp đôi, hoàn cảnh bên ngoài vẫn có thể bất ngờ đổi chiều: thay đổi vị trí công việc, đứt gãy nguồn thu hoặc phát sinh việc lớn trong nhà.",
      "Nếu không sớm giữ được sự bình tĩnh và điểm tựa tinh thần vững vàng, một phút nóng vội trong tranh cãi hay quyết định tài chính năm nay hoàn toàn có thể kéo theo hệ lụy dai dẳng sang cả những năm sau."
    ],
    warnings: [
      { title: "Biến động đột ngột trong sự nghiệp và thu nhập", desc: "Dễ phải thay đổi nơi làm việc, chuyển hướng kinh doanh hoặc gánh thêm những khoản chi lớn ngoài kế hoạch ban đầu." },
      { title: "Tranh cãi leo thang, đi lại cần thận trọng", desc: "Va chạm lời nói rất dễ bùng thành mâu thuẫn gay gắt; việc di chuyển đường dài cũng đòi hỏi sự tập trung tối đa." },
      { title: "Sức khỏe suy giảm vì ôm đồm lo toan", desc: "Thói quen chịu đựng một mình khiến giấc ngủ chập chờn, tinh thần dễ kiệt sức khi nhiều việc dồn về cùng một thời điểm." }
    ],
    pullQuote: "“Xung Thái Tuế không phải để sợ hãi buông xuôi — mà là lời nhắc nghiêm túc nhất để người tuổi Sửu gia cố lại điểm tựa bình an cho chính mình ngay từ đầu năm.”",
    solution: "Hư Không Tạng Bồ Tát là vị Phật bản mệnh hộ trì người tuổi Sửu — tượng trưng cho trí tuệ bao la và kho tàng phúc đức vững chắc, giúp gia chủ giữ tay chèo ổn định qua năm biến động."
  },
  "dan": {
    slug: "dan", name: "Dần", years: "1974, 1986, 1998, 2010",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Cần giữ tài", tagMild: true,
    img: "assets/images/tuoi-suu.webp",
    headline: "Lưu ý nóng cho tuổi Dần 2027: Cơ hội mở rộng nhưng ẩn chứa nguy cơ “làm ra nhiều, thủng túi nhanh”",
    sapo: "Bước sang năm Đinh Mùi 2027, vận trình tuổi Dần tưởng thuận lợi nhưng theo quan niệm tử vi lại dễ vướng bẫy hao tài do chủ quan và tính cách quá thẳng thắn.",
    bodyParas: [
      "Người tuổi Dần có khí phách mạnh mẽ, dám nghĩ dám làm. Thế nhưng trong năm 2027, ranh giới giữa thành công bứt phá và thất thoát nặng nề lại nằm ở đúng một chữ: Kiểm soát.",
      "Không ít người tuổi Dần rơi vào vòng lặp đáng tiếc — tiền vào tài khoản rất đều nhưng chỉ qua vài quyết định đầu tư dàn trải, mua sắm cảm tính hoặc tin lầm người quen là thành quả tích lũy nhiều tháng bỗng bốc hơi nhanh chóng."
    ],
    warnings: [
      { title: "Chảy máu tài chính vì đầu tư nóng vội", desc: "Dễ bị hấp dẫn bởi cơ hội sinh lời nhanh mà bỏ qua khâu kiểm chứng, dẫn đến kẹt vốn hoặc thua lỗ khó gỡ." },
      { title: "Thẳng tính vô tình chuốc lấy hiểu lầm", desc: "Lời nói bộc trực nơi công sở hoặc trên bàn đàm phán dễ làm phật ý quý nhân, tự khép lại cơ hội hợp tác tốt." },
      { title: "Lao lực vì thiếu cân bằng nghỉ ngơi", desc: "Guồng quay công việc dồn dập dễ khiến cơ thể báo động, ảnh hưởng trực tiếp tới hiệu suất và tinh thần." }
    ],
    pullQuote: "“Kiếm được tiền là bản lĩnh, nhưng giữ được tiền qua một năm nhiều cám dỗ lại cần một cái đầu lạnh và tâm thế thật tĩnh.”",
    solution: "Hư Không Tạng Bồ Tát hộ mệnh tuổi Dần — điểm tựa giúp tiết chế sự bốc đồng, khai mở trí tuệ sáng suốt để giữ chặt thành quả và thu hút đúng quý nhân đồng hành."
  },
  "mao": {
    slug: "mao", name: "Mão", years: "1975, 1987, 1999, 2011",
    buddha: "Văn Thù Bồ Tát",
    tag2027: "Lưu tâm thị phi", tagMild: true,
    img: "assets/images/tuoi-mao.webp",
    headline: "Cảnh báo tuổi Mão năm 2027: Coi chừng vòng xoáy thị phi, mất uy tín vì những chuyện không đâu",
    sapo: "Năm Đinh Mùi 2027 mở ra nhiều mối quan hệ mới cho người tuổi Mão, song mặt trái ít ai ngờ lại là nguy cơ vướng lời ra tiếng vào, bị đặt điều hoặc do dự bỏ lỡ bước ngoặt quan trọng.",
    bodyParas: [
      "Bản tính tuổi Mão mềm mỏng, sống trọng tình cảm nên rất dễ vì cả nể mà đứng giữa những câu chuyện rắc rối không thuộc về mình. Một khi đã bị cuốn vào thị phi nơi làm việc hay dòng họ, tổn hại lớn nhất không chỉ là thời gian — mà còn là uy tín gây dựng bấy lâu.",
      "Thêm vào đó, những áp lực tâm lý kéo dài dễ khiến người tuổi Mão rối trí trước các ngã rẽ tài chính và công việc, dẫn tới quyết định chậm trễ hoặc chọn nhầm hướng đi."
    ],
    warnings: [
      { title: "Nguy cơ vạ lây từ chuyện thị phi, đồn đoán", desc: "Dễ trở thành tâm điểm của những lời bàn tán thiếu thiện chí, ảnh hưởng trực tiếp tới danh dự và các mối hợp tác." },
      { title: "Do dự đúng lúc quan trọng, lỡ mất thời cơ", desc: "Tâm trạng phân tâm khiến bạn thiếu dứt khoát khi cần chốt việc lớn, để cơ hội rơi vào tay người khác." },
      { title: "Áp lực ngoài xã hội tràn vào gia đạo", desc: "Nếu không giải tỏa kịp thời, sự uất ức âm thầm dễ biến thành không khí căng thẳng ngay trong chính ngôi nhà của mình." }
    ],
    pullQuote: "“Giữa môi trường nhiều lời đàm tiếu, một tâm trí sáng suốt và vững vàng chính là tấm khiên bảo vệ quý giá nhất của người tuổi Mão.”",
    solution: "Văn Thù Bồ Tát là vị Phật bản mệnh độ trì tuổi Mão — biểu tượng của trí tuệ tối thượng, giúp gia chủ nhìn thấu bản chất sự việc, tránh xa thị phi và quyết đoán đúng thời điểm."
  },
  "thin": {
    slug: "thin", name: "Thìn", years: "1976, 1988, 2000, 2012",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Đề phòng hao tài", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Cảnh báo tuổi Thìn năm Đinh Mùi 2027: Đề phòng hao tài nặng, sập bẫy hợp tác và áp lực bủa vây",
    sapo: "Bước sang năm Đinh Mùi 2027, người tuổi Thìn dù mang nhiều hoài bão lớn nhưng theo tử vi lại dễ đối mặt với rủi ro đứt gãy dòng tiền, sai sót giấy tờ và những lời mời gọi lợi nhuận đầy cạm bẫy.",
    bodyParas: [
      "Người tuổi Thìn thường gánh trên vai kỳ vọng rất lớn — từ bản thân, gia đình cho tới đội ngũ xung quanh. Nhưng cũng chính vì quen ở vị thế chủ động, nhiều người lại chủ quan khi kiểm tra các khoản chi lớn, hợp đồng hợp tác hoặc lời hứa miệng từ người quen.",
      "Trong năm 2027, chỉ cần một sơ suất nhỏ trong quản lý tài chính hoặc một phút tin người quá vội, cái giá phải trả có thể không chỉ là tiền bạc thất thoát mà còn là tinh thần suy sụp, mất phương hướng suốt nhiều tháng liền."
    ],
    warnings: [
      { title: "Nguy cơ hao tài lớn từ giấy tờ và hợp đồng", desc: "Rủi ro phát sinh tranh chấp điều khoản, bị động dòng tiền hoặc phải đứng ra gánh khoản lỗ ngoài dự tính." },
      { title: "Cạm bẫy từ lời mời gọi “lợi nhuận nhanh”", desc: "Dễ mất cảnh giác trước các mối làm ăn nghe có vẻ hấp dẫn nhưng tiềm ẩn rủi ro mất vốn, khó thu hồi." },
      { title: "Tinh thần quá tải, mất đi sự bình ổn", desc: "Sức ép giữ vững vị thế cộng thêm lo nghĩ tiền bạc dễ khiến giấc ngủ bất ổn, dễ cáu gắt với người thân cận." }
    ],
    pullQuote: "“Người có hoài bão lớn không sợ thử thách khó — chỉ sợ bước vào năm biến động với cái đầu quá nóng và không có điểm tựa để giữ mình đi chậm mà chắc.”",
    solution: "Phổ Hiền Bồ Tát là vị Phật bản mệnh độ trì tuổi Thìn — biểu tượng của đức hạnh, sự bền bỉ và bình an, giúp gia chủ vững vàng trước áp lực, tránh bẫy hao tài và tích tụ phúc lộc bền lâu."
  },
  "ty_ran": {
    slug: "ty_ran", name: "Tỵ", years: "1977, 1989, 2001, 2013",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Lưu tâm sức khỏe", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Lời nhắc cho tuổi Tỵ 2027: Cẩn trọng cảnh “bận rộn hao tâm, sức khỏe báo động, dễ vướng nợ ân tình”",
    sapo: "Vốn sâu sắc và thận trọng, nhưng bước vào năm Đinh Mùi 2027, người tuổi Tỵ có nguy cơ rơi vào trạng thái quá tải vì ôm đồm nhiều đầu mối cùng lúc — kéo theo sức khỏe và tinh thần đi xuống rõ rệt.",
    bodyParas: [
      "Điểm nguy hiểm nhất với tuổi Tỵ năm 2027 không phải là không có việc để làm, mà là việc dồn về dồn dập nhưng kết quả chưa tương xứng, khiến tâm trí luôn trong trạng thái căng như dây đàn.",
      "Ngoài ra, sự cả nể khi người thân, bạn bè nhờ đứng ra bảo lãnh hoặc vay mượn có thể đẩy người tuổi Tỵ vào thế tiến thoái lưỡng nan nếu không đặt ranh giới rõ ràng ngay từ đầu."
    ],
    warnings: [
      { title: "Tinh thần suy kiệt, giấc ngủ rối loạn", desc: "Thói quen suy nghĩ quá sâu về những chuyện chưa xảy ra dễ làm hao tổn năng lượng và suy nhược cơ thể." },
      { title: "Rủi ro từ việc bảo lãnh, gánh giúp tài chính", desc: "Chữ tín và tài sản cá nhân có thể bị liên đới nếu nhẹ dạ gánh trách nhiệm tài chính thay cho người khác." },
      { title: "Công việc dàn trải, kết quả chậm như ý", desc: "Làm nhiều đầu mối nhưng dễ gặp trục trặc vụn vặt làm chậm tiến độ và giảm nhiệt huyết." }
    ],
    pullQuote: "“Sức khỏe và sự bình ổn trong tâm trí mà hao hụt rồi, thì mọi kế hoạch kiếm tiền sau đó đều trở nên vô cùng nặng nề.”",
    solution: "Thỉnh Phổ Hiền Bồ Tát hộ mệnh giúp người tuổi Tỵ giữ tâm an nhiên, biết buông bỏ gánh nặng thừa thãi và bảo toàn năng lượng vững vàng suốt năm 2027."
  },
  "ngo": {
    slug: "ngo", name: "Ngọ", years: "1978, 1990, 2002, 2014",
    buddha: "Đại Thế Chí Bồ Tát",
    tag2027: "Giữ tâm tĩnh", tagMild: true,
    img: "assets/images/tuoi-ngo.webp",
    headline: "Cảnh báo tuổi Ngọ năm 2027: Nhịp sống tăng tốc nhưng coi chừng “một phút nóng vội, trả giá đắt”",
    sapo: "Năm Đinh Mùi 2027 mở ra nhiều hướng đi mới cho người tuổi Ngọ, nhưng song hành cùng tốc độ lại là rủi ro mắc sai lầm dây chuyền do thiếu kiên nhẫn ở những khâu then chốt.",
    bodyParas: [
      "Người tuổi Ngọ yêu tự do, ghét chờ đợi và thích hành động nhanh. Nhưng trong những năm nhịp biến động mạnh, quyết định càng vội thì xác suất hụt bước càng cao — từ ký nhầm điều khoản, đầu tư sai thời điểm cho tới buột miệng làm mất lòng đối tác.",
      "Việc di chuyển, đi lại công tác nhiều trong năm nay cũng đòi hỏi gia chủ luôn giữ trạng thái tỉnh táo cao độ, không để sự sốt ruột lấn át lý trí."
    ],
    warnings: [
      { title: "Sai sót dây chuyền do quyết định cảm tính", desc: "Chỉ một bước nóng vội ở khâu chốt cuối có thể khiến bạn mất gấp nhiều lần thời gian và chi phí để khắc phục." },
      { title: "Mất hòa khí với cộng sự và khách hàng", desc: "Cái tôi cao khi chịu áp lực dễ biến trao đổi công việc thành cuộc tranh cãi không đáng có." },
      { title: "Chú ý an toàn khi đi lại, công tác xa", desc: "Tâm trí phân tán vì vội vàng dễ kéo theo sơ suất ngoài ý muốn trên mọi chặng đường." }
    ],
    pullQuote: "“Nhanh chưa chắc đã tới đích trước — trong năm 2027, ai giữ được cái đầu lạnh hơn người đó mới là người giữ được thành quả.”",
    solution: "Đại Thế Chí Bồ Tát độ trì tuổi Ngọ — dùng ánh sáng trí tuệ soi chiếu, giúp gia chủ tiết chế nóng nảy, giữ tâm sáng suốt và biến cơ hội thành tài lộc bền vững."
  },
  "mui": {
    slug: "mui", name: "Mùi", years: "1979, 1991, 2003, 2015",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Trực Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-mui.webp",
    headline: "Báo động đỏ cho tuổi Mùi 2027: Năm bản mệnh Trực Thái Tuế — bước ngoặt dễ gặp nhiều trắc trở nhất 12 năm",
    sapo: "2027 là năm Đinh Mùi — năm bản mệnh (Trực Thái Tuế) của người tuổi Mùi. Theo quan niệm cổ truyền, chu kỳ 12 năm lặp lại một lần này thường kéo theo nhiều thử thách nặng nề về tinh thần, công việc lẫn gia đạo.",
    bodyParas: [
      "Người xưa vẫn nhắc: “Năm tuổi dễ gặp chuyện chẳng lành”. Thực tế theo góc nhìn tử vi, khi rơi vào thế Trực Thái Tuế, tâm lý gia chủ thường nhạy cảm và chịu áp lực nặng nề hơn hẳn các năm bình thường — khiến việc nhỏ dễ hóa việc lớn, hiểu lầm nhỏ dễ thành rạn nứt sâu.",
      "Những kế hoạch làm ăn, xây dựng hay chuyển đổi lớn nếu tiến hành vội vàng trong năm bản mệnh mà không có sự chuẩn bị kỹ lưỡng rất dễ gặp trở ngại bất ngờ, bào mòn cả tiền bạc lẫn tinh thần."
    ],
    warnings: [
      { title: "Trắc trở bất ngờ ngay trong năm bản mệnh", desc: "Công việc, kinh doanh dễ chững lại hoặc gặp sự cố ngoài dự tính, buộc bạn phải gắng sức gấp đôi mới giữ được nhịp cũ." },
      { title: "Tâm trạng bất an, dễ va chạm trong quan hệ", desc: "Sự nhạy cảm tăng cao khiến người tuổi Mùi dễ tủi thân, căng thẳng hoặc hiểu sai ý người thân xung quanh." },
      { title: "Cảnh giác khi quyết định chuyện lớn", desc: "Đầu tư mạo hiểm, vay mượn số tiền lớn hay tranh chấp pháp lý trong năm Trực Thái Tuế đều tiềm ẩn rủi ro cao." }
    ],
    pullQuote: "“12 năm mới có một lần năm bản mệnh — đừng chờ tới khi sóng gió ập vào mới tiếc giá như mình giữ tâm vững và phòng bị sớm hơn.”",
    solution: "Đại Nhật Như Lai là vị Phật bản mệnh tối cao độ trì tuổi Mùi — ánh sáng trí tuệ xua tan bóng tối u ám, giúp gia chủ đi qua năm bản mệnh 2027 một cách nhẹ nhàng và an tâm."
  },
  "than": {
    slug: "than", name: "Thân", years: "1980, 1992, 2004, 2016",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Cẩn trọng hợp tác", tagMild: true,
    img: "assets/images/tuoi-mui.webp",
    headline: "Cảnh báo tuổi Thân năm 2027: Coi chừng “tâm trí phân tán, hợp tác rạn nứt, tiền bạc hao hụt”",
    sapo: "Sự thông minh, linh hoạt giúp tuổi Thân xoay xở rất tốt, nhưng bước vào năm Đinh Mùi 2027 lại dễ bị phân tán nguồn lực vào quá nhiều mục tiêu — tiềm ẩn rủi ro đổ vỡ trong hợp tác.",
    bodyParas: [
      "Khi đứng trước quá nhiều lời rủ rê hấp dẫn, người tuổi Thân dễ rơi vào trạng thái ôm đồm. Kết quả là không một đầu việc nào được tập trung tới nơi tới chốn, còn chi phí xã giao và tiền vốn lại âm thầm đội lên từng ngày.",
      "Nghiêm trọng hơn, nếu thiếu sự rạch ròi giấy tờ ngay từ đầu trong chuyện làm ăn chung, nguy cơ hiểu lầm quyền lợi vào nửa cuối năm là điều rất dễ xảy ra."
    ],
    warnings: [
      { title: "Rủi ro mâu thuẫn khi làm ăn chung", desc: "Thỏa thuận mập mờ ban đầu dễ biến thành tranh cãi tiền bạc khi dự án bước vào giai đoạn chia lợi ích." },
      { title: "Chi phí quan hệ đội cao, hụt quỹ dự phòng", desc: "Tiền ra nhiều cho xã giao và thử nghiệm dàn trải khiến tài chính dễ rơi vào thế bị động khi có việc gấp." },
      { title: "Mệt mỏi kéo dài vì chạy theo quá nhiều việc", desc: "Tinh thần phân tán làm giảm chất lượng quyết định, dễ bỏ sót rủi ro nhỏ nhưng hậu quả lớn." }
    ],
    pullQuote: "“Chọn sai người đồng hành trong một năm nhạy cảm có thể làm mất đi thành quả của cả nhiều năm trước cộng lại.”",
    solution: "Đại Nhật Như Lai độ trì tuổi Thân — mang lại nguồn năng lượng quang minh giúp gia chủ sáng suốt lọc đúng người, giữ chặt tài lộc và tập trung vào đúng hướng sinh lời."
  },
  "dau": {
    slug: "dau", name: "Dậu", years: "1981, 1993, 2005, 2017",
    buddha: "Bất Động Minh Vương",
    tag2027: "Giữ vững lập trường", tagMild: true,
    img: "assets/images/tuoi-dau.webp",
    headline: "Cảnh báo tuổi Dậu năm 2027: Cạnh tranh khốc liệt bủa vây, đề phòng “cả tin theo đám đông mà hụt vốn”",
    sapo: "Năm Đinh Mùi 2027 đặt người tuổi Dậu vào vòng xoáy cạnh tranh rõ rệt. Sự cầu toàn vốn có dễ biến thành gánh nặng tâm lý khiến bạn căng thẳng, dễ nổi nóng và sai lệch trong phán đoán.",
    bodyParas: [
      "Khi xung quanh liên tục có áp lực doanh số, so sánh hoặc tin đồn bất lợi, người tuổi Dậu rất dễ đánh mất sự điềm tĩnh vốn là thế mạnh của mình. Chỉ một lời nói thiếu kiềm chế trên bàn làm việc cũng có thể làm hỏng mối quan hệ lâu năm.",
      "Về tài chính, năm 2027 không phải thời điểm để mạo hiểm chạy theo trào lưu đám đông — nếu thiếu lập trường vững chắc, tiền mồ hôi nước mắt rất dễ chảy vào tay người khác."
    ],
    warnings: [
      { title: "Áp lực cạnh tranh làm bùng phát nóng giận", desc: "Dễ mất kiểm soát lời nói khi thương lượng hoặc xử lý bất đồng, gây thiệt hại uy tín cá nhân." },
      { title: "Nguy cơ mất tiền vì chạy theo số đông", desc: "Thiếu tỉnh táo trước các cơn sốt đầu tư ngắn hạn có thể khiến bạn mua đỉnh, kẹt vốn dài ngày." },
      { title: "Tự tạo áp lực khiến tinh thần nặng nề", desc: "Đòi hỏi hoàn hảo tuyệt đối làm tăng căng thẳng kéo dài, giảm khả năng linh hoạt xoay xở." }
    ],
    pullQuote: "“Giữa một năm ai cũng dễ lung lay, giữ vững được lập trường kiên định như núi đá mới bảo vệ được những gì bạn đã dày công xây dựng.”",
    solution: "Bất Động Minh Vương hộ trì tuổi Dậu — biểu tượng của ý chí bất khuất không lay chuyển, tiếp thêm sự điềm tĩnh và kiên định để gia chủ bảo vệ thành quả và vượt áp lực."
  },
  "tuat": {
    slug: "tuat", name: "Tuất", years: "1982, 1994, 2006, 2018",
    buddha: "Phật A Di Đà",
    tag2027: "Hình Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Báo động tuổi Tuất năm Đinh Mùi 2027: Cục diện Hình Thái Tuế — coi chừng “làm ơn mắc oán, rắc rối giấy tờ”",
    sapo: "Bước sang năm Đinh Mùi 2027, người tuổi Tuất rơi vào thế Tương Hình với Thái Tuế — một cục diện nhạy cảm dễ dẫn tới hiểu lầm nặng nề, thiệt thòi vì cả nể và trục trặc thủ tục, giấy tờ.",
    bodyParas: [
      "Người tuổi Tuất vốn sống trung thực, trọng nghĩa khí và hay nhận phần thiệt về mình để giữ hòa khí. Nhưng trong năm phạm Hình Thái Tuế, chính sự chân thành thiếu ranh giới ấy lại dễ bị người khác lợi dụng hoặc diễn giải sai lệch.",
      "Những rắc rối về thủ tục, giấy tờ hành chính, sổ sách hay lời nói tưởng như rất nhỏ ban đầu cũng có thể kéo dài dai dẳng, làm tiêu hao đáng kể thời gian, tiền bạc và sự yên bình trong gia đình."
    ],
    warnings: [
      { title: "Rắc rối giấy tờ, thủ tục hoặc kiện tụng vặt", desc: "Dễ gặp trở ngại khi xử lý hồ sơ, ký kết hợp đồng hoặc bị diễn giải sai ý dẫn đến tranh cãi bất lợi." },
      { title: "Cảnh “làm ơn mắc oán”, chịu thiệt tài chính", desc: "Giúp đỡ thiếu nguyên tắc dễ dẫn đến mất cả tiền lẫn tình cảm, thậm chí mang tiếng oan không đáng." },
      { title: "Tâm trí nặng nề ảnh hưởng hòa khí gia đạo", desc: "Nỗi bực dọc tích tụ khi không được thấu hiểu rất dễ biến thành những cuộc cãi vã không đáng trong nhà." }
    ],
    pullQuote: "“Trong năm Hình Thái Tuế, sự tử tế luôn cần đi kèm với tỉnh táo và một điểm tựa tâm an để không tự đẩy mình vào thế chịu thiệt.”",
    solution: "Phật A Di Đà độ trì người tuổi Tuất — biểu tượng của ánh sáng vô lượng và sự an lạc sâu lắng, giúp gia chủ giữ tâm thanh tịnh, tránh xa phiền não và đón nhận bình an."
  },
  "hoi": {
    slug: "hoi", name: "Hợi", years: "1983, 1995, 2007, 2019",
    buddha: "Phật A Di Đà",
    tag2027: "Lưu tâm tài lộc", tagMild: true,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Lời nhắc cho tuổi Hợi 2027: Hiền lành dễ thành điểm yếu, đề phòng “cả tin mất lộc, hao tổn sức lực”",
    sapo: "Năm Đinh Mùi 2027 dù có một số điểm sáng nhưng với người tuổi Hợi sống nặng tình cảm, nguy cơ lớn nhất vẫn đến từ sự cả tin khiến tiền bạc và công sức bị hao hụt không đáng có.",
    bodyParas: [
      "Người tuổi Hợi thường ngại từ chối, sợ mất lòng người quen nên hay nhận lời giúp đỡ dù bản thân đang rất mệt hoặc tài chính chưa dư dả. Sang năm 2027, chỉ cần vài lần nể nang như vậy cũng đủ khiến kế hoạch tiết kiệm của cả gia đình bị đảo lộn.",
      "Ngoài ra, thói quen thức khuya và giữ nhiều nỗi lo trong lòng có thể âm thầm kéo sức khỏe đi xuống nếu không sớm điều chỉnh và tìm lại sự cân bằng."
    ],
    warnings: [
      { title: "Hao tài vì cả nể và tin người quá nhanh", desc: "Dễ chi tiền cho các khoản vay mượn hoặc nhờ vả thiếu cam kết rõ ràng, đến khi cần dùng gấp lại không thể xoay xở." },
      { title: "Thua thiệt quyền lợi trong công việc", desc: "Ngại lên tiếng bảo vệ công sức khiến bạn dễ bị giao thêm việc nặng mà phần thưởng lại không tương xứng." },
      { title: "Suy nhược vì lo nghĩ âm thầm ban đêm", desc: "Chất lượng giấc ngủ giảm sút kéo theo sự uể oải, kém tỉnh táo trong ngày hôm sau." }
    ],
    pullQuote: "“Sống thiện là phước, nhưng giữ được sự tỉnh táo để bảo vệ chính mình và gia đình mới là gốc rễ của bình an lâu dài.”",
    solution: "Thỉnh mặt Phật A Di Đà bên mình giúp người tuổi Hợi nuôi dưỡng sự sáng suốt, giữ tâm an nhiên tự tại và bảo toàn phúc lộc vẹn tròn trong năm 2027."
  }
};

// Cảm nhận khách hàng (GIỮ NGUYÊN)
const PBM_FEEDBACKS = [
  {
    name: "Anh Minh Tuấn (Tuổi Sửu - 1985)",
    meta: "Hà Nội • Kiểm tra hàng trước khi thanh toán",
    text: "Mặt gàu đồng ngoài đời cầm chắc tay và sắc nét hơn trên ảnh. Nắp bản lề đóng mở khít, viền đá xanh nhìn rất trang nghiêm. Tặng kèm thêm mặt đá và vòng Tỳ Hưu nên thấy rất xứng đáng."
  },
  {
    name: "Chị Thu Hằng (Tuổi Mùi - 1991)",
    meta: "TP.HCM • Đã thỉnh cho năm bản mệnh 2027",
    text: "Năm tới tuổi Mùi trực Thái Tuế nên mình thỉnh sớm cho yên tâm. Hộp đựng lót nhung gọn đẹp, đeo đi làm hằng ngày cảm giác tâm rất nhẹ nhàng."
  },
  {
    name: "Anh Quốc Bảo (Tuổi Tuất - 1982)",
    meta: "Đà Nẵng • Thỉnh 2 bộ cho hai vợ chồng",
    text: "Giao hàng nhanh, miễn phí ship thật. Mình mở hộp kiểm tra đúng tượng Phật A Di Đà tuổi Tuất mới thanh toán cho shipper."
  },
  {
    name: "Chị Ngọc Lan (Tuổi Tý - 1984)",
    meta: "Hải Phòng • Khách hữu duyên",
    text: "Thích nhất phần mặt lưng chạm hoa sen nổi rất tinh xảo. Đeo lên cổ vừa vặn không bị thô, mặc áo sơ mi hay áo dài đều hợp."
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
