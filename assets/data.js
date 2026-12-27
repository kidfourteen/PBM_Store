// =========================================================================
// CẤU HÌNH CHUNG PBM - PHẬT BẢN MỆNH (V2)
// =========================================================================
const PBM_CONFIG = {
  BRAND_NAME: "PBM — Phật Bản Mệnh",
  BRAND_SHORT: "PBM",
  PRICE: 389000,
  PRICE_TEXT: "389.000đ",
  OLD_PRICE_TEXT: "790.000đ",
  HOTLINE: "09xx.xxx.xxx",

  // 1. Dán Facebook Pixel ID của bạn vào đây:
  PIXEL_ID: "YOUR_FACEBOOK_PIXEL_ID",

  // 2. Link Google Apps Script của bạn (đã điền sẵn):
  WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbyaz385SmCgF65dR9W18hGvklpvBXD8tvsvLsupWQKHlpmBl-qPGVh3p1Wsk8NYvAZX/exec"
};

// Bảng quy đổi giá trị 7 món (tăng cảm nhận độ hời trước Form)
const PBM_VALUE_ITEMS = [
  { name: "01 Mặt Phật Bản Mệnh Gàu Đồng Nguyên Khối (đúng tuổi)", price: "490.000đ", free: false },
  { name: "Tặng 01 mặt đá cùng vị Phật Bản Mệnh (đá tự nhiên)", price: "150.000đ", free: true },
  { name: "Tặng 01 vòng tay Tỳ Hưu bằng đá hộ thân", price: "150.000đ", free: true },
  { name: "Tặng 01 dây đeo hợp kim cao cấp + hộp nhung trang trọng", price: "90.000đ", free: true },
  { name: "Miễn phí giao hàng toàn quốc — Kiểm tra trước khi thanh toán", price: "Freeship", free: true },
  { name: "Bảo hành 1 đổi 1 nếu lỗi chế tác hoặc bong đá", price: "Cam kết", free: true },
  { name: "Hỗ trợ gửi trì chú bình an hàng tháng trên chùa", price: "Hữu duyên", free: true }
];

// =========================================================================
// CÁC CỤM ẢNH CHI TIẾT (HỖ TRỢ NHIỀU ẢNH 1:1 — CHỈ CẦN THÊM TÊN FILE VÀO MẢNG)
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
  },
  {
    title: "03. Tổng Hợp 8 Vị Phật Bản Mệnh & Dáng Đeo Thực Tế",
    desc: "Đủ 8 vị Phật độ mệnh cho 12 con giáp, đeo gọn đẹp trên mọi trang phục hằng ngày. Khi nhận hàng, bạn mở hộp kiểm tra đúng vị Phật theo tuổi rồi mới thanh toán.",
    images: [
      "assets/images/nen2.webp",
      "assets/images/nen4.webp",
      "assets/images/nen5.webp",
      "assets/images/nen3.webp"
    ]
  }
];

// Ảnh thật khách hàng / đóng gói hiển thị ngay trên Form (3 ô vuông 1:1)
const PBM_FEEDBACK_PHOTOS = [
  "assets/images/fb-1.webp",
  "assets/images/fb-2.webp",
  "assets/images/fb-3.webp"
];

