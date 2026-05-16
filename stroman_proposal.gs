// ============================================================
// SEONGON x STRÖMAN - Proposal Script
// Presentation ID: 16c7uub25YhmV_xhZByyqnLIk8V6UR9bkgwsTQPO4f98
// Run: createStromanProposal()
// ============================================================

var PRES_ID = '16c7uub25YhmV_xhZByyqnLIk8V6UR9bkgwsTQPO4f98';

// Brand Colors
var GR_DARK  = '#1A5C2A';
var GR_MED   = '#2E7D32';
var TEAL     = '#26A69A';
var TEAL_LT  = '#B2DFDB';
var TEAL_BG  = '#E0F2F1';
var WHITE    = '#FFFFFF';
var DARK     = '#1A1A1A';
var GRAY     = '#757575';
var GRAY_LT  = '#F5F5F5';
var ORANGE   = '#E65100';
var BLUE_ACC = '#1565C0';

// Slide dimensions (pts, 16:9)
var W = 720, H = 405;

function createStromanProposal() {
  var pres = SlidesApp.openById(PRES_ID);

  // Clear all existing slides
  var existing = pres.getSlides();
  for (var i = existing.length - 1; i >= 0; i--) existing[i].remove();

  slide01_Cover(pres);
  slide02_TOC(pres);
  slide03_SEONGON(pres);
  slide04_SectionBrief(pres);
  slide05_BriefSummary(pres);
  slide06_Challenge(pres);
  slide07_SectionMarket(pres);
  slide08_Market(pres);
  slide09_InsightB2B(pres);
  slide10_InsightB2C(pres);
  slide11_SectionStrategy(pres);
  slide12_BigIdea(pres);
  slide13_Phasing(pres);
  slide14_SectionChannels(pres);
  slide15_MediaPlan(pres);
  slide16_FBStrategy(pres);
  slide17_FBTargeting(pres);
  slide18_FBContent(pres);
  slide19_FBFormats(pres);
  slide20_GGSearch(pres);
  slide21_GGKeywords(pres);
  slide22_GDN(pres);
  slide23_ContentCalendar(pres);
  slide24_SectionCreative(pres);
  slide25_CreativeOverview(pres);
  slide26_CreativeB2B(pres);
  slide27_CreativeB2C(pres);
  slide28_AdSpecs(pres);
  slide29_SectionKPI(pres);
  slide30_KPIOverview(pres);
  slide31_KPIChannel(pres);
  slide32_SectionBudget(pres);
  slide33_Budget(pres);
  slide34_Timeline(pres);
  slide35_ThankYou(pres);

  SpreadsheetApp.getUi && Logger.log('Done! 35 slides created.');
}

// ─── HELPERS ──────────────────────────────────────────────

function addSlide(pres) {
  return pres.appendSlide(SlidesApp.PredefinedLayout.BLANK);
}

function bg(slide, color) {
  slide.getBackground().setSolidFill(color);
}

function rect(slide, x, y, w, h, color, opacity) {
  var s = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, x, y, w, h);
  s.getFill().setSolidFill(color);
  s.getBorder().setTransparent();
  if (opacity !== undefined) s.setOpacity(opacity);
  return s;
}

function txt(slide, text, x, y, w, h, color, size, bold, align, italic, font) {
  var tb = slide.insertTextBox(text, x, y, w, h);
  var ts = tb.getText().getTextStyle();
  ts.setFontSize(size || 12).setForegroundColor(color || DARK).setFontFamily(font || 'Arial');
  if (bold) ts.setBold(true);
  if (italic) ts.setItalic(true);
  var ps = tb.getText().getParagraphStyle();
  if (align === 'C') ps.setParagraphAlignment(SlidesApp.ParagraphAlignment.CENTER);
  if (align === 'R') ps.setParagraphAlignment(SlidesApp.ParagraphAlignment.END);
  tb.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  return tb;
}

function sectionHeader(slide, num, title, subtitle) {
  bg(slide, GR_DARK);
  // Left decorative bar
  rect(slide, 0, 0, 8, H, TEAL);
  // Large number watermark
  var bigNum = slide.insertTextBox(num, 460, 80, 220, 180);
  bigNum.getText().getTextStyle().setFontSize(160).setBold(true).setForegroundColor(GR_MED).setFontFamily('Arial');
  bigNum.setOpacity(40);
  // Content
  rect(slide, 60, 150, 4, 80, TEAL);
  txt(slide, title, 80, 145, 400, 60, WHITE, 32, true, null, null, 'Arial');
  if (subtitle) txt(slide, subtitle, 80, 210, 400, 35, TEAL_LT, 14, false, null, null, 'Arial');
  // Bottom bar
  rect(slide, 0, H - 6, W, 6, TEAL);
}

function slideHeader(slide, title, sectionLabel) {
  rect(slide, 0, 0, W, 60, GR_DARK);
  if (sectionLabel) txt(slide, sectionLabel, 20, 8, 200, 18, TEAL_LT, 9, false, null, null, 'Arial');
  txt(slide, title, 20, 12, W - 120, 38, WHITE, 20, true, null, null, 'Arial');
  rect(slide, 0, 60, W, 3, TEAL);
  // Logo placeholder top-right
  rect(slide, W - 100, 10, 90, 40, GR_MED);
  txt(slide, 'STRÖMAN', W - 98, 15, 86, 28, WHITE, 9, true, 'C', null, 'Arial');
}

function card(slide, x, y, w, h, title, body, bgColor, titleColor, bodyColor) {
  rect(slide, x, y, w, h, bgColor || GRAY_LT);
  rect(slide, x, y, w, 4, titleColor || TEAL);
  txt(slide, title, x + 8, y + 10, w - 16, 24, titleColor || GR_DARK, 11, true, null, null, 'Arial');
  if (body) {
    var bodyTb = slide.insertTextBox(body, x + 8, y + 36, w - 16, h - 44);
    bodyTb.getText().getTextStyle().setFontSize(9).setForegroundColor(bodyColor || DARK).setFontFamily('Arial');
  }
}

function kpiBox(slide, x, y, w, h, value, label, color) {
  rect(slide, x, y, w, h, color || GR_DARK);
  txt(slide, value, x, y + 12, w, 36, WHITE, 22, true, 'C', null, 'Arial');
  txt(slide, label, x, y + 50, w, 22, TEAL_LT, 8, false, 'C', null, 'Arial');
}

// ─── SLIDES ──────────────────────────────────────────────

function slide01_Cover(pres) {
  var s = addSlide(pres);
  bg(s, '#0D3B1E');
  // Top accent
  rect(s, 0, 0, W, 6, TEAL);
  // Right decorative image area
  rect(s, 460, 0, 260, H, '#112D1A');
  rect(s, 460, 0, 4, H, TEAL);

  // Badge top-right
  rect(s, 490, 20, 130, 22, TEAL);
  txt(s, 'BẾN BI CHẤT ĐỨC', 492, 22, 126, 18, WHITE, 9, true, 'C');

  // Main content
  txt(s, 'PROPOSAL', 40, 60, 400, 50, TEAL_LT, 11, false, null, null, 'Arial');
  txt(s, 'CHIẾN DỊCH\nDIGITAL & SOCIAL', 40, 85, 400, 100, WHITE, 30, true, null, null, 'Arial');
  txt(s, 'RA MẮT ỐNG PP-R KHÁNG KHUẨN STRÖMAN', 40, 195, 400, 30, TEAL, 13, true, null, null, 'Arial');
  txt(s, '"Công nghệ Nano Bạc – Chuẩn sạch trong từng giọt nước"', 40, 230, 400, 28, TEAL_LT, 10, false, null, true, 'Arial');

  // Info bar
  rect(s, 40, 280, 380, 55, '#1A5C2A');
  rect(s, 40, 280, 4, 55, ORANGE);
  txt(s, 'Prepared by: SEONGON Digital Marketing Agency', 52, 288, 360, 18, WHITE, 9, true);
  txt(s, 'Client: Ống Nhựa Ströman (Tân Á Đại Thành)  |  Tháng 5/2026', 52, 305, 360, 16, TEAL_LT, 8);
  txt(s, 'Ngân sách: 370.000.000 VNĐ (chưa VAT)  |  Timeline: T5 – T7/2026', 52, 320, 360, 16, TEAL_LT, 8);

  // Right panel content
  txt(s, 'ỐNG PP-R\nKHÁNG KHUẨN', 480, 120, 200, 80, WHITE, 18, true, 'C');
  txt(s, 'CÔNG NGHỆ\nNANO BẠC', 480, 200, 200, 50, TEAL, 13, true, 'C');
  txt(s, 'LG PuroTec™  |  QUATEST3®', 480, 260, 200, 20, TEAL_LT, 8, false, 'C');

  // Bottom bar
  rect(s, 0, H - 5, W, 5, TEAL);
}

function slide02_TOC(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  rect(s, 0, 0, 8, H, GR_DARK);
  slideHeader(s, 'NỘI DUNG PROPOSAL', 'Overview');

  var items = [
    ['01', 'Giới thiệu SEONGON', GR_DARK],
    ['02', 'Thấu hiểu Brief & Thách thức', TEAL],
    ['03', 'Phân tích thị trường & Đối tượng', GR_DARK],
    ['04', 'Chiến lược & Big Idea', TEAL],
    ['05', 'Chiến thuật kênh: Facebook, Google Search, GDN', GR_DARK],
    ['06', 'Creative Direction & Ad Formats', TEAL],
    ['07', 'KPI, Ngân sách & Timeline', GR_DARK],
  ];

  for (var i = 0; i < items.length; i++) {
    var y = 78 + i * 46;
    rect(s, 20, y, 38, 32, items[i][2]);
    txt(s, items[i][0], 20, y + 6, 38, 20, WHITE, 12, true, 'C');
    txt(s, items[i][1], 68, y + 6, 420, 22, DARK, 13, false);
    rect(s, 20, y + 38, 500, 1, '#E0E0E0');
  }
  rect(s, 540, 70, 160, 280, TEAL_BG);
  txt(s, 'SEONGON\nx STRÖMAN', 540, 160, 160, 60, GR_DARK, 16, true, 'C');
  txt(s, '2026', 540, 225, 160, 40, TEAL, 28, true, 'C');
}