// Dữ liệu 12 con giáp năm Đinh Mùi 2027
const ZODIAC_DATA = {
  "ty": {
    slug: "ty", name: "Tý", years: "1972, 1984, 1996, 2008",
    buddha: "Thiên Thủ Thiên Nhãn Bồ Tát",
    tag2027: "Hại Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-ty.webp",
    headline: "Tuổi Tý năm Đinh Mùi 2027: Lưu tâm cục diện Tương Hại",
    intro: "Bước sang năm Đinh Mùi 2027, người tuổi Tý gặp cục diện Tương Hại với Thái Tuế. Dù chăm chỉ và lanh lợi, nhưng năm nay dễ gặp cảm giác làm nhiều hưởng ít hoặc vướng hiểu lầm không đáng có.",
    warnings: [
      "Công việc dễ gặp sự đố kỵ, kế hoạch đang thuận dễ bị chững lại ở bước cuối.",
      "Tài lộc có dấu hiệu hao hụt nhỏ lẻ, nên thận trọng khi cho vay mượn hoặc đầu tư vội.",
      "Tâm trạng dễ lo âu, mất ngủ khi phải gánh vác nhiều áp lực gia đình và sự nghiệp."
    ],
    solution: "Thiên Thủ Thiên Nhãn Bồ Tát là vị Phật bản mệnh độ trì riêng cho người tuổi Tý — biểu tượng của lòng từ bi và sự soi sáng, giúp gia chủ giữ tâm tĩnh tại, nhận diện đúng người đúng việc."
  },
  "suu": {
    slug: "suu", name: "Sửu", years: "1973, 1985, 1997, 2009",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Xung Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-suu.webp",
    headline: "Tuổi Sửu năm Đinh Mùi 2027: Cục diện Xung Thái Tuế cần giữ tâm vững",
    intro: "Năm Đinh Mùi 2027 là năm Sửu – Mùi tương xung. Người tuổi Sửu vốn chịu thương chịu khó, nhưng năm nay dễ đối mặt với nhiều biến động bất ngờ trong công việc, di chuyển và các mối quan hệ.",
    warnings: [
      "Dễ có sự thay đổi về chỗ làm, hướng kinh doanh hoặc phát sinh khoản chi ngoài dự tính.",
      "Đi lại, giao tiếp cần giữ sự điềm tĩnh, tránh nóng nảy dẫn đến tranh cãi không đáng có.",
      "Sức khỏe và giấc ngủ dễ bị ảnh hưởng nếu ôm đồm quá nhiều lo toan một mình."
    ],
    solution: "Hư Không Tạng Bồ Tát là vị Phật bản mệnh hộ trì người tuổi Sửu — tượng trưng cho trí tuệ rộng lớn và kho tàng phúc đức, giúp gia chủ vững tay chèo trước biến động và giữ tài lộc bền vững."
  },
  "dan": {
    slug: "dan", name: "Dần", years: "1974, 1986, 1998, 2010",
    buddha: "Hư Không Tạng Bồ Tát",
    tag2027: "Cần giữ tài", tagMild: true,
    img: "assets/images/tuoi-suu.webp",
    headline: "Tuổi Dần năm Đinh Mùi 2027: Cơ hội đi kèm thử thách giữ lộc",
    intro: "Người tuổi Dần bước vào năm Đinh Mùi 2027 có nhiều cơ hội mở rộng công việc, nhưng cũng dễ rơi vào trạng thái chủ quan, tiêu hao năng lượng và tài chính nếu thiếu sự cân bằng.",
    warnings: [
      "Tiền bạc vào đều nhưng dễ ra nhanh do chi tiêu cảm tính hoặc đầu tư dàn trải.",
      "Tính cách thẳng thắn đôi khi vô tình làm phật ý đối tác, đồng nghiệp xung quanh.",
      "Cần chú ý cân bằng giữa công việc và nghỉ ngơi để tránh suy nhược."
    ],
    solution: "Mang theo mặt Phật Hư Không Tạng Bồ Tát bên mình như điểm tựa nhắc nhở sự điềm tĩnh, giúp người tuổi Dần khai mở trí tuệ sáng suốt, giữ chặt thành quả và thu hút quý nhân."
  },
  "mao": {
    slug: "mao", name: "Mão", years: "1975, 1987, 1999, 2011",
    buddha: "Văn Thù Bồ Tát",
    tag2027: "Lưu tâm thị phi", tagMild: true,
    img: "assets/images/tuoi-mao.webp",
    headline: "Tuổi Mão năm Đinh Mùi 2027: Giữ tâm sáng giữa nhiều biến chuyển",
    intro: "Năm 2027 mang lại cho người tuổi Mão nhiều mối quan hệ mới, đi kèm với đó là nguy cơ vướng vào chuyện thị phi, lời ra tiếng vào hoặc phân tâm khi đứng trước quyết định quan trọng.",
    warnings: [
      "Dễ bị cuốn vào những câu chuyện không thuộc về mình, ảnh hưởng uy tín cá nhân.",
      "Khi đứng trước ngã rẽ công việc hoặc tài chính, dễ do dự bỏ lỡ thời cơ tốt.",
      "Cần giữ tâm an hòa trong gia đạo, tránh để áp lực bên ngoài ảnh hưởng người thân."
    ],
    solution: "Văn Thù Bồ Tát là vị Phật bản mệnh của người tuổi Mão — biểu tượng của trí tuệ tối thượng, giúp gia chủ nhìn thấu bản chất sự việc, tránh xa thị phi và đưa ra quyết định sáng suốt."
  },
  "thin": {
    slug: "thin", name: "Thìn", years: "1976, 1988, 2000, 2012",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Đề phòng hao tài", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Tuổi Thìn năm Đinh Mùi 2027: Cẩn trọng từng bước để giữ vững vị thế",
    intro: "Bước sang năm Đinh Mùi 2027, người tuổi Thìn có nhiều hoài bão lớn nhưng dễ gặp cảm giác áp lực từ nhiều phía, đặc biệt trong quản lý dòng tiền và các kế hoạch hợp tác.",
    warnings: [
      "Cần rà soát kỹ giấy tờ, hợp đồng và các khoản chi lớn để tránh hao hụt ngoài ý muốn.",
      "Áp lực kỳ vọng cao dễ khiến tinh thần căng thẳng, khó giữ được sự nhẹ nhàng thường ngày.",
      "Tránh tin người quá vội trong các lời mời gọi lợi nhuận nhanh."
    ],
    solution: "Phổ Hiền Bồ Tát là vị Phật bản mệnh độ trì tuổi Thìn — biểu tượng của đức hạnh, sự bền bỉ và bình an, giúp gia chủ đi chậm mà chắc, hóa giải áp lực và tích tụ phúc lộc lâu dài."
  },
  "ty_ran": {
    slug: "ty_ran", name: "Tỵ", years: "1977, 1989, 2001, 2013",
    buddha: "Phổ Hiền Bồ Tát",
    tag2027: "Lưu tâm sức khỏe", tagMild: true,
    img: "assets/images/tuoi-thin.webp",
    headline: "Tuổi Tỵ năm Đinh Mùi 2027: An tâm dưỡng lực, tránh lo nghĩ quá độ",
    intro: "Người tuổi Tỵ vốn sâu sắc và cẩn trọng. Trong năm Đinh Mùi 2027, vận trình có nhiều việc phải xoay xở cùng lúc, dễ khiến gia chủ suy tư nhiều và hao tổn tinh thần.",
    warnings: [
      "Công việc có nhiều đầu mối phát sinh, dễ rơi vào cảnh bận rộn nhưng kết quả chưa như ý.",
      "Cần quan tâm hơn đến giấc ngủ, sức khỏe và sự bình ổn cảm xúc.",
      "Hạn chế đứng ra bảo lãnh tài chính để giữ sự an toàn cho bản thân."
    ],
    solution: "Thỉnh mặt Phật Phổ Hiền Bồ Tát bên mình giúp người tuổi Tỵ luôn có điểm tựa tinh thần vững vàng, giữ tâm an nhiên và thuận lợi hơn trong mọi dự định."
  },
  "ngo": {
    slug: "ngo", name: "Ngọ", years: "1978, 1990, 2002, 2014",
    buddha: "Đại Thế Chí Bồ Tát",
    tag2027: "Giữ tâm tĩnh", tagMild: true,
    img: "assets/images/tuoi-ngo.webp",
    headline: "Tuổi Ngọ năm Đinh Mùi 2027: Tiết chế nóng vội để đón vận sáng",
    intro: "Năm Đinh Mùi 2027 mở ra nhiều cánh cửa mới cho người tuổi Ngọ. Tuy nhiên, chính vì nhịp sống tăng nhanh nên gia chủ rất dễ nóng vội, thiếu kiên nhẫn ở những khâu then chốt.",
    warnings: [
      "Dễ đưa ra quyết định nhanh theo cảm xúc, dẫn đến sai sót nhỏ nhưng tốn công khắc phục.",
      "Đi lại, công tác nhiều nên cần giữ sự tập trung và bình tĩnh trên mọi chặng đường.",
      "Cần giữ sự khiêm nhường để duy trì hòa khí với cộng sự và khách hàng."
    ],
    solution: "Đại Thế Chí Bồ Tát là vị Phật bản mệnh của người tuổi Ngọ — dùng ánh sáng trí tuệ soi chiếu, giúp gia chủ tiết chế nóng nảy, giữ tâm sáng suốt và biến cơ hội thành tài lộc bền vững."
  },
  "mui": {
    slug: "mui", name: "Mùi", years: "1979, 1991, 2003, 2015",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Trực Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-mui.webp",
    headline: "Tuổi Mùi năm Đinh Mùi 2027: Năm bản mệnh Trực Thái Tuế cần lưu tâm",
    intro: "Năm Đinh Mùi 2027 là năm bản mệnh (Trực Thái Tuế) của người tuổi Mùi. Theo quan niệm cổ truyền, năm bản mệnh thường mang lại nhiều thử thách về tinh thần, công việc và các mối quan hệ.",
    warnings: [
      "Tâm trạng dễ bất an, nhạy cảm và chịu áp lực lớn hơn bình thường.",
      "Công việc, kinh doanh dễ gặp trở ngại bất ngờ đòi hỏi sự kiên trì gấp đôi.",
      "Cần thận trọng khi thay đổi lớn, giữ gìn sức khỏe và hạn chế tranh chấp."
    ],
    solution: "Đại Nhật Như Lai là vị Phật bản mệnh tối cao độ trì cho người tuổi Mùi — ánh sáng trí tuệ xua tan u ám, giúp gia chủ đi qua năm bản mệnh 2027 một cách nhẹ nhàng và vững tâm."
  },
  "than": {
    slug: "than", name: "Thân", years: "1980, 1992, 2004, 2016",
    buddha: "Đại Nhật Như Lai",
    tag2027: "Cẩn trọng hợp tác", tagMild: true,
    img: "assets/images/tuoi-mui.webp",
    headline: "Tuổi Thân năm Đinh Mùi 2027: Sáng suốt trong từng mối quan hệ",
    intro: "Người tuổi Thân thông minh, linh hoạt, nhưng bước vào năm 2027 dễ bị phân tán nguồn lực vào quá nhiều mục tiêu cùng lúc, dẫn đến mệt mỏi và kết quả chưa trọn vẹn.",
    warnings: [
      "Dễ gặp rắc rối nhỏ trong hợp tác nếu không thống nhất rõ ràng ngay từ đầu.",
      "Chi tiêu cho các mối quan hệ xã giao tăng cao, cần có kế hoạch dự phòng.",
      "Giữ tâm thế điềm đạm sẽ giúp bạn tránh được nhiều phiền muộn không đáng có."
    ],
    solution: "Đại Nhật Như Lai là vị Phật bản mệnh độ trì người tuổi Thân, mang lại nguồn năng lượng quang minh giúp gia chủ tập trung đúng hướng và giữ vững tài lộc."
  },
  "dau": {
    slug: "dau", name: "Dậu", years: "1981, 1993, 2005, 2017",
    buddha: "Bất Động Minh Vương",
    tag2027: "Giữ vững lập trường", tagMild: true,
    img: "assets/images/tuoi-dau.webp",
    headline: "Tuổi Dậu năm Đinh Mùi 2027: Vững tâm trước áp lực và cạnh tranh",
    intro: "Năm Đinh Mùi 2027 đặt người tuổi Dậu vào môi trường cạnh tranh rõ rệt hơn. Sự cầu toàn vốn có đôi khi khiến bạn tự tạo áp lực cho bản thân nếu mọi việc không diễn ra đúng kế hoạch.",
    warnings: [
      "Áp lực công việc và sự cạnh tranh dễ khiến tinh thần căng thẳng, dễ nổi nóng.",
      "Cần cẩn trọng lời nói nơi công sở hoặc khi thương lượng để tránh hiểu lầm.",
      "Nên ưu tiên sự an toàn tài chính thay vì mạo hiểm theo số đông."
    ],
    solution: "Bất Động Minh Vương là vị Phật bản mệnh hộ trì người tuổi Dậu — biểu tượng của ý chí kiên định không lay chuyển, giúp gia chủ giữ vững lập trường và bảo vệ thành quả."
  },
  "tuat": {
    slug: "tuat", name: "Tuất", years: "1982, 1994, 2006, 2018",
    buddha: "Phật A Di Đà",
    tag2027: "Hình Thái Tuế", tagMild: false,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Tuổi Tuất năm Đinh Mùi 2027: Cục diện Hình Thái Tuế cần sự điềm tĩnh",
    intro: "Trong năm Đinh Mùi 2027, người tuổi Tuất gặp cục diện Tương Hình với Thái Tuế. Dù sống chân thành và trách nhiệm, nhưng năm nay bạn dễ gặp cảm giác bị hiểu nhầm từ những chuyện nhỏ nhặt.",
    warnings: [
      "Dễ vướng rắc rối về giấy tờ, thủ tục hoặc lời nói bị diễn giải sai ý.",
      "Tài chính cần quản lý chặt chẽ, tránh cả nể mà chịu thiệt về mình.",
      "Cần giữ sự bao dung và bình tĩnh trong gia đình để mọi việc êm ấm."
    ],
    solution: "Phật A Di Đà là vị Phật bản mệnh độ trì người tuổi Tuất — biểu tượng của ánh sáng vô lượng và sự an lạc, giúp gia chủ giữ tâm thanh tịnh và đón nhận bình an."
  },
  "hoi": {
    slug: "hoi", name: "Hợi", years: "1983, 1995, 2007, 2019",
    buddha: "Phật A Di Đà",
    tag2027: "Lưu tâm tài lộc", tagMild: true,
    img: "assets/images/tuoi-tuat.webp",
    headline: "Tuổi Hợi năm Đinh Mùi 2027: Giữ sự tỉnh táo để bảo toàn phúc lộc",
    intro: "Người tuổi Hợi hiền hòa, sống tình cảm. Sang năm Đinh Mùi 2027, vận trình nhìn chung có nhiều điểm sáng nhưng vẫn cần đề phòng sự cả tin khiến hao hụt công sức và tiền bạc.",
    warnings: [
      "Dễ vì cả nể người quen mà nhận phần thiệt trong công việc hoặc tiền bạc.",
      "Cần chú ý sắp xếp thời gian nghỉ ngơi hợp lý, tránh thức khuya lo nghĩ.",
      "Giữ tâm thế chủ động và thận trọng sẽ giúp năm 2027 trôi qua nhẹ nhàng."
    ],
    solution: "Thỉnh mặt Phật A Di Đà bên mình giúp người tuổi Hợi tăng thêm sự sáng suốt, giữ tâm an nhiên tự tại và bình an cho cả gia đình."
  }
};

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