function slide03_SEONGON(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'GIỚI THIỆU SEONGON', 'Agency Profile');

  // Left column
  rect(s, 20, 75, 200, 290, GR_DARK);
  txt(s, 'SEONGON', 20, 100, 200, 40, WHITE, 22, true, 'C');
  txt(s, 'Digital Marketing\nAgency', 20, 145, 200, 40, TEAL_LT, 11, false, 'C');
  rect(s, 50, 195, 140, 2, TEAL);
  txt(s, '✦ Google Premier Partner\n✦ Meta Business Partner\n✦ 10+ năm kinh nghiệm\n✦ 500+ dự án thành công\n✦ Chuyên ngành B2B & FMCG', 30, 205, 170, 130, TEAL_LT, 9);

  // Stats
  var stats = [
    ['10+', 'Năm kinh nghiệm'],
    ['500+', 'Dự án'],
    ['50+', 'Nhân sự'],
    ['200+', 'Khách hàng'],
  ];
  for (var i = 0; i < stats.length; i++) {
    var x = 235 + i * 123;
    rect(s, x, 75, 110, 70, i % 2 === 0 ? TEAL_BG : GRAY_LT);
    rect(s, x, 75, 110, 4, i % 2 === 0 ? TEAL : GR_DARK);
    txt(s, stats[i][0], x, 88, 110, 30, i % 2 === 0 ? TEAL : GR_DARK, 22, true, 'C');
    txt(s, stats[i][1], x, 118, 110, 22, GRAY, 8, false, 'C');
  }

  // Services
  txt(s, 'DỊCH VỤ CHÍNH', 235, 160, 460, 22, GR_DARK, 11, true);
  var services = [
    ['Google Ads', 'Search, GDN, YouTube, Shopping'],
    ['Facebook Ads', 'Feed, Reels, Story, Messenger'],
    ['Content Strategy', 'Social content, Copywriting, Creative'],
    ['Data & Analytics', 'Tracking, Reporting, Optimization'],
  ];
  for (var j = 0; j < services.length; j++) {
    var sx = 235 + (j % 2) * 235, sy = 185 + Math.floor(j / 2) * 85;
    card(s, sx, sy, 220, 78, services[j][0], services[j][1], GRAY_LT, GR_DARK, GRAY);
  }

  // Bottom clients
  rect(s, 20, 370, 680, 22, TEAL_BG);
  txt(s, 'Một số khách hàng tiêu biểu: Tân Á Đại Thành | Sơn Hà | Vicostone | FPT | Viettel | Techcombank | Vingroup', 25, 373, 670, 16, GR_DARK, 8, false, 'C');
}

function slide04_SectionBrief(pres) {
  var s = addSlide(pres);
  sectionHeader(s, '01', 'THẤU HIỂU BRIEF', 'Phân tích yêu cầu & Thách thức chiến dịch');
}

function slide05_BriefSummary(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'TÓM TẮT BRIEF', 'Brief Understanding');

  var items = [
    ['MỤC TIÊU', GR_DARK, '• Ra mắt Ống PP-R 2 lớp Kháng Khuẩn Nano Bạc\n• Tăng nhận diện thương hiệu công nghệ kháng khuẩn\n• Đạt doanh thu mục tiêu 2026\n• Thu hút lead B2B từ đại lý & nhà thầu'],
    ['SẢN PHẨM', TEAL, '• Ống PP-R 2 lớp Kháng Khuẩn Ströman\n• Công nghệ Nano Bạc LG PuroTec™\n• Loại bỏ 99% vi khuẩn, tuổi thọ >50 năm\n• Chứng nhận QUATEST3, chuẩn ISO 9001:2015'],
    ['NGÂN SÁCH', ORANGE, '• Tổng: 370.000.000 VNĐ (chưa VAT)\n• Google Search: 100.000.000 VNĐ\n• GDN Display: 150.000.000 VNĐ\n• Facebook Ads: 120.000.000 VNĐ'],
    ['TIMELINE', GR_MED, '• Triển khai: Tháng 5 – 7/2026\n• Deadline proposal: 12/5/2026\n• Trình bày: 15/5/2026\n• Chốt NCC: 20/5/2026'],
  ];

  for (var i = 0; i < 4; i++) {
    var x = 15 + (i % 2) * 350, y = 75 + Math.floor(i / 2) * 155;
    rect(s, x, y, 335, 148, GRAY_LT);
    rect(s, x, y, 335, 5, items[i][1]);
    rect(s, x, y, 5, 148, items[i][1]);
    txt(s, items[i][0], x + 12, y + 10, 320, 22, items[i][1], 12, true);
    var bodyTb = s.insertTextBox(items[i][2], x + 12, y + 36, 315, 106);
    bodyTb.getText().getTextStyle().setFontSize(9.5).setForegroundColor(DARK).setFontFamily('Arial');
  }
}

function slide06_Challenge(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'THÁCH THỨC & CƠ HỘI', 'Brief Understanding');

  txt(s, 'THÁCH THỨC', 20, 75, 330, 22, '#C62828', 13, true);
  var challenges = [
    'Sản phẩm mới, thị trường chưa quen khái niệm "ống kháng khuẩn"',
    'Ngành vật liệu xây dựng: B2B quyết định mua qua kênh offline là chính',
    'Cạnh tranh từ ống PP-R thông thường giá rẻ đã có mặt lâu trên thị trường',
    'Cần truyền đạt công nghệ phức tạp (Nano Bạc) một cách dễ hiểu',
  ];
  for (var i = 0; i < challenges.length; i++) {
    rect(s, 20, 102 + i * 42, 320, 36, '#FFEBEE');
    rect(s, 20, 102 + i * 42, 4, 36, '#C62828');
    txt(s, challenges[i], 30, 108 + i * 42, 306, 24, DARK, 9);
  }

  txt(s, 'CƠ HỘI', 370, 75, 330, 22, TEAL, 13, true);
  var opps = [
    'Xu hướng tiêu dùng: người dùng ngày càng quan tâm nước sạch & sức khỏe',
    'Thị trường xây dựng hồi phục 2026 – cầu ống dẫn nước tăng mạnh',
    'Ströman là thương hiệu Đức DUY NHẤT tại VN – lợi thế khác biệt rõ ràng',
    'Big campaign 2025 đã tạo nền tảng nhận diện: CTR 2.82%, VTR 70.76%',
  ];
  for (var j = 0; j < opps.length; j++) {
    rect(s, 370, 102 + j * 42, 330, 36, TEAL_BG);
    rect(s, 370, 102 + j * 42, 4, 36, TEAL);
    txt(s, opps[j], 380, 108 + j * 42, 316, 24, DARK, 9);
  }

  // Key insight
  rect(s, 20, 278, 680, 50, GR_DARK);
  txt(s, '💡 KEY INSIGHT: Người dùng Việt lo ngại chất lượng nước trong đường ống nhưng chưa biết giải pháp "chủ động". Ströman lấp đầy khoảng trống này.', 30, 285, 660, 36, WHITE, 9.5, false, null, null, 'Arial');

  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide07_SectionMarket(pres) {
  var s = addSlide(pres);
  sectionHeader(s, '02', 'PHÂN TÍCH THỊ TRƯỜNG & ĐỐI TƯỢNG', 'Market Analysis & Target Audience Insights');
}

function slide08_Market(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'THỊ TRƯỜNG ỐNG NHỰA VIỆT NAM', 'Market Analysis');

  var stats = [
    ['15.000\ntỷ VNĐ', 'Quy mô thị trường\nống nhựa VN 2025', TEAL],
    ['12-15%', 'Tăng trưởng ngành\nVLXD 2026 (dự báo)', GR_DARK],
    ['70%', 'Thị phần PP-R\ntrong hệ thống nước nóng', TEAL],
    ['#1', 'Ströman – Thị phần\nbồn nhựa & ống kỹ thuật', GR_DARK],
  ];

  for (var i = 0; i < 4; i++) {
    var x = 18 + i * 175;
    rect(s, x, 75, 162, 90, stats[i][2]);
    txt(s, stats[i][0], x, 82, 162, 48, WHITE, 18, true, 'C');
    txt(s, stats[i][1], x, 132, 162, 28, TEAL_LT, 8, false, 'C');
  }

  // Drivers
  txt(s, 'XU HƯỚNG THÚC ĐẨY NHU CẦU', 18, 178, 400, 20, GR_DARK, 11, true);
  var drivers = [
    ['🏗️ Bùng nổ dự án BĐS', 'Hàng trăm dự án chung cư, KCN mới 2026 tại phía Bắc'],
    ['🏥 Tiêu chuẩn vệ sinh', 'Bệnh viện, trường học yêu cầu ống đạt chuẩn y tế'],
    ['💧 Nước sạch & sức khoẻ', 'Consumer ngày càng quan tâm an toàn nguồn nước sinh hoạt'],
    ['🔧 Thợ lành nghề tăng', 'Số thợ hàn nhiệt, thợ cơ điện chuyên nghiệp tăng mạnh'],
  ];
  for (var j = 0; j < 4; j++) {
    var dx = 18 + (j % 2) * 350, dy = 202 + Math.floor(j / 2) * 80;
    rect(s, dx, dy, 335, 72, GRAY_LT);
    rect(s, dx, dy, 335, 4, j % 2 === 0 ? TEAL : GR_DARK);
    txt(s, drivers[j][0], dx + 8, dy + 10, 320, 20, j % 2 === 0 ? TEAL : GR_DARK, 10, true);
    txt(s, drivers[j][1], dx + 8, dy + 32, 320, 32, DARK, 9);
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide09_InsightB2B(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'INSIGHT KHÁCH HÀNG B2B', 'Target Audience');

  rect(s, 20, 70, 680, 28, GR_DARK);
  txt(s, 'ĐỐI TƯỢNG B2B: Nhà thầu xây dựng | Nhà phân phối VLXD | Chủ đầu tư dự án | Bệnh viện, trường học', 25, 75, 670, 18, WHITE, 9, false, 'C');

  var cols = [
    {title:'PAIN POINTS', color:'#C62828', bgColor:'#FFEBEE',
     items:['Lo ống kém chất lượng → rủi ro bảo hành công trình', 'Khó phân biệt ống thật/giả, hàng nhái tràn lan', 'Chủ đầu tư yêu cầu chứng nhận quốc tế', 'Chi phí thay thế ống sau 5-10 năm rất lớn']},
    {title:'NEEDS & MOTIVATIONS', color:TEAL, bgColor:TEAL_BG,
     items:['Ống đạt chuẩn quốc tế (ISO, DIN) để thuyết phục CĐT', 'Vật liệu lâu bền, giảm bảo hành dài hạn', 'Hỗ trợ kỹ thuật & đào tạo từ nhà sản xuất', 'Chính sách đại lý, chiết khấu cạnh tranh']},
    {title:'DIGITAL BEHAVIOR', color:GR_DARK, bgColor:GRAY_LT,
     items:['Google: tìm "ống PP-R chính hãng", "nhà thầu ống nhựa Đức"', 'Facebook: theo dõi group thầu xây dựng, VLXD', 'Zalo: kênh chính liên hệ nhà cung cấp', 'YouTube: xem video hướng dẫn lắp đặt, review sản phẩm']},
  ];

  for (var i = 0; i < 3; i++) {
    var x = 20 + i * 233, col = cols[i];
    rect(s, x, 106, 222, 258, col.bgColor);
    rect(s, x, 106, 222, 5, col.color);
    txt(s, col.title, x + 6, 116, 210, 20, col.color, 10, true);
    for (var j = 0; j < col.items.length; j++) {
      txt(s, '• ' + col.items[j], x + 6, 142 + j * 52, 210, 44, DARK, 8.5);
    }
  }

  rect(s, 20, 370, 680, 26, GR_DARK);
  txt(s, '📍 GEO TARGET: TP. Hà Nội, Bắc Giang, Bắc Ninh, Hưng Yên, Vĩnh Phúc, Hà Nam, Thái Bình, Hải Dương, Thanh Hoá, Nghệ An', 25, 375, 670, 16, TEAL_LT, 8.5, false, 'C');
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide10_InsightB2C(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'INSIGHT KHÁCH HÀNG B2C & KOL', 'Target Audience');

  // B2C section
  rect(s, 20, 70, 440, 20, TEAL);
  txt(s, 'B2C: Thợ thi công, Chủ nhà, Hộ gia đình quan tâm sức khoẻ (30-54 tuổi, thu nhập Khá-Cao)', 22, 72, 436, 16, WHITE, 8.5, false, 'C');

  var b2cCols = [
    {title:'PAIN POINTS', color:'#C62828', items:['Không biết chọn ống loại nào an toàn cho nước sinh hoạt', 'Sợ ống cũ tích tụ cặn, vi khuẩn gây bệnh', 'Thợ thường tự chọn ống → chủ nhà không kiểm soát được']},
    {title:'MOTIVATIONS', color:TEAL, items:['Bảo vệ sức khoẻ gia đình, đặc biệt trẻ em', 'Chọn ống bền, không phải sửa thường xuyên', '"Smart home" – muốn vật liệu có công nghệ hiện đại']},
    {title:'DIGITAL BEHAVIOR', color:GR_DARK, items:['Search: "ống nước nóng lạnh tốt nhất", "ống PP-R có kháng khuẩn không"', 'Facebook: xem content về sức khoẻ, nhà ở, review sản phẩm', 'TikTok: video mẹo xây nhà, review VLXD']},
  ];

  for (var i = 0; i < 3; i++) {
    var x = 20 + i * 148, col = b2cCols[i];
    rect(s, x, 96, 140, 155, GRAY_LT);
    rect(s, x, 96, 140, 4, col.color);
    txt(s, col.title, x + 5, 105, 130, 18, col.color, 9, true);
    for (var j = 0; j < col.items.length; j++) {
      txt(s, '• ' + col.items[j], x + 5, 128 + j * 38, 130, 34, DARK, 8);
    }
  }

  // KOL section
  rect(s, 480, 70, 220, 185, GR_DARK);
  rect(s, 480, 70, 220, 5, TEAL);
  txt(s, 'KOLs / CHUYÊN GIA', 486, 82, 208, 18, WHITE, 10, true, 'C');
  var kols = ['• Kiến trúc sư / Kỹ sư xây dựng', '• Chuyên gia vật liệu xây dựng', '• Thợ hàn nhiệt / Thợ cơ điện KOL', '• YouTuber review nhà & nội thất'];
  for (var k = 0; k < kols.length; k++) {
    txt(s, kols[k], 488, 106 + k * 36, 208, 28, TEAL_LT, 8.5);
  }

  // Remarketing note
  rect(s, 20, 260, 680, 45, TEAL_BG);
  rect(s, 20, 260, 5, 45, TEAL);
  txt(s, 'REMARKETING: Tệp website visitor Ströman | Lookalike từ fanpage | Custom audience: đã xem video 50%+ | Tệp đang tìm mua nhà / hoàn thiện nhà', 30, 267, 665, 30, GR_DARK, 9);

  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide11_SectionStrategy(pres) {
  var s = addSlide(pres);
  sectionHeader(s, '03', 'CHIẾN LƯỢC & BIG IDEA', 'Campaign Strategy & Creative Concept');
}

function slide12_BigIdea(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'BIG IDEA & CONCEPT CHIẾN DỊCH', 'Campaign Strategy');

  // Big Idea box
  rect(s, 20, 70, 680, 100, GR_DARK);
  rect(s, 20, 70, 680, 6, TEAL);
  txt(s, 'BIG IDEA', 30, 80, 660, 18, TEAL, 11, true, 'C');
  txt(s, '"Chủ động bảo vệ nước sạch từ trong đường ống"', 30, 103, 660, 36, WHITE, 20, true, 'C');
  txt(s, 'Ống PP-R 2 lớp Kháng Khuẩn Ströman – Công nghệ Nano Bạc LG PuroTec™', 30, 143, 660, 20, TEAL_LT, 10, false, 'C');

  // Taglines
  var tags = [
    {label:'LỢI ÍCH LÝ TÍNH', tag:'"Công nghệ Nano Bạc – chuẩn sạch trong từng giọt nước"', color:TEAL},
    {label:'LỢI ÍCH CẢM TÍNH', tag:'"Chủ động" bảo vệ sức khoẻ gia đình từ trong đường ống', color:GR_DARK},
  ];
  for (var i = 0; i < 2; i++) {
    var x = 20 + i * 345;
    rect(s, x, 180, 335, 70, i === 0 ? TEAL_BG : GRAY_LT);
    rect(s, x, 180, 335, 4, tags[i].color);
    txt(s, tags[i].label, x + 8, 190, 320, 18, tags[i].color, 9, true);
    txt(s, tags[i].tag, x + 8, 210, 320, 36, DARK, 10, false, null, true);
  }

  // RTB
  txt(s, 'REASON TO BELIEVE', 20, 262, 200, 18, GR_DARK, 11, true);
  var rtbs = ['Công nghệ Nano Bạc tạo lớp kháng khuẩn vĩnh viễn trong thành ống', 'Chứng nhận LG PuroTec™ – đối tác công nghệ hàng đầu thế giới', 'Kiểm nghiệm độc lập bởi QUATEST3 (Việt Nam)', 'Tuổi thọ >50 năm, chịu nhiệt 95°C, chịu áp suất cao'];
  for (var j = 0; j < 4; j++) {
    rect(s, 20 + (j % 2) * 350, 285 + Math.floor(j / 2) * 35, 340, 28, j % 2 === 0 ? TEAL_BG : GRAY_LT);
    txt(s, '✔ ' + rtbs[j], 28 + (j % 2) * 350, 290 + Math.floor(j / 2) * 35, 328, 20, DARK, 8.5);
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide13_Phasing(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'KẾ HOẠCH PHÂN KỲ CHIẾN DỊCH', 'Campaign Phasing');

  var phases = [
    {name:'PHASE 1\nPRE-LAUNCHING', period:'Tháng 5/2026\n(Tuần 1-2)', color:GR_DARK,
     goal:'Tạo TẨY MÃO về công nghệ kháng khuẩn trong ống nước',
     activities:['Teaser content: "Bạn có biết vi khuẩn sống trong ống nước?"', 'Educational posts: Công nghệ Nano Bạc là gì?', 'GDN awareness – banner topo, phủ rộng', 'Facebook: Video 15s giới thiệu công nghệ']},
    {name:'PHASE 2\nLAUNCHING', period:'Tháng 5-6/2026\n(Tuần 3-6)', color:TEAL,
     goal:'Ra mắt sản phẩm, tối đa REACH & ENGAGEMENT',
     activities:['Key visual launch: "Ống PP-R 2 lớp Kháng Khuẩn"', 'Google Search Ads bắt đầu chạy full force', 'Facebook: Mix content pillars (Kiến thức + Tạo niềm tin)', 'Remarketing người đã xem video Phase 1']},
    {name:'PHASE 3\nBOOMING', period:'Tháng 6-7/2026\n(Tuần 7-12)', color:ORANGE,
     goal:'Thúc đẩy CONVERSION & thu hút Lead B2B',
     activities:['Performance content: Testimonial thợ, chủ nhà', 'Retargeting toàn bộ tệp warm audience', 'Search Ads: từ khoá mua hàng (buy intent)', 'Lead gen cho đại lý & nhà thầu']},
  ];

  for (var i = 0; i < 3; i++) {
    var x = 15 + i * 235, ph = phases[i];
    rect(s, x, 70, 225, 300, '#F8F8F8');
    rect(s, x, 70, 225, 6, ph.color);
    rect(s, x, 70, 6, 300, ph.color);
    txt(s, ph.name, x + 10, 80, 210, 40, ph.color, 11, true);
    txt(s, ph.period, x + 10, 122, 210, 28, GRAY, 8.5, false, null, true);
    rect(s, x + 10, 152, 205, 1, '#E0E0E0');
    txt(s, ph.goal, x + 10, 158, 210, 32, DARK, 8.5, false, null, false);
    rect(s, x + 10, 193, 205, 1, '#E0E0E0');
    txt(s, 'Hoạt động chính:', x + 10, 198, 210, 18, ph.color, 8.5, true);
    for (var j = 0; j < ph.activities.length; j++) {
      txt(s, '• ' + ph.activities[j], x + 10, 218 + j * 34, 210, 28, DARK, 8);
    }
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide14_SectionChannels(pres) {
  var s = addSlide(pres);
  sectionHeader(s, '04', 'CHIẾN THUẬT KÊNH', 'Facebook Ads | Google Search Ads | GDN Display');
}

function slide15_MediaPlan(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'MEDIA PLAN TỔNG QUAN', 'Channel Strategy');

  // Budget visual
  var channels = [
    {name:'GDN Display\n& Remarketing', budget:'150 triệu', pct:'40%', color:TEAL, x:20},
    {name:'Facebook Ads\nInc. Content', budget:'120 triệu', pct:'33%', color:GR_DARK, x:253},
    {name:'Google\nSearch Ads', budget:'100 triệu', pct:'27%', color:ORANGE, x:486},
  ];
  for (var i = 0; i < 3; i++) {
    var ch = channels[i];
    rect(s, ch.x, 70, 220, 140, ch.color);
    txt(s, ch.pct, ch.x, 78, 220, 60, WHITE, 40, true, 'C');
    txt(s, ch.budget, ch.x, 135, 220, 25, WHITE, 13, true, 'C');
    txt(s, ch.name, ch.x, 160, 220, 42, TEAL_LT, 9, false, 'C');
  }

  txt(s, 'TỔNG NGÂN SÁCH: 370.000.000 VNĐ (chưa VAT)  |  VAT: +10%', 20, 218, 680, 20, GR_DARK, 10, true, 'C');

  // Role of each channel
  var roles = [
    {ch:'GDN DISPLAY', role:'Phủ sóng rộng >2 triệu website. Awareness + Remarketing. Tiếp cận 90% người dùng internet. Định dạng: banner tĩnh, responsive, animated.', color:TEAL},
    {ch:'FACEBOOK ADS', role:'Social engagement, education content, viral. Target B2C & B2B. Định dạng: Image, Carousel, Video 6s-30s, Reels, Story, Lead Gen.', color:GR_DARK},
    {ch:'GOOGLE SEARCH', role:'Bắt đúng intent mua hàng. B2B: nhà thầu tìm ống PP-R. B2C: chủ nhà tìm ống nước nóng, kháng khuẩn. Từ khoá: 50+ keywords.', color:ORANGE},
  ];
  for (var j = 0; j < 3; j++) {
    rect(s, 20 + j * 234, 242, 222, 100, GRAY_LT);
    rect(s, 20 + j * 234, 242, 222, 4, roles[j].color);
    txt(s, roles[j].ch, 28 + j * 234, 252, 206, 18, roles[j].color, 9.5, true);
    txt(s, roles[j].role, 28 + j * 234, 272, 206, 64, DARK, 8.5);
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide16_FBStrategy(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'FACEBOOK ADS – CHIẾN LƯỢC TỔNG THỂ', 'Channel: Facebook | 120 triệu VNĐ');

  rect(s, 20, 68, 680, 24, GR_DARK);
  txt(s, 'Ngân sách: 120.000.000 VNĐ  |  Geo: Hà Nội, 12 tỉnh Miền Bắc & Bắc Miền Trung  |  Duration: T5-T7/2026', 22, 72, 676, 16, WHITE, 8.5, false, 'C');

  var objectives = [
    {obj:'AWARENESS', desc:'Nhận diện sản phẩm ống PP-R 2 lớp Kháng Khuẩn Ströman mới ra mắt', color:TEAL},
    {obj:'ENGAGEMENT', desc:'Giáo dục khách hàng về công nghệ Nano Bạc, tạo tương tác & viral', color:GR_DARK},
    {obj:'TRAFFIC', desc:'Dẫn traffic chất lượng về website Ströman & landing page sản phẩm', color:ORANGE},
    {obj:'LEAD GEN', desc:'Thu hút Lead từ nhà thầu, đại lý thông qua Lead Form', color:BLUE_ACC},
  ];
  txt(s, 'MỤC TIÊU FACEBOOK ADS', 20, 100, 300, 20, GR_DARK, 11, true);
  for (var i = 0; i < 4; i++) {
    rect(s, 20 + i * 170, 124, 162, 72, GRAY_LT);
    rect(s, 20 + i * 170, 124, 162, 5, objectives[i].color);
    txt(s, objectives[i].obj, 28 + i * 170, 134, 146, 18, objectives[i].color, 9, true);
    txt(s, objectives[i].desc, 28 + i * 170, 154, 146, 38, DARK, 8);
  }

  // Phase budget split
  txt(s, 'PHÂN BỔ NGÂN SÁCH THEO PHASE', 20, 208, 300, 20, GR_DARK, 11, true);
  var phases = [
    ['Phase 1 – Pre-launch', 'T5/2026 (Tuần 1-2)', '25.000.000', TEAL],
    ['Phase 2 – Launching', 'T5-6/2026 (Tuần 3-6)', '55.000.000', GR_DARK],
    ['Phase 3 – Booming', 'T6-7/2026 (Tuần 7-12)', '40.000.000', ORANGE],
  ];
  for (var j = 0; j < 3; j++) {
    var py = 230 + j * 42;
    rect(s, 20, py, 680, 36, j % 2 === 0 ? GRAY_LT : TEAL_BG);
    rect(s, 20, py, 6, 36, phases[j][3]);
    txt(s, phases[j][0], 34, py + 8, 200, 20, DARK, 9.5, true);
    txt(s, phases[j][1], 240, py + 8, 200, 20, GRAY, 9);
    txt(s, phases[j][2] + ' VNĐ', 500, py + 8, 195, 20, phases[j][3], 10, true, 'R');
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide17_FBTargeting(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'FACEBOOK ADS – NHẮM CHỌN ĐỐI TƯỢNG', 'Channel: Facebook');

  var segs = [
    {name:'NHÓM B2C – CHỦ NHÀ & GIA ĐÌNH', color:TEAL, items:[
      'Tuổi: 30-54  |  Giới tính: Nam & Nữ',
      'Thu nhập: Khá đến Cao, đã lập gia đình',
      'Sở thích: Xây dựng, sửa nhà, nội thất, sức khoẻ, nước sạch',
      'Hành vi: Đang tìm mua/hoàn thiện nhà, quan tâm thiết bị gia đình',
      'Lookalike từ: website visitor Ströman, fanpage followers'
    ]},
    {name:'NHÓM B2B – NHÀTHẦU & PHÂN PHỐI', color:GR_DARK, items:[
      'Job title: Kỹ sư xây dựng, Nhà thầu, Quản lý dự án',
      'Sở thích: Vật liệu xây dựng, đấu thầu, xây dựng công nghiệp',
      'Nhóm: Group thầu xây dựng, VLXD miền Bắc',
      'Behaviour: Dùng thiết bị phần mềm kỹ thuật, thường xuyên đi công tác',
      'Custom: Tệp CRM khách hàng hiện hữu, Lookalike NCC'
    ]},
  ];

  for (var i = 0; i < 2; i++) {
    var x = 20 + i * 350, seg = segs[i];
    rect(s, x, 70, 335, 220, GRAY_LT);
    rect(s, x, 70, 335, 5, seg.color);
    txt(s, seg.name, x + 8, 80, 320, 22, seg.color, 10, true);
    for (var j = 0; j < seg.items.length; j++) {
      txt(s, '✔ ' + seg.items[j], x + 8, 108 + j * 35, 320, 28, DARK, 8.5);
    }
  }

  // Remarketing
  rect(s, 20, 300, 680, 70, GR_DARK);
  rect(s, 20, 300, 680, 5, TEAL);
  txt(s, 'CHIẾN LƯỢC REMARKETING', 30, 310, 660, 18, TEAL, 10, true, 'C');
  var rmks = ['Xem video >50%', 'Click link website', 'Tương tác fanpage', 'Lookalike tệp warm'];
  for (var k = 0; k < 4; k++) {
    rect(s, 28 + k * 169, 332, 158, 30, GR_MED);
    txt(s, rmks[k], 28 + k * 169, 338, 158, 18, WHITE, 8.5, false, 'C');
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide18_FBContent(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'FACEBOOK ADS – CONTENT PILLARS', 'Channel: Facebook');

  var pillars = [
    {num:'30%', name:'KIẾN THỨC\n(Educational)', color:TEAL,
     topics:['Vi khuẩn "ẩn mình" trong đường ống nước nhà bạn?', 'Giải mã cấu tạo ống PP-R 2 lớp', 'Công nghệ Nano Bạc là gì? Hoạt động ra sao?', 'Khác biệt giữa ống PP-R thường và kháng khuẩn']},
    {num:'25%', name:'TẠO NIỀM TIN\n(Trust)', color:GR_DARK,
     topics:['Chứng nhận LG PuroTec™ & QUATEST3', 'Quy trình sản xuất chuẩn Đức', 'Dự án thực tế đã dùng Ströman PP-R KK', 'Review từ thợ lành nghề uy tín']},
    {num:'30%', name:'GÓC THỢ & CHỦ NHÀ\n(Engagement)', color:ORANGE,
     topics:['Những sai lầm khi chọn ống nước cho nhà mới', 'Mẹo thi công ống PP-R đúng kỹ thuật', 'Câu chuyện: Chi phí sửa ống kém chất lượng', 'Minigame – nhận quà Ströman']},
    {num:'15%', name:'HỖ TRỢ BÁN HÀNG\n(Sales)', color:BLUE_ACC,
     topics:['Danh sách đại lý Ströman toàn quốc', 'App thầu thợ Ströman', 'Bảng giá & catalogue mới nhất', 'Ưu đãi đặc biệt tháng ra mắt']},
  ];

  for (var i = 0; i < 4; i++) {
    var x = 15 + i * 178, p = pillars[i];
    rect(s, x, 68, 170, 290, GRAY_LT);
    rect(s, x, 68, 170, 5, p.color);
    rect(s, x, 68, 170, 55, p.color);
    txt(s, p.num, x, 72, 170, 32, WHITE, 20, true, 'C');
    txt(s, p.name, x, 100, 170, 26, WHITE, 8, false, 'C');
    txt(s, 'Chủ đề đề xuất:', x + 6, 130, 158, 16, p.color, 8.5, true);
    for (var j = 0; j < p.topics.length; j++) {
      txt(s, '• ' + p.topics[j], x + 6, 150 + j * 50, 158, 42, DARK, 8);
    }
  }

  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide19_FBFormats(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'FACEBOOK ADS – ĐỊNH DẠNG QUẢNG CÁO', 'Channel: Facebook');

  var formats = [
    {name:'IMAGE ADS', icon:'🖼️', specs:'1200x628px (Feed)\n1080x1080px (Square)', use:'Educational posts,\nproduct showcase, event', color:TEAL},
    {name:'VIDEO 6s', icon:'⚡', specs:'16:9 hoặc 9:16\nMp4, tối thiểu 720p', use:'Pre-roll awareness,\nteaser launch', color:GR_DARK},
    {name:'VIDEO 15-30s', icon:'🎬', specs:'1080x1920px (Reels)\n1280x720px (In-feed)', use:'Brand story, product demo,\ntestimonial', color:ORANGE},
    {name:'CAROUSEL', icon:'🎠', specs:'1080x1080px/card\nTối đa 10 cards', use:'5 tính năng ống KK,\ndự án thực tế', color:BLUE_ACC},
    {name:'LEAD FORM', icon:'📋', specs:'Instant Form\nMobile-optimized', use:'Thu thập Lead B2B:\nTên, SĐT, loại dự án', color:GR_DARK},
    {name:'STORY/REELS', icon:'📱', specs:'9:16  |  1080x1920px\nDưới 60 giây', use:'Viral content, Trending,\nHậu trường sản xuất', color:TEAL},
  ];

  for (var i = 0; i < 6; i++) {
    var x = 15 + (i % 3) * 237, y = 70 + Math.floor(i / 2) * 155, f = formats[i];
    rect(s, x, y, 226, 145, GRAY_LT);
    rect(s, x, y, 226, 5, f.color);
    txt(s, f.icon + ' ' + f.name, x + 8, y + 12, 210, 22, f.color, 11, true);
    rect(s, x + 8, y + 36, 210, 1, '#E0E0E0');
    txt(s, 'SPECS:\n' + f.specs, x + 8, y + 42, 210, 40, GRAY, 8);
    rect(s, x + 8, y + 82, 210, 1, '#E0E0E0');
    txt(s, 'Dùng cho:\n' + f.use, x + 8, y + 88, 210, 40, DARK, 8.5);
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide20_GGSearch(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'GOOGLE SEARCH ADS – CHIẾN LƯỢC', 'Channel: Google Search | 100 triệu VNĐ');

  rect(s, 20, 68, 680, 22, GR_DARK);
  txt(s, 'Ngân sách: 100.000.000 VNĐ  |  Bắt đúng intent mua hàng  |  B2B & B2C  |  T5 – T7/2026', 22, 71, 676, 16, WHITE, 8.5, false, 'C');

  // Why Search
  txt(s, 'TẠI SAO GOOGLE SEARCH ADS?', 20, 98, 400, 20, GR_DARK, 11, true);
  var whys = [
    'Phần lớn quyết định mua VLXD bắt đầu từ tìm kiếm Google',
    'CTR ngành xây dựng trung bình 2-5%, Search Ads chiếm top 4 vị trí',
    'B2B: nhà thầu tìm "ống PP-R dự án", "ống nhựa Đức chính hãng"',
    'B2C: chủ nhà tìm "ống nước nóng tốt nhất", "ống kháng khuẩn giá bao nhiêu"',
  ];
  for (var i = 0; i < 4; i++) {
    rect(s, 20, 122 + i * 30, 440, 24, i % 2 === 0 ? TEAL_BG : GRAY_LT);
    rect(s, 20, 122 + i * 30, 4, 24, TEAL);
    txt(s, whys[i], 30, 126 + i * 30, 428, 16, DARK, 8.5);
  }

  // Targeting
  rect(s, 480, 98, 220, 170, GR_DARK);
  rect(s, 480, 98, 220, 5, TEAL);
  txt(s, 'CẤU TRÚC CAMPAIGN', 488, 108, 204, 18, WHITE, 10, true, 'C');
  var camps = ['Campaign 1: Brand\n(Ströman + ống PP-R KK)', 'Campaign 2: Competitor\n(ống PP-R [đối thủ] + so sánh)', 'Campaign 3: Generic\n(ống nhựa, ống nước nóng...)', 'Campaign 4: Remarketing\n(RLSA – người đã visit site)'];
  for (var j = 0; j < 4; j++) {
    rect(s, 486, 130 + j * 34, 208, 28, j % 2 === 0 ? GR_MED : '#235E32');
    txt(s, camps[j], 490, 134 + j * 34, 200, 20, WHITE, 7.5);
  }

  // Ad copy structure
  txt(s, 'CẤU TRÚC AD COPY (RSA)', 20, 248, 440, 20, GR_DARK, 11, true);
  rect(s, 20, 270, 440, 90, '#FFF8E1');
  rect(s, 20, 270, 4, 90, ORANGE);
  txt(s, 'Headline 1: Ống PP-R Kháng Khuẩn Ströman – Công Nghệ Nano Bạc', 28, 278, 428, 16, DARK, 8.5, true);
  txt(s, 'Headline 2: Chuẩn Đức – An Toàn Nguồn Nước – Tuổi Thọ 50 Năm', 28, 296, 428, 16, DARK, 8.5);
  txt(s, 'Headline 3: Giao Hàng Toàn Quốc – Đại Lý Chính Hãng [Location]', 28, 314, 428, 16, DARK, 8.5);
  txt(s, 'Description: Ống PP-R 2 lớp kháng khuẩn 99% vi khuẩn, chứng nhận LG PuroTec™. Bền 50 năm. Xem catalogue & báo giá ngay!', 28, 334, 428, 24, GRAY, 8);
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide21_GGKeywords(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'GOOGLE SEARCH ADS – TỪ KHOÁ & NHẮM CHỌN', 'Channel: Google Search');

  var kwGroups = [
    {group:'BRAND KEYWORDS', color:GR_DARK, keywords:['Ströman', 'ống nhựa Ströman', 'PP-R Ströman', 'ống kháng khuẩn Ströman', 'Ströman Tân Á Đại Thành']},
    {group:'PRODUCT KEYWORDS', color:TEAL, keywords:['ống PP-R kháng khuẩn', 'ống nước Nano Bạc', 'ống PP-R 2 lớp', 'ống nhựa chống vi khuẩn', 'ống PPR chịu nhiệt']},
    {group:'GENERIC KEYWORDS', color:ORANGE, keywords:['ống nước nóng lạnh tốt nhất', 'ống nhựa dự án', 'ống cấp nước sinh hoạt', 'ống PP-R giá tốt', 'mua ống nhựa Đức']},
    {group:'B2B KEYWORDS', color:BLUE_ACC, keywords:['nhà cung cấp ống PP-R', 'ống nhựa cho dự án BĐS', 'đại lý ống Ströman', 'ống nước bệnh viện trường học', 'VLXD ống nhựa']},
  ];

  for (var i = 0; i < 4; i++) {
    var x = 15 + (i % 2) * 355, y = 70 + Math.floor(i / 2) * 155, g = kwGroups[i];
    rect(s, x, y, 340, 145, GRAY_LT);
    rect(s, x, y, 340, 5, g.color);
    txt(s, g.group, x + 8, y + 12, 325, 20, g.color, 10, true);
    for (var j = 0; j < g.keywords.length; j++) {
      rect(s, x + 8, y + 36 + j * 22, 325, 18, WHITE);
      txt(s, '🔍 ' + g.keywords[j], x + 12, y + 38 + j * 22, 320, 14, DARK, 8.5);
    }
  }

  // Bid strategy
  rect(s, 20, 370, 680, 26, GR_DARK);
  txt(s, '💡 BID STRATEGY: Target CPA cho Lead campaign | Maximize Clicks cho Brand | Target ROAS cho Remarketing  |  Negative list: "miễn phí", "youtube", "game"', 25, 375, 670, 16, WHITE, 8, false, 'C');
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide22_GDN(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'GDN DISPLAY & REMARKETING', 'Channel: GDN | 150 triệu VNĐ');

  rect(s, 20, 68, 680, 22, GR_DARK);
  txt(s, 'Ngân sách: 150.000.000 VNĐ  |  Phủ >2 triệu website  |  90% người dùng internet  |  T5 – T7/2026', 22, 71, 676, 16, WHITE, 8.5, false, 'C');

  // GDN Campaign types
  var campaigns = [
    {name:'DISPLAY\nAWARENESS', color:TEAL, budget:'60 triệu',
     desc:'Phủ rộng đến đối tượng mới chưa biết Ströman. Contextual targeting: website xây dựng, VLXD, nội thất, sức khoẻ, bất động sản.'},
    {name:'DISPLAY\nCONSIDERATION', color:GR_DARK, budget:'50 triệu',
     desc:'Nhắm custom intent audience: người đã search từ khoá liên quan. In-market: Xây dựng, Vật liệu xây dựng, Mua nhà mới.'},
    {name:'REMARKETING\n& RLSA', color:ORANGE, budget:'40 triệu',
     desc:'Tiếp cận lại người đã visit website, xem video >50%, tương tác fanpage. Hiển thị banner theo từng giai đoạn journey.'},
  ];

  for (var i = 0; i < 3; i++) {
    var x = 15 + i * 237, c = campaigns[i];
    rect(s, x, 98, 225, 195, GRAY_LT);
    rect(s, x, 98, 225, 5, c.color);
    txt(s, c.name, x, 108, 225, 38, c.color, 12, true, 'C');
    txt(s, 'Budget: ' + c.budget, x, 148, 225, 20, c.color, 9, true, 'C');
    rect(s, x + 10, 170, 205, 1, '#E0E0E0');
    txt(s, c.desc, x + 10, 176, 205, 112, DARK, 8.5);
  }

  // Banner sizes
  txt(s, 'KÍ CỠBANNER TRIỂN KHAI (GDN)', 20, 305, 400, 20, GR_DARK, 11, true);
  var sizes = ['728x90 (Leaderboard)', '300x250 (Rectangle)', '160x600 (Wide Skyscraper)', '320x50 (Mobile Banner)', '300x600 (Half Page)', 'Responsive Display Ads'];
  for (var j = 0; j < 6; j++) {
    rect(s, 20 + (j % 3) * 230, 328 + Math.floor(j / 3) * 30, 220, 24, j < 3 ? TEAL_BG : GRAY_LT);
    txt(s, '📐 ' + sizes[j], 28 + (j % 3) * 230, 333 + Math.floor(j / 3) * 30, 208, 14, DARK, 8.5);
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide23_ContentCalendar(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'CONTENT CALENDAR – ĐỀ XUẤT', 'Content Strategy');

  // Calendar table
  var headers = ['THÁNG', 'TUẦN', 'CHỦĐỀ', 'KÊNH', 'FORMAT', 'PILLAR'];
  var colWidths = [55, 60, 200, 90, 100, 80];
  var xPos = [18, 73, 133, 333, 423, 523];

  rect(s, 18, 70, 682, 24, GR_DARK);
  for (var h = 0; h < headers.length; h++) {
    txt(s, headers[h], xPos[h], 74, colWidths[h], 16, WHITE, 8.5, true, 'C');
  }

  var rows = [
    ['T5/2026', 'W1-W2', 'Vi khuẩn sống trong ống nước như thế nào?', 'FB + GDN', 'Video 15s + Banner', 'Kiến thức'],
    ['', '', 'Công nghệ Nano Bạc – "Vệ sĩ thầm lặng"', 'Facebook', 'Image + Carousel', 'Kiến thức'],
    ['', 'W3-W4', '🚀 LAUNCH: Ống PP-R 2 lớp Kháng Khuẩn Ströman ra mắt!', 'FB + GG + GDN', 'Video 30s + Search', 'Ra mắt'],
    ['', '', 'Giải mã cấu tạo 2 lớp – Lớp nào giúp kháng khuẩn?', 'Facebook', 'Carousel', 'Kiến thức'],
    ['T6/2026', 'W5-W6', 'Quy trình sản xuất chuẩn Đức tại nhà máy Ströman', 'FB + YT', 'Video 30s', 'Tạo niềm tin'],
    ['', '', 'Review từ thợ lành nghề: "Tôi chọn Ströman vì..."', 'Facebook', 'Video UGC', 'Engagement'],
    ['', 'W7-W8', 'Câu chuyện: Ống kém chất lượng – cái giá phải trả', 'Facebook', 'Story + Reels', 'Engagement'],
    ['T7/2026', 'W9-W10', 'Đường nước nhà bạn có sạch không? (Lead gen)', 'FB Lead', 'Lead Form', 'Sales'],
    ['', 'W11-W12', 'Tổng kết: 3 tháng chiến dịch – Cảm ơn khách hàng', 'Tất cả', 'Mixed', 'Tạo niềm tin'],
  ];

  for (var r = 0; r < rows.length; r++) {
    var bgColor = r % 2 === 0 ? WHITE : GRAY_LT;
    rect(s, 18, 94 + r * 30, 682, 28, bgColor);
    rect(s, 18, 94 + r * 30, 1, 28, TEAL);
    for (var c = 0; c < rows[r].length; c++) {
      txt(s, rows[r][c], xPos[c] + 3, 98 + r * 30, colWidths[c] - 4, 18, DARK, 7.5);
    }
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide24_SectionCreative(pres) {
  var s = addSlide(pres);
  sectionHeader(s, '05', 'CREATIVE DIRECTION', 'Định hướng sáng tạo & Mẫu quảng cáo');
}

function slide25_CreativeOverview(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'CREATIVE DIRECTION – TỔNG QUAN', 'Creative Strategy');

  // Overall concept
  rect(s, 20, 70, 680, 50, GR_DARK);
  txt(s, 'CREATIVE CONCEPT: "Sạch từ bên trong – Bảo vệ chủ động 24/7"', 30, 78, 660, 22, WHITE, 13, true, 'C');
  txt(s, 'Visual: Ống PP-R + hiệu ứng Nano Bạc + hình cầu bảo vệ + thành phố hiện đại. Tone: Xanh lá – Trắng – Teal.', 30, 100, 660, 16, TEAL_LT, 8.5, false, 'C');

  var directions = [
    {name:'DIRECTION A\n"KHOA HỌC"', target:'B2B & B2C cao cấp', color:TEAL,
     desc:'Infographic về công nghệ Nano Bạc, cấu tạo ống 2 lớp, thông số kỹ thuật. Tone: chuyên nghiệp, đáng tin cậy, evidence-based.',
     cta:'Xem thông số kỹ thuật →'},
    {name:'DIRECTION B\n"CẢM XÚC"', target:'B2C chủ nhà, hộ gia đình', color:GR_DARK,
     desc:'Câu chuyện gia đình, trẻ em uống nước sạch, mẹ an tâm. Tone: ấm áp, yêu thương, bảo vệ. Close-up: giọt nước trong veo.',
     cta:'Bảo vệ gia đình bạn ngay →'},
    {name:'DIRECTION C\n"CHUYÊN GIA"', target:'Nhà thầu, KOLs kỹ thuật', color:ORANGE,
     desc:'Thợ lành nghề giới thiệu quy trình lắp đặt, kỹ sư phân tích ưu điểm, so sánh với ống thường. Tone: thực tế, chuyên nghiệp.',
     cta:'Tìm đại lý gần nhất →'},
  ];

  for (var i = 0; i < 3; i++) {
    var x = 15 + i * 237, d = directions[i];
    rect(s, x, 130, 225, 228, GRAY_LT);
    rect(s, x, 130, 225, 5, d.color);
    txt(s, d.name, x, 140, 225, 38, d.color, 12, true, 'C');
    txt(s, 'Target: ' + d.target, x + 8, 180, 210, 18, GRAY, 8, false, null, true);
    rect(s, x + 8, 200, 210, 1, '#E0E0E0');
    txt(s, d.desc, x + 8, 206, 210, 98, DARK, 8.5);
    rect(s, x, 320, 225, 28, d.color);
    txt(s, d.cta, x, 328, 225, 16, WHITE, 8.5, true, 'C');
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide26_CreativeB2B(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'CREATIVE SAMPLES – B2B', 'Creative Direction');

  txt(s, 'MẪU QUẢNG CÁO B2B – NHÀTHẦU & NHÀ PHÂN PHỐI', 20, 70, 680, 22, GR_DARK, 12, true, 'C');

  var ads = [
    {type:'Google Search Ad', color:BLUE_ACC,
     content:'[Headline] Ống PP-R Kháng Khuẩn Ströman | Chuẩn ISO DIN | Giao Ngay HN\n[Desc] Ống PP-R 2 lớp Nano Bạc LG PuroTec™. Bền 50 năm, chịu 95°C. Đại lý chính hãng. Báo giá miễn phí. ☎ Hotline'},
    {type:'Facebook B2B Ad – Lead Gen', color:GR_DARK,
     content:'[Hook] 80% nhà thầu chưa biết điều này về ống PP-R...\n[Body] Ống PP-R 2 lớp Kháng Khuẩn Ströman – giải pháp duy nhất trên thị trường với lớp Nano Bạc vĩnh viễn. Chứng nhận quốc tế. Phù hợp dự án dân dụng & công nghiệp.\n[CTA] Nhận báo giá dự án →'},
    {type:'GDN Banner (300x250)', color:TEAL,
     content:'[Visual] Ống Ströman trên nền xanh công trình\n[Headline] ỐNG PP-R KHÁNG KHUẨN\n[Sub] Công Nghệ Đức – Chuẩn ISO\n[CTA Button] XEM CATALOGUE'},
  ];

  for (var i = 0; i < 3; i++) {
    var y = 98 + i * 96, ad = ads[i];
    rect(s, 20, y, 680, 88, i % 2 === 0 ? TEAL_BG : GRAY_LT);
    rect(s, 20, y, 5, 88, ad.color);
    rect(s, 20, y, 680, 22, ad.color);
    txt(s, ad.type, 30, y + 4, 660, 14, WHITE, 9, true);
    txt(s, ad.content, 30, y + 28, 660, 55, DARK, 8.5);
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide27_CreativeB2C(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'CREATIVE SAMPLES – B2C & ENGAGEMENT', 'Creative Direction');

  var ads = [
    {type:'Facebook Video 15s – B2C (Script)', color:TEAL,
     content:'[0-3s] Close-up: giọt nước chảy qua ống → zoom in thấy vi khuẩn\n[4-8s] Text: "99% vi khuẩn bị loại bỏ bởi Nano Bạc"\n[9-12s] Sản phẩm Ströman PP-R, logo LG PuroTec\n[13-15s] Tagline: "Chuẩn sạch trong từng giọt nước" + CTA "Tìm hiểu ngay"'},
    {type:'Facebook Carousel – 5 Tính Năng Nổi Bật', color:GR_DARK,
     content:'Card 1: Kháng khuẩn 99% với Nano Bạc LG PuroTec™\nCard 2: Chịu nhiệt 95°C – Bền 50 năm\nCard 3: An toàn tuyệt đối, không kim loại nặng\nCard 4: Dễ thi công, tiết kiệm chi phí\nCard 5: Chứng nhận QUATEST3 – Chuẩn ISO 9001'},
    {type:'Facebook Reels/Story – Engagement', color:ORANGE,
     content:'[Hook 1s] Text: "Bạn có dám uống nước từ vòi nhà bạn không?"\n[3s] Hiệu ứng vi khuẩn nhân lên trong ống → drama\n[7s] Reveal: Ống Ströman PP-R + Nano Bạc tiêu diệt vi khuẩn\n[10s] CTA: "Comment SẠCHnếu bạn muốn bảo vệ gia đình!"'},
  ];

  for (var i = 0; i < 3; i++) {
    var y = 70 + i * 105, ad = ads[i];
    rect(s, 20, y, 680, 96, i % 2 === 0 ? TEAL_BG : GRAY_LT);
    rect(s, 20, y, 5, 96, ad.color);
    rect(s, 20, y, 680, 22, ad.color);
    txt(s, ad.type, 30, y + 4, 660, 14, WHITE, 9, true);
    txt(s, ad.content, 30, y + 28, 660, 62, DARK, 8.5);
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide28_AdSpecs(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'ĐỊNH DẠNG & YÊU CẦU KỸ THUẬT CREATIVE', 'Ad Format Specifications');

  var specs = [
    {platform:'FACEBOOK', color:BLUE_ACC, formats:[
      'Image Feed: 1200×628px, JPG/PNG, <30MB',
      'Image Square: 1080×1080px',
      'Video Feed: 1280×720, MP4, H.264, 30fps, <4GB',
      'Reels/Story: 1080×1920px (9:16)',
      'Video 6s, 15s, 30s – Caption bắt buộc',
      'Carousel: 1080×1080px/card, tối đa 10 cards',
    ]},
    {platform:'GOOGLE GDN', color:TEAL, formats:[
      '728×90 Leaderboard (JPG/PNG/GIF/HTML5)',
      '300×250 Medium Rectangle',
      '160×600 Wide Skyscraper',
      '320×50 Mobile Banner',
      '300×600 Half Page',
      'Responsive: Logo 1200×1200 + Headlines + Images',
    ]},
    {platform:'GOOGLE SEARCH', color:ORANGE, formats:[
      'RSA: 15 Headlines (tối đa 30 ký tự/cái)',
      '4 Descriptions (tối đa 90 ký tự/cái)',
      'Display URL: domain.com/path1/path2',
      'Ad Extensions: Sitelink, Callout, Call, Location',
      'Structured Snippets: Loại ống, Tiêu chuẩn',
      'Price Extension: Bảng giá sản phẩm',
    ]},
  ];

  for (var i = 0; i < 3; i++) {
    var x = 15 + i * 237, sp = specs[i];
    rect(s, x, 70, 225, 295, GRAY_LT);
    rect(s, x, 70, 225, 5, sp.color);
    rect(s, x, 70, 225, 28, sp.color);
    txt(s, sp.platform, x, 77, 225, 18, WHITE, 11, true, 'C');
    for (var j = 0; j < sp.formats.length; j++) {
      rect(s, x + 8, 104 + j * 42, 210, 36, j % 2 === 0 ? WHITE : '#FAFAFA');
      txt(s, sp.formats[j], x + 12, 108 + j * 42, 202, 28, DARK, 8);
    }
  }

  rect(s, 20, 375, 680, 22, GR_DARK);
  txt(s, '⚠ Tất cả creative: CTA dẫn về website Ströman  |  Bắt buộc có logo Ströman & LG PuroTec™  |  Màu sắc theo brand guideline', 25, 379, 670, 14, WHITE, 8, false, 'C');
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide29_SectionKPI(pres) {
  var s = addSlide(pres);
  sectionHeader(s, '06', 'KPI & ĐO LƯỜNG HIỆU QUẢ', 'Key Performance Indicators & Measurement Framework');
}

function slide30_KPIOverview(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'KPI TỔNG QUAN CHIẾN DỊCH', 'KPI & Measurement');

  rect(s, 20, 68, 680, 22, GR_DARK);
  txt(s, 'Benchmark tham khảo từ Big Campaign 2025: CTR 2.82% (GDN) | Facebook CTR 0.12% Reach | VTR 70.76% | Post Engagement 4.65%', 22, 71, 676, 16, TEAL_LT, 7.5, false, 'C');

  var kpis = [
    ['10 triệu+', 'Total Impressions\n(3 tháng)', TEAL],
    ['4 triệu+', 'Total Reach\nUnique Users', GR_DARK],
    ['250.000+', 'Total Clicks\nvề Website', TEAL],
    ['500+', 'Qualified Leads\n(B2B Lead Form)', ORANGE],
    ['70%+', 'Video View Rate\n(Video Ads)', GR_DARK],
    ['3%+', 'CTR Average\n(GDN & Search)', TEAL],
  ];

  for (var i = 0; i < 6; i++) {
    var x = 15 + (i % 3) * 233, y = 98 + Math.floor(i / 3) * 148;
    rect(s, x, y, 222, 136, kpis[i][2]);
    txt(s, kpis[i][0], x, y + 18, 222, 55, WHITE, 26, true, 'C');
    txt(s, kpis[i][1], x, y + 75, 222, 40, TEAL_LT, 9, false, 'C');
    rect(s, x, y + 115, 222, 1, WHITE);
    txt(s, 'Target 3 tháng', x, y + 118, 222, 16, TEAL_LT, 7, false, 'C');
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide31_KPIChannel(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'KPI CHI TIẾT THEO KÊNH', 'KPI & Measurement');

  var channels = [
    {name:'FACEBOOK ADS', color:BLUE_ACC, budget:'120 triệu', kpis:[
      ['Reach', '2.000.000+ accounts'],
      ['Impressions', '6.000.000+'],
      ['CPM', '15.000 – 25.000 VNĐ'],
      ['CTR (Link)', '0.8% – 1.5%'],
      ['Video VTR 50%', '>65%'],
      ['Engagement Rate', '>3%'],
      ['Leads (Form)', '200+ leads B2B'],
    ]},
    {name:'GOOGLE SEARCH', color:ORANGE, budget:'100 triệu', kpis:[
      ['Impressions', '500.000+'],
      ['Clicks', '15.000+'],
      ['CTR', '3% – 5%'],
      ['CPC trung bình', '6.000 – 8.000 VNĐ'],
      ['Quality Score', '>7/10'],
      ['Conversion Rate', '>2%'],
      ['Cost per Lead', '<200.000 VNĐ'],
    ]},
    {name:'GDN DISPLAY', color:TEAL, budget:'150 triệu', kpis:[
      ['Impressions', '15.000.000+'],
      ['Reach', '3.000.000+ users'],
      ['Clicks', '45.000+'],
      ['CTR', '>0.3%'],
      ['CPM', '8.000 – 12.000 VNĐ'],
      ['Remarketing CTR', '>0.8%'],
      ['Brand Lift', '+15% search volume'],
    ]},
  ];

  for (var i = 0; i < 3; i++) {
    var x = 15 + i * 237, ch = channels[i];
    rect(s, x, 70, 225, 295, GRAY_LT);
    rect(s, x, 70, 225, 5, ch.color);
    txt(s, ch.name, x, 80, 225, 20, ch.color, 10, true, 'C');
    txt(s, 'Budget: ' + ch.budget, x, 100, 225, 16, ch.color, 8.5, false, 'C');
    rect(s, x + 5, 118, 215, 1, '#E0E0E0');
    for (var j = 0; j < ch.kpis.length; j++) {
      var rowBg = j % 2 === 0 ? WHITE : '#F0F0F0';
      rect(s, x + 5, 122 + j * 34, 215, 30, rowBg);
      txt(s, ch.kpis[j][0], x + 8, 126 + j * 34, 100, 22, GRAY, 8);
      txt(s, ch.kpis[j][1], x + 110, 126 + j * 34, 108, 22, ch.color, 8.5, true, 'R');
    }
  }
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide32_SectionBudget(pres) {
  var s = addSlide(pres);
  sectionHeader(s, '07', 'NGÂN SÁCH & TIMELINE', 'Budget Breakdown & Campaign Schedule');
}

function slide33_Budget(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'PHÂN BỔ NGÂN SÁCH CHI TIẾT', 'Budget Breakdown');

  // Header
  var colX = [20, 100, 240, 360, 470, 570, 660];
  var headers = ['STT', 'HẠNG MỤC', 'PHASE 1\nT5 Tuần 1-2', 'PHASE 2\nT5-6 Tuần 3-6', 'PHASE 3\nT6-7 Tuần 7-12', 'TỔNG\n(VNĐ)', '%'];
  rect(s, 20, 70, 680, 28, GR_DARK);
  for (var h = 0; h < headers.length; h++) {
    var cw = [70, 130, 112, 112, 112, 100, 50];
    txt(s, headers[h], colX[h], 72, cw[h], 22, WHITE, 7.5, true, 'C');
  }

  var rows = [
    ['1', 'GDN Display & Remarketing', '20.000.000', '80.000.000', '50.000.000', '150.000.000', '40%', TEAL],
    ['2', 'Facebook Ads (Inc. Content)', '25.000.000', '55.000.000', '40.000.000', '120.000.000', '32%', GR_DARK],
    ['3', 'Google Search Ads', '15.000.000', '50.000.000', '35.000.000', '100.000.000', '27%', ORANGE],
    ['', 'PHỤC VỤ CHIẾN DỊCH (chưa VAT)', '', '', '', '', '', WHITE],
    ['4', 'Phí quản lý campaign', '5.000.000', '10.000.000', '10.000.000', '25.000.000', '-', GRAY],
    ['', 'TỔNG CỘNG', '65.000.000', '195.000.000', '135.000.000', '395.000.000', '100%', GR_DARK],
  ];

  for (var r = 0; r < rows.length; r++) {
    var row = rows[r], y = 100 + r * 38;
    var bg2 = row[7] === GR_DARK && row[0] === '' ? GR_DARK : (r % 2 === 0 ? WHITE : GRAY_LT);
    rect(s, 20, y, 680, 36, bg2);
    var textColor = bg2 === GR_DARK ? WHITE : (row[7] === WHITE ? GRAY : row[7] || DARK);
    var colWidths2 = [70, 130, 112, 112, 112, 100, 50];
    for (var c = 0; c < row.length - 1; c++) {
      txt(s, row[c], colX[c] + 2, y + 8, colWidths2[c] - 4, 20,
          c === 0 ? textColor : (c >= 2 ? (row[7] || DARK) : DARK), 8, c === 5 || c === 0 ? true : false,
          c >= 2 ? 'R' : null);
    }
  }

  rect(s, 20, 330, 680, 35, TEAL_BG);
  rect(s, 20, 330, 5, 35, TEAL);
  txt(s, '💡 Ghi chú: Ngân sách media (370tr) chưa bao gồm phí sáng tạo (creative fee). Phí VAT 10% tính thêm. Có thể điều chỉnh linh hoạt theo hiệu quả chiến dịch.', 30, 336, 666, 22, GR_DARK, 8.5);
  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide34_Timeline(pres) {
  var s = addSlide(pres);
  bg(s, WHITE);
  slideHeader(s, 'TIMELINE TRIỂN KHAI CHIẾN DỊCH', 'Campaign Timeline T5 – T7/2026');

  var weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];
  var weekW = 54, startX = 130, rowH = 36, startY = 75;

  // Month headers
  rect(s, startX, startY, weekW * 4, 20, GR_DARK);
  txt(s, 'THÁNG 5/2026', startX, startY + 2, weekW * 4, 16, WHITE, 9, true, 'C');
  rect(s, startX + weekW * 4, startY, weekW * 4, 20, GR_MED);
  txt(s, 'THÁNG 6/2026', startX + weekW * 4, startY + 2, weekW * 4, 16, WHITE, 9, true, 'C');
  rect(s, startX + weekW * 8, startY, weekW * 4, 20, TEAL);
  txt(s, 'THÁNG 7/2026', startX + weekW * 8, startY + 2, weekW * 4, 16, WHITE, 9, true, 'C');

  // Week headers
  for (var w = 0; w < 12; w++) {
    rect(s, startX + w * weekW, startY + 20, weekW, 18, w < 4 ? '#1A5C2A' : w < 8 ? '#2E7D32' : '#26A69A');
    txt(s, weeks[w], startX + w * weekW, startY + 22, weekW, 14, WHITE, 7.5, false, 'C');
  }

  // Row labels and bars
  var activities = [
    {label:'GDN Display', start:0, end:11, color:TEAL},
    {label:'Facebook Ads', start:0, end:11, color:BLUE_ACC},
    {label:'Google Search', start:0, end:11, color:ORANGE},
    {label:'Content Production', start:0, end:9, color:GR_DARK},
    {label:'Pre-launch Teaser', start:0, end:1, color:'#C62828'},
    {label:'LAUNCH EVENT', start:2, end:2, color:'#FF6D00'},
    {label:'Remarketing', start:3, end:11, color:GR_MED},
    {label:'Reporting', start:3, end:11, color:GRAY},
  ];

  for (var i = 0; i < activities.length; i++) {
    var act = activities[i], ay = startY + 38 + i * rowH;
    rect(s, 20, ay, 108, rowH - 2, GRAY_LT);
    txt(s, act.label, 22, ay + 8, 104, 18, DARK, 7.5);
    var bx = startX + act.start * weekW, bw = (act.end - act.start + 1) * weekW - 2;
    rect(s, bx, ay + 4, bw, rowH - 10, act.color);
    if (bw > 40) txt(s, '▶ Active', bx + 4, ay + 10, bw - 8, 14, WHITE, 6.5);
  }

  rect(s, 0, H - 4, W, 4, TEAL);
}

function slide35_ThankYou(pres) {
  var s = addSlide(pres);
  bg(s, '#0D3B1E');
  rect(s, 0, 0, W, 6, TEAL);
  rect(s, 0, H - 6, W, 6, TEAL);

  // Left block
  rect(s, 0, 0, 8, H, TEAL);
  rect(s, W - 8, 0, 8, H, TEAL);

  txt(s, 'CẢM ƠN STRÖMAN ĐÃ TIN TƯỞNG SEONGON!', 40, 50, 640, 45, WHITE, 20, true, 'C');
  txt(s, '"Cùng nhau mang Công nghệ Nano Bạc\nđến với mọi ngôi nhà Việt"', 40, 100, 640, 60, TEAL_LT, 16, false, 'C', true);

  // Commitment boxes
  rect(s, 40, 175, 640, 5, TEAL);
  txt(s, 'CAM KẾT CỦA SEONGON', 40, 182, 640, 22, TEAL, 12, true, 'C');

  var commits = [
    ['🎯', 'Tối đa hoá\nROI', 'Tối ưu ngân sách, báo cáo minh bạch hàng tuần'],
    ['📊', 'Data-Driven\nOptimization', 'A/B test liên tục, điều chỉnh real-time theo kết quả'],
    ['🤝', 'Đồng hành\nchiến lược', 'Hỗ trợ 24/7, họp định kỳ, proactive suggestions'],
    ['🏆', 'Vượt KPI\ncam kết', 'Cam kết đạt >90% KPI trong 3 tháng triển khai'],
  ];

  for (var i = 0; i < 4; i++) {
    var x = 40 + i * 162;
    rect(s, x, 210, 155, 105, GR_MED);
    txt(s, commits[i][0], x, 220, 155, 30, WHITE, 18, false, 'C');
    txt(s, commits[i][1], x, 250, 155, 30, TEAL_LT, 9, true, 'C');
    txt(s, commits[i][2], x + 5, 278, 145, 32, WHITE, 7.5, false, 'C');
  }

  // Contact
  rect(s, 40, 325, 640, 50, GR_DARK);
  rect(s, 40, 325, 4, 50, TEAL);
  txt(s, 'SEONGON Digital Marketing Agency', 52, 333, 620, 18, WHITE, 11, true);
  txt(s, '📧 ctvcontent.seongon@gmail.com  |  🌐 seongon.com  |  📞 Hotline: [Số điện thoại]', 52, 353, 620, 16, TEAL_LT, 9);
}
