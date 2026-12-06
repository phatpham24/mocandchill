// ===== MocAndChill - Herbal Encyclopedia Data & Logic (E-E-A-T & Legal Compliant) =====

const HERBS = [
  {
    id: 1,
    name: 'Hoa Cúc',
    localNames: 'Cúc hoa vàng, Hoàng cúc, Kim cúc',
    scientific: 'Chrysanthemum morifolium',
    family: 'Asteraceae (Họ Cúc)',
    emoji: '🌼',
    category: 'an-than',
    categoryName: 'An thần',
    partUsed: 'Hoa',
    natureGroup: 'han-mat',
    origin: 'Đà Lạt, Hưng Yên (Việt Nam)',
    taste: 'Ngọt nhẹ, hơi đắng',
    nature: 'Tính mát (Hơi hàn)',
    meridian: 'Phế, Can',
    natureExplain: 'Giúp làm dịu nhiệt bên trong cơ thể, tác động hướng vào hệ hô hấp (Phế) và gan/thị lực (Can).',
    summary: 'Dược liệu quen thuộc trong y học cổ truyền, thường được dùng để thanh nhiệt, hỗ trợ thư giãn tinh thần, dễ ngủ và bảo vệ thị lực.',
    description: `Hoa cúc (Chrysanthemum morifolium) được ghi nhận trong nhiều y văn cổ truyền Việt Nam và Á Đông với vị ngọt hơi đắng, tính hơi hàn.

Các nghiên cứu hóa thực vật hiện đại cho thấy hoa cúc chứa nhóm flavonoid (luteolin, apigenin), vitamin A, vitamin C và chất chống oxy hóa. Trong đó, apigenin có khả năng gắn lên thụ thể GABA giúp hỗ trợ thư giãn hệ thần kinh nhẹ nhàng.

Tại Việt Nam, giống cúc hoa vàng được trồng phổ biến tại Hưng Yên và Đà Lạt để làm trà thảo mộc và nguyên liệu bào chế truyền thống.`,
    identification: {
      fresh: 'Cây thân thảo sống nhiều năm, lá mọc so le có khía thùy sâu, gân lá hình lông chim rõ ở mặt dưới; hoa đầu mọc đơn độc hoặc tụ tán ở đầu cành, cánh hoa màu vàng tươi xếp nhiều vòng.',
      dried: 'Cụm hoa khô nguyên bông, đường kính 1–2 cm, màu vàng tự nhiên (không xỉn đen hay vàng rực hóa chất), mùi thơm thảo mộc dịu nhẹ, không ẩm mốc.',
      lookalikeWarning: 'Cần phân biệt với Cúc vạn thọ hoặc các giống hoa cúc cảnh phun thuốc bảo vệ thực vật. Chỉ dùng giống cúc dược liệu trồng sạch, không dùng hoa cảnh mua tại tiệm hoa tươi.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Chrysanthemum morifolium)'
    },
    benefits: [
      { icon: '😴', title: 'Hỗ trợ thư giãn & giấc ngủ', desc: 'Apigenin trong hoa cúc hỗ trợ làm dịu căng thẳng thần kinh, giúp dễ đi vào giấc ngủ hơn.' },
      { icon: '👁️', title: 'Hỗ trợ giảm mỏi mắt', desc: 'Chứa carotenoid và vitamin A, phù hợp cho người thường xuyên tiếp xúc màn hình máy tính.' },
      { icon: '🔥', title: 'Thanh nhiệt cơ thể', desc: 'Tính mát giúp giải nhiệt, hỗ trợ giảm cảm giác nóng trong, bứt rứt vào mùa hè.' },
      { icon: '🛡️', title: 'Chống oxy hóa tự nhiên', desc: 'Các hợp chất flavonoid góp phần trung hòa gốc tự do và hỗ trợ sức đề kháng.' }
    ],
    usage: [
      { method: 'Pha trà thư giãn', detail: 'Dùng 5–8 bông hoa cúc khô hãm với 200ml nước nóng 90°C trong 3–5 phút. Có thể kết hợp vài hạt kỷ tử.' },
      { method: 'Cháo hoa cúc thanh mát', detail: 'Cho hoa cúc khô vào nấu cùng cháo trắng loãng và một chút đường phèn để ăn nhẹ buổi tối.' },
      { method: 'Gối thơm thảo mộc', detail: 'Phơi thật khô hoa cúc để làm túi thơm đặt cạnh gối, giúp không gian nghỉ ngơi dễ chịu hơn.' }
    ],
    cautions: [
      'Người có cơ địa tỳ vị hư hàn (hay lạnh bụng, dễ tiêu chảy) nên hạn chế hoặc phối hợp cùng 1–2 lát gừng.',
      'Người có tiền sử dị ứng phấn hoa họ Cúc (Asteraceae) không nên sử dụng.',
      'Phụ nữ mang thai hoặc người đang dùng thuốc an thần, thuốc hạ huyết áp cần tham vấn bác sĩ trước khi dùng thường xuyên.',
      'Không uống quá 3 tách trà hoa cúc/ngày và không uống nước hoa cúc để qua đêm.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Cúc hoa (Flos Chrysanthemi).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam, NXB Y học.',
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [1, 4],
    folklore: '🧓 Kinh nghiệm dân gian: "Hoa cúc pha trà uống điều độ mỗi ngày giúp tinh thần thư thái, mắt bớt mỏi."'
  },
  {
    id: 2,
    name: 'Gừng',
    localNames: 'Sinh khương (gừng tươi), Can khương (gừng khô)',
    scientific: 'Zingiber officinale',
    family: 'Zingiberaceae (Họ Gừng)',
    emoji: '🫚',
    category: 'am-bo',
    categoryName: 'Ấm bổ',
    partUsed: 'Thân rễ / Củ',
    natureGroup: 'am-nong',
    origin: 'Nhiệt đới châu Á, phổ biến khắp Việt Nam',
    taste: 'Cay nồng, thơm ấm',
    nature: 'Tính ấm (Ôn)',
    meridian: 'Phế, Tỳ, Vị',
    natureExplain: 'Tạo cảm giác ấm nóng, làm ấm đường tiêu hóa (Tỳ, Vị) và hỗ trợ làm ấm đường hô hấp (Phế).',
    summary: 'Gia vị kiêm dược liệu truyền thống lâu đời, nổi bật với công năng làm ấm bụng, hỗ trợ tiêu hóa và giảm cảm giác buồn nôn.',
    description: `Gừng (Zingiber officinale) là vị thuốc dẫn quan trọng trong nhiều bài thuốc cổ truyền Việt Nam. Tùy cách bào chế mà tên gọi và mức độ tính ấm khác nhau: gừng tươi gọi là Sinh khương, gừng phơi khô gọi là Can khương.

Thân rễ gừng chứa tinh dầu và nhóm hợp chất gingerol, shogaol. Nhiều nghiên cứu trên PubMed ghi nhận gừng hỗ trợ làm dịu buồn nôn (say tàu xe, ốm nghén nhẹ) và kích thích nhu động tiêu hóa.

Trong đời sống hiện đại, trà gừng ấm thường được dùng vào buổi sáng hoặc những ngày thời tiết chuyển lạnh.`,
    identification: {
      fresh: 'Thân rễ (củ) phân nhánh không đều, vỏ ngoài màu vàng nâu nhạt có các vòng đốt rõ, thịt bên trong màu vàng nhạt nhiều xơ thơm; lá mọc so le không cuống, bẹ ôm thân.',
      dried: 'Lát gừng thái mỏng phơi khô (Can khương) màu trắng ngà đến vàng xám, có vết xơ rõ, vị cay nóng đậm hơn gừng tươi.',
      lookalikeWarning: 'Tránh nhầm lẫn với củ Riềng (Alpinia galanga – củ to, màu đỏ nâu, vị hăng khác) hoặc củ Nghệ. Không sử dụng gừng đã mọc mầm thối nhũn hoặc có đốm mốc xanh vì có thể chứa độc tố safrole.',
      imageSource: 'Tham chiếu hình thái thực vật: GBIF & Wikimedia Commons (Zingiber officinale)'
    },
    benefits: [
      { icon: '🫄', title: 'Hỗ trợ giảm buồn nôn', desc: 'Gingerol giúp làm dịu dạ dày, hỗ trợ giảm cảm giác buồn nôn khi đi tàu xe.' },
      { icon: '🔥', title: 'Làm ấm bụng, hỗ trợ tiêu hóa', desc: 'Hỗ trợ giảm cảm giác đầy hơi, chướng bụng sau khi ăn đồ lạnh hoặc nhiều dầu mỡ.' },
      { icon: '🤧', title: 'Giữ ấm khi trời lạnh', desc: 'Tính ấm giúp cơ thể dễ chịu hơn trong những ngày mưa lạnh hoặc khi nhiễm lạnh nhẹ.' },
      { icon: '🩸', title: 'Hỗ trợ tuần hoàn ngoại vi', desc: 'Phù hợp cho người hay bị lạnh tay chân vào mùa đông.' }
    ],
    usage: [
      { method: 'Trà gừng mật ong buổi sáng', detail: 'Thái 3–4 lát gừng tươi hãm với 200ml nước sôi trong 5 phút, đợi ấm bớt (khoảng 60°C) rồi thêm 1 thìa mật ong.' },
      { method: 'Ngâm chân nước gừng ấm', detail: 'Đập dập 1 củ gừng nấu với nước ấm 40°C để ngâm chân 15 phút buổi tối giúp thư giãn.' },
      { method: 'Gia vị cân bằng món ăn', detail: 'Thêm vài lát gừng khi chế biến hải sản hoặc thực phẩm có tính hàn để tránh lạnh bụng.' }
    ],
    cautions: [
      'Không dùng cho người đang bị sốt cao, cơ địa nhiệt (hay nóng trong, chảy máu cam, nhiệt miệng).',
      'Người bị viêm loét dạ dày cấp tính cần thận trọng vì vị cay có thể gây kích ứng niêm mạc.',
      'Tương tác thuốc: Có thể làm tăng tác dụng của thuốc chống đông máu (warfarin, aspirin) — cần hỏi ý kiến bác sĩ.',
      'Liều tham khảo: Không nên dùng quá 4g gừng khô/ngày; phụ nữ mang thai chỉ dùng lượng nhỏ như gia vị.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Sinh khương & Can khương.',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Ginger (Zingiber officinale) and Gastrointestinal Comfort Studies.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [2, 7],
    folklore: '🧒 Kinh nghiệm dân gian: "Sáng ăn vài lát gừng ấm bụng, tối không nên lạm dụng gừng cay để tránh bồn chồn khó ngủ."'
  },
  {
    id: 3,
    name: 'Nghệ Vàng',
    localNames: 'Khương hoàng, Uất kim (rễ củ phụ)',
    scientific: 'Curcuma longa',
    family: 'Zingiberaceae (Họ Gừng)',
    emoji: '🟡',
    category: 'am-bo',
    categoryName: 'Ấm bổ',
    partUsed: 'Thân rễ / Củ',
    natureGroup: 'am-nong',
    origin: 'Nam Á, trồng nhiều tại Tây Nguyên, Hưng Yên (VN)',
    taste: 'Đắng nhẹ, hơi cay, thơm',
    nature: 'Tính ấm (Ôn)',
    meridian: 'Can, Tỳ',
    natureExplain: 'Hỗ trợ lưu thông khí huyết, làm ấm hệ tiêu hóa (Tỳ) và hỗ trợ chức năng gan mật (Can).',
    summary: 'Dược liệu màu vàng cam giàu hoạt chất curcumin, được nghiên cứu rộng rãi về khả năng chống oxy hóa và hỗ trợ niêm mạc tiêu hóa.',
    description: `Nghệ vàng (Curcuma longa) là cây thân thảo thuộc họ Gừng, được ứng dụng hàng nghìn năm trong y học cổ truyền Á Đông và Ayurveda. Hoạt chất nổi bật nhất của nghệ là curcuminoid (trong đó có curcumin).

Theo Đông y, thân rễ nghệ (Khương hoàng) có vị cay đắng, tính ấm, giúp hành khí hoạt huyết. Theo khoa học hiện đại, curcumin có hoạt tính chống oxy hóa mạnh, hỗ trợ bảo vệ niêm mạc dạ dày và hỗ trợ quá trình phục hồi tự nhiên của cơ thể.

Lưu ý sinh khả dụng: Curcumin nguyên chất hấp thu kém qua đường tiêu hóa nếu dùng đơn độc, thường được kết hợp với một lượng nhỏ tiêu đen (piperine) hoặc chất béo lành mạnh.`,
    identification: {
      fresh: 'Thân rễ phân nhánh, vỏ màu vàng xám mỏng, khi bẻ ngang thịt củ có màu vàng cam rực đặc trưng và nhựa dính màu vàng.',
      dried: 'Lát nghệ khô hoặc tinh bột nghệ tách dầu có màu vàng tươi mịn, không vón cục ẩm, mùi thơm hăng đặc trưng của nghệ.',
      lookalikeWarning: 'Phân biệt với Nghệ đen (Curcuma zedoaria – ruột màu xám tím, tác dụng phá huyết mạnh, không dùng cho người rong kinh hay phụ nữ mang thai) và Nghệ trắng.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Curcuma longa)'
    },
    benefits: [
      { icon: '🛡️', title: 'Chống oxy hóa mạnh mẽ', desc: 'Curcumin giúp trung hòa gốc tự do và hỗ trợ bảo vệ tế bào trước stress oxy hóa.' },
      { icon: '🍽️', title: 'Hỗ trợ niêm mạc dạ dày', desc: 'Thường được dùng dưới dạng tinh bột nghệ pha nước ấm hỗ trợ làm dịu cảm giác cồn cào tiêu hóa.' },
      { icon: '🫁', title: 'Hỗ trợ chức năng gan mật', desc: 'Hỗ trợ kích thích tiết mật tự nhiên, giúp tiêu hóa chất béo tốt hơn.' },
      { icon: '✨', title: 'Chăm sóc làn da', desc: 'Hỗ trợ làm đều màu da và phục hồi vết thâm ngoài da khi dùng đúng cách.' }
    ],
    usage: [
      { method: 'Tinh bột nghệ nước ấm', detail: 'Pha 1 thìa cà phê tinh bột nghệ (khoảng 3g) với 150ml nước ấm 40–50°C, có thể thêm chút mật ong.' },
      { method: 'Sữa nghệ ấm (Golden Milk)', detail: 'Đun ấm sữa hạt/sữa tươi với 1/2 thìa bột nghệ, 1 nhúm nhỏ bột quế và tiêu đen để tăng hấp thu.' },
      { method: 'Gia vị hàng ngày', detail: 'Dùng bột nghệ hoặc nghệ tươi trong nấu ăn hàng ngày kết hợp dầu ăn lành mạnh.' }
    ],
    cautions: [
      'Người bị tắc ống mật hoặc sỏi mật không nên tự ý sử dụng chế phẩm từ nghệ.',
      'Người đang dùng thuốc chống đông máu hoặc thuốc hạ đường huyết cần hỏi ý kiến bác sĩ.',
      'Phụ nữ mang thai không nên dùng tinh bột nghệ liều cao dạng thực phẩm bổ sung.',
      'Không dùng quá 3g tinh bột nghệ/ngày để tránh gây nóng hoặc khó chịu dạ dày.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Khương hoàng (Rhizoma Curcumae longae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Curcumin Bioavailability & Safety Profile.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [2],
    folklore: '👵 Dân gian truyền lại: Nghệ vàng là người bạn quen thuộc trong căn bếp Việt, hỗ trợ làm lành và chăm sóc sức khỏe cho phụ nữ sau sinh.'
  },
  {
    id: 4,
    name: 'Atiso',
    localNames: 'A-ti-sô, Actisô Đà Lạt',
    scientific: 'Cynara scolymus',
    family: 'Asteraceae (Họ Cúc)',
    emoji: '🌿',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Hoa',
    natureGroup: 'han-mat',
    origin: 'Địa Trung Hải, trồng phổ biến tại Đà Lạt (Việt Nam)',
    taste: 'Đắng nhẹ, hậu ngọt thanh',
    nature: 'Tính mát (Lương)',
    meridian: 'Can, Đởm',
    natureExplain: 'Tính mát dịu, hướng tác động vào gan (Can) và túi mật (Đởm), giúp thanh lọc nhiệt tích tụ.',
    summary: 'Đặc sản thảo mộc nổi tiếng của Đà Lạt, chứa hoạt chất cynarin giúp thanh nhiệt, hỗ trợ chức năng gan mật và tiêu hóa.',
    description: `Atiso (Cynara scolymus) được du nhập vào Việt Nam từ đầu thế kỷ XX và phát triển mạnh nhất tại vùng khí hậu ôn hòa Đà Lạt (Lâm Đồng). Cả cụm hoa, lá bắc, thân và rễ atiso đều được tận dụng làm thực phẩm và trà thảo mộc.

Thành phần hóa học đáng chú ý nhất trong atiso là cynarin và acid chlorogenic, cùng lượng chất xơ hòa tan (inulin) dồi dào.

Trong cuộc sống bận rộn của giới trẻ, trà atiso là thức uống giải khát lành tính giúp thanh nhiệt, hỗ trợ tiêu hóa sau những bữa ăn nhiều đạm hoặc dầu mỡ.`,
    identification: {
      fresh: 'Cây thân thảo lớn cao 1–1.5m, lá to xẻ thùy sâu có lông trắng ở mặt dưới; cụm hoa hình đầu lớn xếp vảy lá bắc dày màu xanh lục hoặc hơi tím.',
      dried: 'Bông hoặc thân lá atiso thái lát phơi khô màu nâu xanh nhạt, giữ được mùi thơm thảo mộc tự nhiên đặc trưng của atiso.',
      lookalikeWarning: 'Phân biệt với "Atiso đỏ" (Hibiscus sabdariffa – thực chất là cây Bụp giấm, hoa màu đỏ chua, khác hoàn toàn về họ thực vật và công năng so với Atiso Đà Lạt).',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Cynara scolymus)'
    },
    benefits: [
      { icon: '🫁', title: 'Hỗ trợ chức năng gan mật', desc: 'Cynarin hỗ trợ tăng tiết mật tự nhiên và bảo vệ tế bào gan trước áp lực chuyển hóa.' },
      { icon: '🧹', title: 'Thanh nhiệt, giải khát', desc: 'Giúp cơ thể cảm thấy nhẹ nhàng, mát dịu trong những ngày thời tiết oi bức.' },
      { icon: '🍽️', title: 'Hỗ trợ tiêu hóa chất béo', desc: 'Lượng dịch mật ổn định kết hợp chất xơ inulin giúp giảm cảm giác đầy bụng.' },
      { icon: '💧', title: 'Hỗ trợ lợi tiểu nhẹ', desc: 'Cung cấp kali tự nhiên, hỗ trợ quá trình đào thải nước dư thừa.' }
    ],
    usage: [
      { method: 'Trà atiso túi lọc', detail: 'Hãm 1 túi lọc atiso với 200ml nước sôi 90–95°C trong 5 phút. Uống ấm hoặc thêm đá giải khát.' },
      { method: 'Nấu nước bông atiso khô', detail: 'Rửa sạch 30g bông atiso khô, đun với 1.5 lít nước trong 15–20 phút để uống trong ngày.' },
      { method: 'Món ăn thanh mát', detail: 'Bông atiso tươi hầm cùng các loại rau củ hoặc sườn non tạo món canh bổ dưỡng.' }
    ],
    cautions: [
      'Người bị tắc ống mật hoặc sỏi mật kích thước lớn không nên sử dụng atiso.',
      'Không nên uống quá 1.5–2 lít nước atiso đậm đặc mỗi ngày (dễ gây đầy hơi hoặc hạ đường huyết nhẹ).',
      'Người dị ứng với thực vật họ Cúc (Asteraceae) nên thận trọng.',
      'Phụ nữ đang cho con bú cần tham khảo ý kiến chuyên gia vì dùng nhiều có thể ảnh hưởng tiết sữa.'
    ],
    references: [
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.',
      'Dược điển Việt Nam V – Chuyên luận Lá Actisô (Folium Cynarae scolymi).',
      'PubMed (NIH): Artichoke Leaf Extract (Cynara scolymus) Hepatoprotective Reviews.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [3],
    folklore: '🏔️ Người Đà Lạt thường dùng nước atiso nấu thay nước giải khát hàng ngày nhờ vị hậu ngọt dịu và cảm giác nhẹ bụng.'
  },
  {
    id: 5,
    name: 'Tâm Sen',
    localNames: 'Liên tâm, Tim sen',
    scientific: 'Nelumbo nucifera (Embryo Nelumbinis)',
    family: 'Nelumbonaceae (Họ Sen)',
    emoji: '🪷',
    category: 'an-than',
    categoryName: 'An thần',
    partUsed: 'Phôi hạt',
    natureGroup: 'han-mat',
    origin: 'Đồng Tháp, Hưng Yên, Thừa Thiên Huế (Việt Nam)',
    taste: 'Đắng rõ, hậu thanh',
    nature: 'Tính hàn (Lạnh)',
    meridian: 'Tâm, Thận',
    natureExplain: 'Vị đắng tính lạnh giúp hạ bớt sự bồn chồn, nóng nảy ở hệ thần kinh trung ương (Tâm) và cân bằng phần âm (Thận).',
    summary: 'Phần mầm xanh nằm giữa hạt sen, nổi tiếng trong Đông y với công năng thanh tâm, an thần và hỗ trợ cải thiện chất lượng giấc ngủ.',
    description: `Tâm sen (Liên tâm) là chồi mầm màu xanh lục nằm bên trong hạt của cây sen (Nelumbo nucifera). Dù kích thước nhỏ nhưng đây là bộ phận tập trung nhiều alkaloid sinh học như liensinine, isoliensinine và neferine.

Trong y học cổ truyền, tâm sen có vị đắng, tính hàn, quy kinh Tâm và Thận, thường được phối hợp trong các thức uống an thần dành cho người hay trằn trọc, căng thẳng tinh thần.

Lưu ý quan trọng khi chế biến: Tâm sen tươi hoặc sao sơ có tính hàn mạnh; trong Đông y thường sao vàng nhẹ (sao qua lửa) để giảm bớt tính lạnh trước khi hãm trà.`,
    identification: {
      fresh: 'Chồi mầm non dài khoảng 1–1.5 cm nằm giữa hai lá mầm trắng của hạt sen, gồm hai lá non cuộn lại màu xanh lục đậm và phần thân mầm màu vàng nhạt.',
      dried: 'Tâm sen khô giòn, màu xanh sẫm hoặc hơi ngả vàng nhẹ nếu đã sao qua, không bị vụn nát quá nhiều và không có mùi mốc.',
      lookalikeWarning: 'Tránh mua tâm sen tẩm lưu huỳnh (màu xanh sáng bất thường, mùi hắc) hoặc tâm sen bị ẩm mốc sinh độc tố aflatoxin.',
      imageSource: 'Tham chiếu hình thái thực vật: GBIF & Wikimedia Commons (Nelumbo nucifera)'
    },
    benefits: [
      { icon: '💤', title: 'Hỗ trợ an thần, dễ ngủ', desc: 'Các alkaloid tự nhiên hỗ trợ làm dịu hệ thần kinh, giảm trằn trọc vào ban đêm.' },
      { icon: '💓', title: 'Thanh tâm, giảm bồn chồn', desc: 'Hỗ trợ làm dịu cảm giác nóng nảy, bứt rứt do áp lực công việc hoặc thức khuya.' },
      { icon: '🩸', title: 'Hỗ trợ ổn định tuần hoàn', desc: 'Neferine được nghiên cứu về khả năng hỗ trợ giãn mạch nhẹ.' }
    ],
    usage: [
      { method: 'Trà tâm sen sao nhẹ', detail: 'Dùng 2–3g tâm sen (khoảng 1 nhúm nhỏ) hãm với 200ml nước sôi 5–7 phút, uống trước khi ngủ 45–60 phút.' },
      { method: 'Phối hợp làm dịu vị đắng', detail: 'Có thể kết hợp 2g tâm sen với 3 bông hoa cúc hoặc 1 lát cam thảo để trà dễ uống và cân bằng tính vị hơn.' }
    ],
    cautions: [
      'CẢNH BÁO AN TOÀN: Không dùng cho người huyết áp thấp (tâm sen có thể gây hạ huyết áp nhẹ).',
      'Không dùng cho người tỳ vị hư hàn (hay lạnh bụng, phân lỏng), phụ nữ mang thai hoặc trẻ nhỏ.',
      'Không tự ý dùng liều cao (trên 5g/ngày) và không lạm dụng liên tục trong nhiều tháng liền.',
      'Ngưng sử dụng nếu thấy mệt mỏi, chóng mặt hoặc nhịp tim chậm bất thường.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Liên tâm (Embryo Nelumbinis).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Nelumbo nucifera Alkaloids & Neuro-relaxation Studies.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [4],
    folklore: '🌸 Cây sen Việt Nam có giá trị toàn diện từ hoa, lá, ngó đến tâm hạt; trong đó tâm sen thường được các cụ sao thơm để dùng vào những đêm khó ngủ.'
  },
  {
    id: 6,
    name: 'Bạc Hà',
    localNames: 'Bạc hà nam, Bạc hà Á',
    scientific: 'Mentha arvensis',
    family: 'Lamiaceae (Họ Hoa môi)',
    emoji: '🌱',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Lá',
    natureGroup: 'han-mat',
    origin: 'Châu Á, trồng phổ biến tại Việt Nam',
    taste: 'Cay, thơm the mát',
    nature: 'Tính mát (Lương)',
    meridian: 'Phế, Can',
    natureExplain: 'Vị cay tính mát giúp phát tán nhiệt nhẹ ra ngoài, làm thông thoáng mũi họng (Phế) và thư giãn tinh thần (Can).',
    summary: 'Thảo mộc giàu tinh dầu menthol tạo cảm giác sảng khoái tức thì, thường dùng pha trà giải nhiệt, hỗ trợ tiêu hóa và thông mũi.',
    description: `Bạc hà (Mentha arvensis) là cây thân thảo thơm thuộc họ Hoa môi (Lamiaceae), chứa hàm lượng lớn tinh dầu tự nhiên mà thành phần chủ đạo là L-menthol.

Trong Đông y, bạc hà thuộc nhóm "tân lương giải biểu" (dùng các vị cay mát để làm dịu triệu chứng cảm nóng nhẹ). Trong đời sống giới trẻ hiện đại, lá bạc hà tươi và khô được dùng rộng rãi trong trà thảo mộc, nước detox và hương liệu thư giãn.

Nghiên cứu hiện đại ghi nhận menthol giúp làm dịu co thắt cơ trơn đường tiêu hóa và tạo cảm giác thông thoáng đường hô hấp.`,
    identification: {
      fresh: 'Thân vuông màu xanh lục hoặc hơi tím có lông mịn, lá mọc đối xứng, mép lá có răng cưa rõ, gân lá nổi rõ ở mặt dưới; vò nhẹ lá có mùi thơm the mát đặc trưng.',
      dried: 'Lá bạc hà sấy lạnh giữ được màu xanh xám dịu, giòn, mùi thơm menthol tự nhiên không bị ngai ngái.',
      lookalikeWarning: 'Phân biệt với cây Húng lủi (Mentha spicata – lá bầu hơn, mùi dịu ít the hơn) hoặc cây Kinh giới. Tuyệt đối tránh nhầm với các cây cỏ dại mọc xen không có thân vuông và mùi menthol.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Mentha arvensis)'
    },
    benefits: [
      { icon: '❄️', title: 'Tạo cảm giác mát dịu, tỉnh táo', desc: 'Menthol kích thích thụ thể cảm giác mát, giúp tinh thần tỉnh táo tự nhiên khi học tập, làm việc.' },
      { icon: '👃', title: 'Thông thoáng đường hô hấp', desc: 'Hơi ấm từ trà bạc hà giúp làm dịu cảm giác nghẹt mũi, khô cổ nhẹ.' },
      { icon: '🍽️', title: 'Hỗ trợ tiêu hóa nhẹ nhàng', desc: 'Giúp giảm cảm giác đầy bụng sau ăn nhờ tác động làm dịu co thắt nhẹ.' }
    ],
    usage: [
      { method: 'Trà bạc hà chanh ấm', detail: 'Hãm 1 thìa lá bạc hà khô (hoặc 6–8 lá tươi rửa sạch) với 200ml nước 85°C trong 4 phút, thêm lát chanh.' },
      { method: 'Nước detox giải nhiệt', detail: 'Kết hợp lá bạc hà tươi với vài lát dưa leo, chanh trong bình nước lọc giữ lạnh 1–2 giờ.' }
    ],
    cautions: [
      'CẢNH BÁO AN TOÀN: Không dùng tinh dầu bạc hà nguyên chất cho trẻ sơ sinh và trẻ nhỏ dưới 2 tuổi (menthol có thể gây ức chế hô hấp ở trẻ nhỏ).',
      'Người bị trào ngược dạ dày thực quản (GERD) nên hạn chế vì bạc hà có thể làm giãn cơ vòng thực quản dưới.',
      'Người đang ra nhiều mồ hôi, cơ thể suy nhược không nên uống trà bạc hà quá đặc.',
      'Không uống quá nhiều vào sát giờ đi ngủ nếu bạn nhạy cảm với cảm giác tỉnh táo của menthol.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Bạc hà (Herba Menthae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Mentha arvensis & Peppermint Digestive Relaxation Reviews.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [5],
    folklore: '💚 Nhiều gia đình trồng sẵn một chậu bạc hà nhỏ ở ban công vừa để hái lá pha trà, vừa giúp không gian có hương thơm dễ chịu.'
  },
  {
    id: 7,
    name: 'Sả Chanh',
    localNames: 'Sả ăn, Hương mao',
    scientific: 'Cymbopogon citratus',
    family: 'Poaceae (Họ Lúa / Hòa thảo)',
    emoji: '🌾',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Vỏ / Thân',
    natureGroup: 'am-nong',
    origin: 'Đông Nam Á, trồng phổ biến khắp Việt Nam',
    taste: 'Thơm mùi chanh, cay ấm nhẹ',
    nature: 'Tính ấm (Ôn)',
    meridian: 'Phế, Tỳ, Vị',
    natureExplain: 'Hương thơm tinh dầu giúp thư giãn, tính ấm nhẹ hỗ trợ tiêu hóa và làm ấm cơ thể.',
    summary: 'Loại cỏ thơm bản địa quen thuộc, chứa tinh dầu citral giúp thư giãn tinh thần, hỗ trợ tiêu hóa và làm nước xông dân gian.',
    description: `Sả chanh (Cymbopogon citratus) là thảo mộc thân quen trong cả ẩm thực lẫn y học dân gian Việt Nam. Phần củ (bẹ lá phình to gần gốc) và lá sả chứa tinh dầu giàu citral (65–85%) và myrcene.

Trong y học dân gian, sả thường có mặt trong nồi nước xông lá thơm (sả, lá bưởi, lá chanh, tía tô) khi thời tiết thay đổi. Với giới trẻ, trà sả kết hợp chanh mật ong hoặc bạc hà là thức uống thơm mát, dễ pha tại nhà.`,
    identification: {
      fresh: 'Cây mọc thành bụi, thân giả tạo thành từ các bẹ lá xếp khít màu trắng xanh hoặc hơi tím ở gốc; lá dài hẹp mép hơi ráp, vò nát có mùi chanh thơm nồng.',
      dried: 'Thân sả thái lát vát phơi khô có màu trắng ngà đến vàng rơm nhạt, giữ được mùi tinh dầu chanh nhẹ.',
      lookalikeWarning: 'Phân biệt với Sả Java / Sả xòe (Cymbopogon winterianus – chủ yếu dùng chưng cất tinh dầu đuổi muỗi, mùi hắc nồng hơn, ít dùng pha trà uống).',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Cymbopogon citratus)'
    },
    benefits: [
      { icon: '😌', title: 'Thư giãn hương thơm', desc: 'Hương citral tự nhiên mang lại cảm giác dễ chịu, giảm căng thẳng tinh thần.' },
      { icon: '🍽️', title: 'Hỗ trợ tiêu hóa nhẹ', desc: 'Thức uống từ sả ấm giúp giảm cảm giác đầy bụng, nặng nề sau bữa ăn.' },
      { icon: '🌬️', title: 'Xông hơi thư giãn', desc: 'Nước nấu từ sả giúp thông thoáng mũi họng khi xông hơi đúng cách.' }
    ],
    usage: [
      { method: 'Trà sả chanh mật ong', detail: 'Đập dập 2 tép sả tươi nấu với 300ml nước khoảng 7 phút, lọc lấy nước thêm chút mật ong và nước cốt chanh.' },
      { method: 'Nước xông thảo mộc', detail: 'Nấu sả đập dập cùng lá bưởi, lá chanh để xông hơi thư giãn 10 phút (giữ khoảng cách an toàn tránh bỏng hơi).' }
    ],
    cautions: [
      'Phụ nữ mang thai không nên uống trà sả đậm đặc hoặc dùng tinh dầu sả liều cao.',
      'Người có tiền sử dị ứng tinh dầu citral hoặc huyết áp thấp cần thận trọng.',
      'Tinh dầu sả nguyên chất phải pha loãng với dầu nền trước khi thoa ngoài da để tránh kích ứng.'
    ],
    references: [
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Cymbopogon citratus Phytochemistry and Safety.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [5],
    folklore: '🏠 Trong dân gian Việt, bụi sả góc vườn vừa là gia vị không thể thiếu vừa là nguyên liệu đầu tiên trong nồi lá xông giải cảm.'
  },
  {
    id: 8,
    name: 'Cam Thảo',
    localNames: 'Cam thảo bắc, Sinh cam thảo',
    scientific: 'Glycyrrhiza uralensis / glabra',
    family: 'Fabaceae (Họ Đậu)',
    emoji: '🫘',
    category: 'bo-khi',
    categoryName: 'Bổ khí',
    partUsed: 'Thân rễ / Củ',
    natureGroup: 'binh',
    origin: 'Trung Á, Trung Quốc, du nhập làm dược liệu',
    taste: 'Ngọt đậm tự nhiên',
    nature: 'Tính bình',
    meridian: '12 kinh (chính: Tâm, Phế, Tỳ, Vị)',
    natureExplain: 'Tính bình không quá nóng cũng không quá lạnh, đóng vai trò "người hòa giải" giúp các vị thảo mộc khác dịu nhẹ và hài hòa hơn.',
    summary: 'Được mệnh danh là "quốc lão" trong Đông y nhờ khả năng điều hòa tính vị của nhiều vị thuốc, làm dịu cổ họng và tạo vị ngọt tự nhiên.',
    description: `Cam thảo (Glycyrrhiza glabra / Glycyrrhiza uralensis) là một trong những dược liệu cổ điển phổ biến nhất. Bộ phận dùng là rễ và thân rễ phơi khô.

Hoạt chất đặc trưng của cam thảo là glycyrrhizin, có độ ngọt tự nhiên cao hơn nhiều lần đường mía nhưng không làm tăng đường huyết tức thời như đường tinh luyện. Trong các công thức trà thảo mộc hiện đại, 1–2 lát cam thảo giúp cân bằng vị đắng của tâm sen hoặc atiso.

Tuy nhiên, glycyrrhizin khi dùng liều cao kéo dài có thể gây giữ muối nước và tăng huyết áp, vì vậy luôn cần kiểm soát liều lượng.`,
    identification: {
      fresh: 'Cây bụi nhỏ họ Đậu, lá kép lông chim, rễ cái dài ăn sâu xuống đất, vỏ rễ màu nâu đỏ.',
      dried: 'Thường thái lát xéo hoặc lát tròn, mặt cắt màu vàng tươi có vân tia tủy rõ, nhiều bột, vị ngọt đậm đặc trưng.',
      lookalikeWarning: 'Cần phân biệt với "Cam thảo dây" (Abrus precatorius – cây dây leo, hạt màu đỏ đen CÓ ĐỘC TÍNH CAO, tuyệt đối không ăn hạt cam thảo dây) và "Cam thảo đất" (Scoparia dulcis).',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Glycyrrhiza glabra)'
    },
    benefits: [
      { icon: '🍬', title: 'Tạo vị ngọt thảo mộc tự nhiên', desc: 'Giúp các loại trà có vị đắng (tâm sen, khổ qua, atiso) trở nên dễ uống mà không cần đường tinh luyện.' },
      { icon: '🫁', title: 'Hỗ trợ làm dịu cổ họng', desc: 'Giúp làm dịu cảm giác khô rát họng nhẹ khi thời tiết hanh khô hoặc nói nhiều.' },
      { icon: '🤝', title: 'Điều hòa công thức trà', desc: 'Giúp các thành phần thảo mộc kết hợp hài hòa và êm dịu hơn cho dạ dày.' }
    ],
    usage: [
      { method: 'Phối hợp trong ấm trà', detail: 'Chỉ cần thêm 1–2 lát mỏng (khoảng 2g) cam thảo khô vào bình trà hoa cúc hoặc hồng trà.' },
      { method: 'Ngậm lát mỏng', detail: 'Ngậm 1 lát mỏng cam thảo khô khi cổ họng hơi khô rát.' }
    ],
    cautions: [
      'CẢNH BÁO AN TOÀN: Không dùng liên tục kéo dài quá 4 tuần; glycyrrhizin có thể gây giữ nước, phù nhẹ, hạ kali máu và tăng huyết áp.',
      'Người bị cao huyết áp, bệnh thận, suy tim hoặc đang dùng thuốc lợi tiểu KHÔNG nên tự ý sử dụng.',
      'Phụ nữ mang thai cần tránh dùng cam thảo liều cao.',
      'Tương tác thuốc: Tránh dùng chung với corticoid hoặc thuốc điều trị tim mạch (digoxin).'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Cam thảo (Radix Glycyrrhizae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Glycyrrhizin Safety, Hypertension & Electrolyte Balance.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [1, 4],
    folklore: '📜 Y văn cổ gọi cam thảo là "Quốc lão" vì sự điềm đạm, giúp kết nối và làm dịu tính gắt của nhiều vị thuốc khác.'
  },
  {
    id: 9,
    name: 'Quế',
    localNames: 'Quế thanh, Nhục quế, Quế Trà My',
    scientific: 'Cinnamomum cassia',
    family: 'Lauraceae (Họ Long não)',
    emoji: '🫙',
    category: 'am-bo',
    categoryName: 'Ấm bổ',
    partUsed: 'Vỏ / Thân',
    natureGroup: 'am-nong',
    origin: 'Yên Bái, Trà My – Quảng Nam (Việt Nam)',
    taste: 'Cay, ngọt, thơm nồng',
    nature: 'Tính đại nhiệt (Rất nóng)',
    meridian: 'Thận, Tỳ, Tâm, Can',
    natureExplain: 'Tính ấm nóng mạnh mẽ, phù hợp cho người hay sợ lạnh, giúp làm ấm cơ thể từ bên trong.',
    summary: 'Vỏ cây quế Việt Nam nổi tiếng với hàm lượng tinh dầu cao, hương thơm ấm áp, thường dùng pha trà mùa lạnh và gia vị ẩm thực.',
    description: `Quế Việt Nam (Cinnamomum cassia – đặc biệt là quế Yên Bái và quế Trà My) từ lâu đã được đánh giá cao nhờ hàm lượng tinh dầu cinnamaldehyde tự nhiên dồi dào.

Trong Đông y, nhục quế có tính đại nhiệt, vị cay ngọt, xếp trong nhóm các vị thuốc quý hỗ trợ làm ấm thận dương và tán hàn. Trong văn hóa đồ uống hiện đại, thanh quế kết hợp hồng trà, táo đỏ hoặc cam sấy tạo nên hương vị ấm áp rất được giới trẻ ưa chuộng vào mùa thu đông.

Lưu ý về loại quế: Quế Cassia (phổ biến tại Việt Nam và châu Á) chứa hàm lượng coumarin cao hơn Quế Ceylon (Cinnamomum verum), do đó cần tuân thủ liều lượng nhỏ khi dùng hàng ngày.`,
    identification: {
      fresh: 'Cây gỗ lớn thường xanh, lá mọc đối có 3 gân chính chạy dọc từ gốc lá lên chóp lá (đặc điểm nhận diện họ Quế); vỏ thân dày, có mùi cay thơm đặc trưng.',
      dried: 'Vỏ quế cuộn thành ống (thanh quế) màu nâu đỏ sẫm, mặt ngoài xám nâu nhẵn, mặt trong nâu đậm, vết bẻ có nhiều tinh dầu thơm nồng.',
      lookalikeWarning: 'Tránh mua bột quế pha tạp mùn cưa hoặc vỏ cây khác tẩm hương liệu. Chọn thanh quế nguyên vỏ rõ vân gỗ và mùi thơm tự nhiên.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Cinnamomum cassia)'
    },
    benefits: [
      { icon: '🔥', title: 'Làm ấm cơ thể mùa lạnh', desc: 'Hương thơm nồng ấm giúp xua tan cảm giác ớn lạnh khi trời mưa hoặc ngồi phòng điều hòa lâu.' },
      { icon: '☕', title: 'Tăng hương vị đồ uống', desc: 'Kết hợp hài hòa với hồng trà, cam sấy, gừng hoặc sữa hạt.' },
      { icon: '🧠', title: 'Hỗ trợ thư giãn khứu giác', desc: 'Mùi hương tinh dầu quế mang lại cảm giác ấm cúng, dễ chịu.' }
    ],
    usage: [
      { method: 'Hồng trà quế cam', detail: 'Hãm hồng trà cùng 1 mẩu nhỏ thanh quế (khoảng 2–3cm) và 1 lát cam vàng khô trong 5 phút.' },
      { method: 'Gia vị nấu ăn', detail: 'Dùng thanh quế rang sơ khi nấu nước dùng phở, món hầm để tạo hương thơm đặc trưng.' }
    ],
    cautions: [
      'CẢNH BÁO AN TOÀN: Không dùng cho người âm hư hỏa vượng (cơ thể hay nóng trong, táo bón, miệng khô, hay nổi mụn nhiệt).',
      'Phụ nữ mang thai KHÔNG nên tự ý dùng quế liều cao.',
      'Quế Cassia chứa coumarin — dùng quá nhiều có thể gây áp lực cho gan; không nên dùng quá 1–2g bột quế/ngày.',
      'Người đang dùng thuốc hạ đường huyết hoặc thuốc gan cần tham vấn bác sĩ.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Quế nhục (Cortex Cinnamomi).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'EFSA / PubMed: Coumarin Intake Guidelines for Cinnamomum cassia.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [7],
    folklore: '👑 Quế Trà My (Quảng Nam) xưa kia từng được xem là sản vật quý vùng sơn cước, nổi tiếng với hương thơm ngọt nồng đặc trưng.'
  },
  {
    id: 10,
    name: 'Lá Vông',
    localNames: 'Vông nem, Hải đồng bì (vỏ thân)',
    scientific: 'Erythrina variegata',
    family: 'Fabaceae (Họ Đậu)',
    emoji: '🍃',
    category: 'an-than',
    categoryName: 'An thần',
    partUsed: 'Lá',
    natureGroup: 'binh',
    origin: 'Việt Nam, Đông Nam Á',
    taste: 'Nhạt, hơi đắng nhẹ',
    nature: 'Tính bình',
    meridian: 'Tâm, Can',
    natureExplain: 'Tính bình dễ chịu, hướng tác động vào hệ thần kinh (Tâm) giúp làm dịu bớt sự kích thích, hỗ trợ dễ ngủ.',
    summary: 'Loại lá dân gian quen thuộc của người Việt (lá vông nem), thường được dùng nấu canh hoặc hãm uống hỗ trợ giấc ngủ.',
    description: `Lá vông nem (Erythrina variegata) là lá của cây vông nem — loài cây mọc phổ biến ở các vùng quê Việt Nam. Trong lá chứa alkaloid erythrin ở hàm lượng nhẹ có tác dụng làm dịu hệ thần kinh trung ương.

Trong ẩm thực dân gian, lá vông non còn được dùng luộc hoặc nấu canh ăn vào buổi tối. Trong y học cổ truyền, lá vông thường phối hợp với lạc tiên và tâm sen để tạo thức uống hỗ trợ người hay khó ngủ.

Điều tối quan trọng về mặt an toàn: chỉ sử dụng BỘ PHẬN LÁ đúng loài, tuyệt đối không ăn hạt vông nem.`,
    identification: {
      fresh: 'Cây thân gỗ có gai ngắn ở thân; lá kép gồm 3 lá chét hình tam giác rộng (lá chét giữa to hơn hai lá bên), màu xanh lục nhạt, không có răng cưa.',
      dried: 'Lá vông phơi khô giữ nguyên phiến lá mỏng màu xanh xám, vị nhạt, không có mùi lạ.',
      lookalikeWarning: 'CẢNH BÁO ĐỘC TÍNH: HẠT của cây vông nem chứa độc tố alkaloid mạnh, tuyệt đối KHÔNG được ăn hạt. Chỉ sử dụng phần lá non/lá bánh tẻ sạch.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Erythrina variegata)'
    },
    benefits: [
      { icon: '💤', title: 'Hỗ trợ dễ đi vào giấc ngủ', desc: 'Alkaloid nhẹ trong lá giúp cơ thể thư giãn vào buổi tối.' },
      { icon: '🥬', title: 'Thực phẩm dân gian lành tính', desc: 'Lá non có thể dùng nấu canh rau ăn cùng bữa tối.' },
      { icon: '😌', title: 'Hỗ trợ giảm bồn chồn nhẹ', desc: 'Phù hợp cho người hay suy nghĩ nhiều trước khi đi ngủ.' }
    ],
    usage: [
      { method: 'Hãm trà lá vông khô', detail: 'Dùng 5–8g lá vông khô rửa sạch hãm với nước sôi trong 10 phút, uống vào buổi tối.' },
      { method: 'Nấu canh lá vông non', detail: 'Dùng nắm lá vông non rửa sạch nấu canh tôm hoặc thịt băm ăn trong bữa cơm chiều.' }
    ],
    cautions: [
      'TUYỆT ĐỐI KHÔNG ăn hạt cây vông nem vì hạt có độc tố.',
      'Người huyết áp thấp, người đang lái xe hoặc vận hành máy móc ban ngày không nên uống trà lá vông.',
      'Phụ nữ mang thai và cho con bú cần tham vấn bác sĩ trước khi dùng.',
      'Không tự ý dùng vỏ cây vông (Hải đồng bì) thay cho lá vì liều lượng và công năng khác nhau.'
    ],
    references: [
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.',
      'Dược điển Việt Nam V – Chuyên luận Dược liệu dân gian.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [4],
    folklore: '🛌 Trong nếp sống làng quê Việt, nồi canh lá vông non hay ấm trà lá vông lạc tiên là bài thuốc dân dã quen thuộc giúp giấc ngủ êm ả.'
  },
  {
    id: 11,
    name: 'Kim Ngân Hoa',
    localNames: 'Nhẫn đông hoa, Ngân hoa',
    scientific: 'Lonicera japonica',
    family: 'Caprifoliaceae (Họ Kim ngân)',
    emoji: '🌸',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Hoa',
    natureGroup: 'han-mat',
    origin: 'Việt Nam, Đông Á',
    taste: 'Ngọt nhẹ, thơm dịu',
    nature: 'Tính hàn (Lạnh)',
    meridian: 'Phế, Vị, Tâm',
    natureExplain: 'Tính lạnh mạnh giúp thanh nhiệt cơ thể, thường dùng khi cơ thể có dấu hiệu nóng trong, rôm sảy hoặc khô họng.',
    summary: 'Nụ hoa dây leo có hương thơm dịu, nổi bật với thành phần acid chlorogenic và luteolin, thường dùng trong trà thanh nhiệt mùa hè.',
    description: `Kim ngân hoa (Lonicera japonica) là nụ hoa chưa nở (hoặc mới chớm nở) của cây dây leo kim ngân. Tên gọi "kim ngân" bắt nguồn từ đặc điểm hoa mới nở màu trắng (bạc - ngân), sau 1–2 ngày chuyển sang màu vàng (vàng - kim).

Các hoạt chất chính gồm acid chlorogenic, luteolin và tinh dầu thơm. Trong Đông y, kim ngân hoa được xếp vào nhóm thanh nhiệt giải độc, thường phối hợp cùng hoa cúc và cam thảo trong các loại trà giải nhiệt mùa hè.`,
    identification: {
      fresh: 'Dây leo quấn, lá mọc đối hình trứng thuôn; hoa mọc từng đôi ở kẽ lá, ống tràng dài chia 2 môi màu trắng hoặc vàng.',
      dried: 'Nụ hoa khô dài 2–3cm hình chùy hơi cong, màu vàng nâu hoặc xanh xám nhạt, phủ lớp lông tơ mịn, mùi thơm dịu.',
      lookalikeWarning: 'Tránh nhầm lẫn với hoa cây Lá ngón (Gelsemium elegans – hoa cũng màu vàng mọc thành chùm nhưng CỰC ĐỘC, gây tử vong nếu ăn/uống nhầm). Luôn mua dược liệu đã kiểm định nguồn gốc, không tự hái hoa dại ngoài rừng khi không có chuyên môn thực vật học.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Lonicera japonica)'
    },
    benefits: [
      { icon: '🔥', title: 'Thanh nhiệt mùa nóng', desc: 'Hỗ trợ làm mát cơ thể, giảm cảm giác nóng bứt rứt trong những ngày nắng gắt.' },
      { icon: '✨', title: 'Hỗ trợ làm dịu da nóng trong', desc: 'Thường có mặt trong các loại trà giải nhiệt cho người hay nổi rôm sảy hoặc mụn nhiệt nhẹ.' },
      { icon: '🛡️', title: 'Chống oxy hóa tự nhiên', desc: 'Acid chlorogenic hỗ trợ bảo vệ cơ thể trước các tác nhân oxy hóa.' }
    ],
    usage: [
      { method: 'Trà kim ngân hoa cúc', detail: 'Hãm 5g kim ngân hoa khô + 3 bông hoa cúc với 250ml nước nóng 90°C trong 5 phút.' },
      { method: 'Thức uống thanh mát', detail: 'Có thể thêm 1 lát cam thảo mỏng để tăng vị ngọt thanh nhẹ.' }
    ],
    cautions: [
      'CẢNH BÁO AN TOÀN ĐẶC BIỆT: Tuyệt đối không tự ý thu hái hoa dây leo ngoài tự nhiên để tránh nhầm lẫn với cây Lá ngón (Gelsemium elegans) cực độc.',
      'Tính hàn mạnh — người tỳ vị hư hàn (dễ đau bụng lạnh, tiêu chảy) không nên sử dụng.',
      'Không nên uống liên tục quá 2 tuần liền; phụ nữ đang kỳ kinh nguyệt hoặc mang thai cần tham vấn bác sĩ.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Kim ngân hoa (Flos Lonicerae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'Viện Dược liệu (2004), Tài liệu cảnh báo phân biệt cây thuốc và cây độc.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [1, 3],
    folklore: '🌺 Hoa kim ngân được yêu thích vì một cành hoa luôn có hai màu trắng và vàng song hành, tượng trưng cho sự hài hòa.'
  },
  {
    id: 12,
    name: 'Kỷ Tử',
    localNames: 'Câu kỷ tử, Khởi tử',
    scientific: 'Lycium barbarum',
    family: 'Solanaceae (Họ Cà)',
    emoji: '🔴',
    category: 'bo-khi',
    categoryName: 'Bổ khí',
    partUsed: 'Quả',
    natureGroup: 'binh',
    origin: 'Ninh Hạ (Trung Quốc), vùng núi cao Á Đông',
    taste: 'Ngọt thanh, hơi chua nhẹ',
    nature: 'Tính bình',
    meridian: 'Can, Thận',
    natureExplain: 'Tính bình ôn hòa, nuôi dưỡng phần tinh huyết và hỗ trợ thị lực (Can) cùng sức bền cơ thể (Thận).',
    summary: 'Quả mọng màu đỏ cam giàu zeaxanthin và polysaccharide, được mệnh danh là "superfood" phương Đông giúp bồi bổ nhẹ nhàng và hỗ trợ thị lực.',
    description: `Kỷ tử (Lycium barbarum) là quả chín phơi khô của cây câu kỷ. Trong Đông y, kỷ tử có vị ngọt, tính bình, quy kinh Can và Thận, thường kết hợp với hoa cúc, táo đỏ trong trà dưỡng sinh hàng ngày.

Khoa học dinh dưỡng hiện đại ghi nhận kỷ tử chứa lượng lớn zeaxanthin (carotenoid quan trọng cho điểm vàng võng mạc), vitamin C, khoáng chất và phức hợp polysaccharide (LBP).

Với giới trẻ làm việc văn phòng hoặc học tập cường độ cao, thêm một vài hạt kỷ tử vào tách trà hoa cúc tạo nên hương vị ngọt tự nhiên và sắc màu bắt mắt.`,
    identification: {
      fresh: 'Cây bụi nhỏ có cành mảnh, hoa tím nhạt hình chuông; quả mọng hình bầu dục màu đỏ cam tươi, dài 1–2cm.',
      dried: 'Quả khô nhăn nheo nhẹ, màu đỏ cam sậm tự nhiên (phần cuống còn chấm trắng nhỏ), mềm dẻo vừa phải, không ướt dính bất thường.',
      lookalikeWarning: 'Tránh mua kỷ tử nhuộm phẩm màu công nghiệp (nhận biết bằng cách ngâm nước ấm: kỷ tử thật cho nước màu vàng cam nhạt và quả nở đều; hàng nhuộm sẽ phai màu đỏ đậm gắt ngay lập tức).',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Lycium barbarum)'
    },
    benefits: [
      { icon: '👁️', title: 'Hỗ trợ bảo vệ thị lực', desc: 'Giàu zeaxanthin và lutein, hỗ trợ sức khỏe võng mạc cho người làm việc nhiều với màn hình.' },
      { icon: '🛡️', title: 'Chống oxy hóa & đề kháng', desc: 'Các polysaccharide tự nhiên và vitamin C hỗ trợ hệ miễn dịch khỏe mạnh.' },
      { icon: '🍵', title: 'Bồi bổ nhẹ nhàng hàng ngày', desc: 'Vị ngọt thanh giúp tách trà thảo mộc thêm hấp dẫn và giàu vi chất.' }
    ],
    usage: [
      { method: 'Trà hoa cúc kỷ tử', detail: 'Cho 10–15 hạt kỷ tử khô cùng 5 bông hoa cúc vào 250ml nước nóng 90°C, ủ 5 phút rồi thưởng thức.' },
      { method: 'Ăn trực tiếp hoặc nấu chè', detail: 'Có thể dùng 10–15g quả khô/ngày thêm vào yến mạch, sữa chua hoặc món chè dưỡng nhan.' }
    ],
    cautions: [
      'Người đang bị sốt, cảm cúm cấp tính hoặc đang có tình trạng viêm nhiễm cấp không nên dùng.',
      'Người tỳ vị yếu, hay tiêu chảy nên dùng lượng ít.',
      'Tương tác thuốc: Có thể tương tác với thuốc chống đông máu (warfarin), thuốc huyết áp hoặc tiểu đường — cần tham vấn bác sĩ nếu đang dùng thuốc điều trị.',
      'Liều tham khảo an toàn: Khoảng 10–15g/ngày (tương đương 20–30 hạt).'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Câu kỷ tử (Fructus Lycii).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Lycium barbarum (Goji Berry) Zeaxanthin & Safety Studies.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [6],
    folklore: '📖 Trong ẩm thực dưỡng sinh Á Đông, bộ ba "Hoa cúc – Kỷ tử – Táo đỏ" là công thức trà thanh tao quen thuộc của người làm việc trí óc.'
  },
  {
    id: 13,
    name: 'Lạc Tiên',
    localNames: 'Chùm bao, Dây nhãn lồng, Hồng tiên',
    scientific: 'Passiflora foetida',
    family: 'Passifloraceae (Họ Lạc tiên)',
    emoji: '🌿',
    category: 'an-than',
    categoryName: 'An thần',
    partUsed: 'Lá',
    natureGroup: 'han-mat',
    origin: 'Mọc tự nhiên và trồng phổ biến khắp Việt Nam',
    taste: 'Ngọt nhẹ, hơi đắng',
    nature: 'Tính mát',
    meridian: 'Tâm, Can',
    natureExplain: 'Giúp làm dịu sự hưng phấn quá mức của hệ thần kinh (Tâm) và giải nhiệt nhẹ cho cơ thể (Can).',
    summary: 'Dược liệu dân gian quen thuộc của Việt Nam, thường dùng phần ngọn non và dây lá phơi khô để hỗ trợ thư giãn và dễ ngủ.',
    description: `Lạc tiên (Passiflora foetida) là loài dây leo thân thảo quen thuộc ở các vùng quê Việt Nam, được ghi nhận trong Dược điển Việt Nam với công năng thanh nhiệt, an thần.

Các phân tích hóa thực vật cho thấy lạc tiên chứa nhóm flavonoid (vitexin, isovitexin) và alkaloid tự nhiên hàm lượng thấp giúp hỗ trợ giảm căng thẳng thần kinh nhẹ.

Tại nhiều địa phương, ngọn non lạc tiên còn được luộc ăn như rau xanh vào buổi tối, trong khi phần thân lá phơi khô dùng hãm trà thảo mộc.`,
    identification: {
      fresh: 'Dây leo có nhiều lông mềm bao phủ thân và lá; lá chia 3 thùy rõ; hoa màu trắng tím có vòng tua đặc trưng; quả tròn bọc trong lá bắc hình lưới như chiếc lồng đèn.',
      dried: 'Đoạn thân rỗng nhỏ cắt khúc kèm lá khô màu xanh xám, vẫn còn dấu tích lông tơ mảnh và tua cuốn.',
      lookalikeWarning: 'Tránh nhầm lẫn với các loài dây leo dại họ Bầu bí hoặc cây có nhựa mủ trắng. Chỉ thu hái cây có hoa và quả bọc lưới đặc trưng của chi Passiflora, không hái cây mọc ven đường có thuốc diệt cỏ.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Passiflora foetida)'
    },
    benefits: [
      { icon: '😴', title: 'Hỗ trợ giấc ngủ tự nhiên', desc: 'Flavonoid trong lạc tiên giúp làm dịu hệ thần kinh, phù hợp với người khó vào giấc do căng thẳng.' },
      { icon: '❄️', title: 'Thanh nhiệt nhẹ', desc: 'Tính mát giúp giải nhiệt, giảm cảm giác bứt rứt, nóng trong người.' },
      { icon: '🍵', title: 'Phối hợp trà an thần', desc: 'Thường kết hợp cùng tâm sen, lá vông để tăng hương vị thảo mộc dịu nhẹ.' }
    ],
    usage: [
      { method: 'Hãm trà lạc tiên buổi tối', detail: 'Dùng 10–15g thân lá lạc tiên khô rửa sạch, hãm với 300ml nước sôi trong 10 phút, uống trước khi ngủ 45 phút.' },
      { method: 'Ngọn non luộc hoặc nấu canh', detail: 'Dùng ngọn lạc tiên tươi luộc ăn trong bữa tối như một món rau dân dã.' }
    ],
    cautions: [
      'Không dùng cho người huyết áp thấp hoặc đang trong tình trạng mệt lả, thiếu tỉnh táo ban ngày.',
      'Phụ nữ mang thai, cho con bú và trẻ nhỏ không tự ý sử dụng kéo dài khi chưa có tư vấn chuyên môn.',
      'Tương tác thuốc: Có thể làm tăng tác dụng buồn ngủ nếu dùng chung với thuốc an thần, thuốc kháng histamin.',
      'Liều tham khảo: 8–16g dược liệu khô/ngày, không lạm dụng uống thay nước lọc cả ngày.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Lạc tiên (Herba Passiflorae foetidae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [4, 1],
    folklore: '🌙 Dân gian Việt Nam thường hái ngọn lạc tiên luộc ăn vào buổi tối hoặc sắc nước uống khi trằn trọc khó ngủ.'
  },
  {
    id: 14,
    name: 'Hoa Hòe',
    localNames: 'Hòe hoa, Hòe mễ (nụ hoa)',
    scientific: 'Styphnolobium japonicum',
    family: 'Fabaceae (Họ Đậu)',
    emoji: '🌼',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Hoa',
    natureGroup: 'han-mat',
    origin: 'Thái Bình, Hưng Yên, Nghệ An (Việt Nam)',
    taste: 'Đắng nhẹ, thơm dịu',
    nature: 'Tính hơi hàn (Mát)',
    meridian: 'Can, Đại tràng',
    natureExplain: 'Giúp làm mát hệ tuần hoàn, hạ bớt hỏa nhiệt và hỗ trợ độ bền thành mạch máu.',
    summary: 'Nụ hoa hòe giàu rutin (vitamin P) nổi tiếng với khả năng hỗ trợ sức bền thành mạch và thanh nhiệt cơ thể.',
    description: `Hoa hòe (Styphnolobium japonicum) được thu hái tốt nhất khi hoa còn ở dạng nụ chưa nở (gọi là Hòe mễ) vì lúc này hàm lượng hoạt chất rutin đạt mức cao nhất (có thể lên tới 15–20%).

Rutin là một flavonoid tự nhiên được y học hiện đại nghiên cứu rộng rãi nhờ khả năng hỗ trợ giảm tính thấm mao mạch và bảo vệ thành mạch máu trước stress oxy hóa.

Tại Việt Nam, Thái Bình là vùng trồng hoa hòe nổi tiếng lâu đời với chất lượng nụ hoa đều và thơm.`,
    identification: {
      fresh: 'Cây gỗ nhỡ, lá kép lông chim; nụ hoa nhỏ hình trứng thuôn mọc thành chùm ở đầu cành, màu xanh vàng nhạt.',
      dried: 'Nụ hoa khô dài 3–6mm, màu vàng lục hoặc vàng xám nhạt (nếu sao vàng sẽ có màu vàng sẫm và mùi thơm bùi), không lẫn nhiều cuống vụn.',
      lookalikeWarning: 'Phân biệt với nụ hoa Điệp hoặc các cây họ Đậu cảnh khác. Nụ hoa hòe chuẩn có mùi thơm bùi đặc trưng khi sao nhẹ và nước pha có màu vàng xanh trong.',
      imageSource: 'Tham chiếu hình thái thực vật: GBIF & Wikimedia Commons (Styphnolobium japonicum)'
    },
    benefits: [
      { icon: '🩸', title: 'Hỗ trợ sức bền thành mạch', desc: 'Rutin tự nhiên góp phần duy trì độ đàn hồi và sức bền của mao mạch.' },
      { icon: '🔥', title: 'Thanh nhiệt cơ thể', desc: 'Hỗ trợ làm dịu cảm giác nóng bừng, bứt rứt hoặc nhiệt miệng nhẹ.' },
      { icon: '🍵', title: 'Thức uống thanh tao', desc: 'Nước trà hoa hòe sao vàng có hương thơm bùi như cốm nhẹ, rất dễ uống.' }
    ],
    usage: [
      { method: 'Pha trà nụ hoa hòe sao vàng', detail: 'Dùng 5–10g nụ hoa hòe đã sao vàng thơm hãm với 250ml nước sôi 90°C trong 5–7 phút.' },
      { method: 'Phối hợp hoa cúc', detail: 'Kết hợp 5g hoa hòe + 5 bông hoa cúc khô giúp tăng hương thơm và vị thanh mát.' }
    ],
    cautions: [
      'Người có huyết áp thấp, cơ địa tỳ vị hư hàn (hay lạnh bụng, tiêu chảy) nên hạn chế dùng vì tính hơi hàn.',
      'Phụ nữ mang thai và người đang dùng thuốc hạ huyết áp cần tham vấn bác sĩ trước khi sử dụng.',
      'Không uống trà hoa hòe quá đặc vào lúc đói.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Hòe hoa (Flos Styphnolobii japonici immaturi).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Rutin from Sophora japonica & Vascular Integrity Reviews.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [1, 3],
    folklore: '🫖 Người Việt xưa thường sao vàng nụ hoa hòe để hãm nước uống thay trà vào những ngày nắng nóng.'
  },
  {
    id: 15,
    name: 'Rau Má',
    localNames: 'Tích tuyết thảo, Liên tiền thảo',
    scientific: 'Centella asiatica',
    family: 'Apiaceae (Họ Hoa tán)',
    emoji: '🍀',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Lá',
    natureGroup: 'han-mat',
    origin: 'Phổ biến khắp các tỉnh thành Việt Nam',
    taste: 'Ngọt nhẹ, hơi đắng hậu',
    nature: 'Tính hàn (Mát)',
    meridian: 'Can, Tỳ, Thận',
    natureExplain: 'Giúp giải nhiệt cơ thể nhanh, làm dịu tình trạng nóng trong và hỗ trợ làn da tươi tắn.',
    summary: 'Thảo mộc dân dã giàu triterpenoid (asiaticoside, madecassoside), vừa dùng làm nước uống giải nhiệt vừa được ứng dụng rộng rãi trong chăm sóc da.',
    description: `Rau má (Centella asiatica) là cây thân bò quen thuộc trong ẩm thực và y học cổ truyền Á Đông. Trong Đông y, rau má có vị đắng hơi ngọt, tính hàn, giúp thanh nhiệt, lợi tiểu.

Hoạt chất đặc trưng của rau má là nhóm triterpenoid (asiaticoside, asiatic acid, madecassoside) được nhiều nghiên cứu hiện đại ghi nhận về khả năng chống oxy hóa và hỗ trợ tổng hợp collagen, làm dịu da.

Với giới trẻ hay thức khuya, ăn đồ cay nóng, rau má sấy lạnh hoặc trà rau má là lựa chọn giải nhiệt rất phổ biến.`,
    identification: {
      fresh: 'Cây thân bò mảnh bén rễ ở các mấu; lá mọc cụm ở mấu, cuống dài, phiến lá hình thận hoặc tròn có mép khía tai bèo đều, gân lá hình chân vịt.',
      dried: 'Lá và cuống khô màu xanh xám tự nhiên, giòn nhẹ, giữ được mùi thơm thảo mộc tươi mát đặc trưng.',
      lookalikeWarning: 'Phân biệt kỹ với Rau má lá sen / Rau má dại (Hydrocotyle – lá tròn nguyên gắn cuống ở giữa như chiếc ô) hoặc cây mọc ở vùng nước ô nhiễm dễ nhiễm ký sinh trùng, kim loại nặng.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Centella asiatica)'
    },
    benefits: [
      { icon: '❄️', title: 'Giải nhiệt & thanh lọc', desc: 'Tính mát giúp giảm cảm giác nóng trong, khát nước trong những ngày oi bức.' },
      { icon: '✨', title: 'Hỗ trợ làn da khỏe mạnh', desc: 'Asiaticoside và chất chống oxy hóa giúp làm dịu da, hạn chế bứt rứt do nóng trong.' },
      { icon: '💧', title: 'Hỗ trợ lợi tiểu nhẹ', desc: 'Giúp cơ thể đào thải nhiệt ẩm qua đường tiết niệu.' }
    ],
    usage: [
      { method: 'Trà rau má khô / bột sấy lạnh', detail: 'Dùng 5–10g rau má khô hãm với 250ml nước nóng trong 5 phút, hoặc khuấy 3g bột rau má sấy lạnh với nước ấm.' },
      { method: 'Nước rau má tươi hợp vệ sinh', detail: 'Ngâm rửa thật kỹ bằng nước muối loãng trước khi xay; có thể thêm vài lát dứa hoặc đậu xanh để cân bằng tính hàn.' }
    ],
    cautions: [
      'Không uống nước rau má liên tục quá 4–6 tuần mỗi ngày; nên dùng ngắt quãng để tránh lạnh bụng.',
      'Người hay lạnh bụng, tiêu chảy, huyết áp thấp hoặc phụ nữ mang thai cần hạn chế sử dụng.',
      'Tương tác thuốc: Có thể ảnh hưởng nhẹ tới chuyển hóa thuốc tiểu đường, thuốc hạ mỡ máu hoặc thuốc an thần nếu dùng liều cao kéo dài.',
      'Tuyệt đối không dùng rau má tươi mọc ở khu vực cống rãnh hoặc chưa rửa sạch kỹ.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Rau má (Herba Centellae asiaticae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Centella asiatica (Gotu Kola) Triterpenes & Safety Review.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [3, 5],
    folklore: '🍀 Kinh nghiệm dân gian: "Nóng trong uống cốc rau má, nhớ chọn rau sạch và không uống quá nhiều vào buổi tối."'
  },
  {
    id: 16,
    name: 'Đinh Lăng',
    localNames: 'Cây gỏi cá, Nam dương sâm',
    scientific: 'Polyscias fruticosa',
    family: 'Araliaceae (Họ Nhân sâm)',
    emoji: '🌱',
    category: 'bo-khi',
    categoryName: 'Bổ khí',
    partUsed: 'Thân rễ / Củ',
    natureGroup: 'binh',
    origin: 'Nam Định, Hải Hậu và khắp Việt Nam',
    taste: 'Ngọt nhẹ, hơi đắng, thơm',
    nature: 'Tính bình (Hơi ấm)',
    meridian: 'Phế, Tỳ, Thận',
    natureExplain: 'Bồi bổ sinh lực nhẹ nhàng như một "nhân sâm bản địa", giúp giảm mệt mỏi mà không gây nóng bứt rứt.',
    summary: 'Được mệnh danh là "cây sâm của người Việt", rễ đinh lăng lá nhỏ chứa saponin và acid amin giúp hỗ trợ tăng sức bền và giảm suy nhược.',
    description: `Đinh lăng lá nhỏ (Polyscias fruticosa) thuộc họ Nhân sâm (Araliaceae), là cây thuốc quý rất phổ biến trong vườn nhà Việt Nam. Bộ phận có giá trị dược tính cao nhất là phần rễ củ của cây trồng từ 3–5 năm trở lên.

Các nghiên cứu của Viện Dược liệu và Học viện Quân y cho thấy rễ đinh lăng chứa saponin triterpen, vitamin nhóm B và nhiều acid amin thiết yếu giúp hỗ trợ tăng sức đề kháng và khả năng thích nghi với căng thẳng thể chất.

Phần lá đinh lăng non cũng thường được phơi khô sao nhẹ làm trà hoặc làm gối thảo mộc.`,
    identification: {
      fresh: 'Cây bụi nhỏ cao 1–2m, thân nhẵn ít phân nhánh; lá kép 3 lần lông chim xẻ thùy nhọn nhỏ (giống lá gỏi cá), mùi thơm nhẹ khi vò.',
      dried: 'Rễ củ thái lát phơi khô có vỏ màu vàng xám nhăn nhẹ, phần thịt trắng ngà, mùi thơm đặc trưng hơi giống sâm nhẹ.',
      lookalikeWarning: 'Phân biệt Đinh lăng lá nhỏ (Polyscias fruticosa – loại dùng làm thuốc) với các giống đinh lăng cảnh lá to, lá tròn, lá viền trắng vốn ít giá trị dược liệu hơn.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Polyscias fruticosa)'
    },
    benefits: [
      { icon: '💪', title: 'Hỗ trợ giảm mệt mỏi', desc: 'Các saponin và acid amin tự nhiên giúp cơ thể phục hồi sinh lực sau thời gian học tập, làm việc căng thẳng.' },
      { icon: '😴', title: 'Hỗ trợ giấc ngủ nhẹ nhàng', desc: 'Lá đinh lăng khô thường được phối hợp cùng lạc tiên để làm dịu thần kinh.' },
      { icon: '🛡️', title: 'Bồi bổ sức đề kháng', desc: 'Hỗ trợ tiêu hóa và nâng cao thể trạng ở người mới ốm dậy.' }
    ],
    usage: [
      { method: 'Trà rễ đinh lăng sao vàng', detail: 'Dùng 5–10g rễ đinh lăng thái lát mỏng sao vàng, hãm với 300ml nước sôi trong 10 phút.' },
      { method: 'Trà lá đinh lăng thanh nhẹ', detail: 'Dùng 10g lá đinh lăng khô hãm trà uống vào ban ngày để tỉnh táo nhẹ nhàng.' }
    ],
    cautions: [
      'Không dùng liều cao kéo dài (tránh vượt quá 15–20g rễ khô/ngày) vì hàm lượng saponin cao có thể gây buồn nôn, hoa mắt hoặc kích ứng tiêu hóa.',
      'Phụ nữ mang thai và trẻ nhỏ không tự ý dùng rễ đinh lăng.',
      'Không dùng rễ cây dưới 3 năm tuổi hoặc rễ bị ẩm mốc.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Đinh lăng (Radix Polysciadis fruticosae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [2, 6],
    folklore: '🌿 Hải Thượng Lãn Ông từng ví rễ đinh lăng lá nhỏ quý như một vị sâm bình dân trong vườn thuốc Nam.'
  },
  {
    id: 17,
    name: 'Tía Tô',
    localNames: 'Tử tô, É tía',
    scientific: 'Perilla frutescens',
    family: 'Lamiaceae (Họ Hoa môi)',
    emoji: '🟣',
    category: 'am-bo',
    categoryName: 'Ấm bổ',
    partUsed: 'Lá',
    natureGroup: 'am-nong',
    origin: 'Trồng phổ biến khắp Việt Nam',
    taste: 'Cay nhẹ, thơm nồng',
    nature: 'Tính ấm (Ôn)',
    meridian: 'Phế, Tỳ',
    natureExplain: 'Tính ấm giúp giải cảm lạnh nhẹ (tán hàn ở Phế) và làm ấm bụng khi ăn đồ lạnh (Tỳ).',
    summary: 'Lá thảo mộc quen thuộc chứa tinh dầu perillaldehyde và rosmarinic acid, hỗ trợ giữ ấm đường hô hấp, làm dịu bụng và chống oxy hóa.',
    description: `Tía tô (Perilla frutescens) vừa là rau gia vị hàng ngày vừa là vị thuốc giải biểu (làm ấm, ra mồ hôi nhẹ) quan trọng trong Đông y Việt Nam.

Lá tía tô chứa tinh dầu thơm (perillaldehyde, limonene) cùng các polyphenol như rosmarinic acid và luteolin. Nhiều nghiên cứu ghi nhận chiết xuất tía tô có khả năng hỗ trợ chống oxy hóa và làm dịu phản ứng nhạy cảm đường hô hấp.

Trong đời sống hiện đại, trà tía tô chanh mật ong được nhiều bạn trẻ ưa chuộng nhờ màu hồng tím bắt mắt và hương thơm dễ chịu.`,
    identification: {
      fresh: 'Cây thân thảo vuông có lông, lá mọc đối hình trứng nhọn đầu, mép khía răng cưa to; mặt trên màu xanh tím hoặc tím sẫm, mặt dưới màu tím tía rõ rệt.',
      dried: 'Lá khô cuộn nhẹ, giữ sắc tím nâu tự nhiên và hương thơm đặc trưng khi vò nhẹ.',
      lookalikeWarning: 'Phân biệt Tía tô (mặt dưới tím đậm, mép răng cưa sâu, thân vuông có mùi tía tô) với Kinh giới (lá thuôn nhỏ hơn, màu xanh lục, mùi kinh giới) hoặc các cây họ Hoa môi cảnh.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Perilla frutescens)'
    },
    benefits: [
      { icon: '🤧', title: 'Giữ ấm khi nhiễm lạnh nhẹ', desc: 'Tinh dầu ấm giúp cơ thể thư giãn, dễ chịu khi bị cảm lạnh, hắt hơi do gió lạnh.' },
      { icon: '🫄', title: 'Hỗ trợ tiêu hóa đồ lạnh', desc: 'Thường ăn hoặc uống kèm khi dùng hải sản, thực phẩm tính hàn để tránh đầy bụng.' },
      { icon: '🛡️', title: 'Chống oxy hóa tự nhiên', desc: 'Rosmarinic acid và anthocyanin tạo màu tím tự nhiên giúp bảo vệ tế bào.' }
    ],
    usage: [
      { method: 'Trà tía tô chanh ấm', detail: 'Hãm 5–7 lá tía tô tươi (hoặc 4g lá khô) với 200ml nước sôi trong 5 phút, vắt thêm vài giọt chanh sẽ chuyển sang màu hồng tím đẹp mắt.' },
      { method: 'Cháo hành tía tô', detail: 'Thái nhỏ lá tía tô tươi cho vào bát cháo nóng khi cơ thể mới chớm nhiễm lạnh.' }
    ],
    cautions: [
      'Người đang bị sốt cao ra nhiều mồ hôi, cơ địa nóng nhiệt (âm hư hỏa vượng) không nên uống nhiều nước tía tô.',
      'Không uống nước lá tía tô đun quá đặc liên tục hàng ngày trong thời gian dài.',
      'Người có tiền sử dị ứng với cây họ Hoa môi (Lamiaceae) cần thử lượng nhỏ trước.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Tử tô diệp (Folium Perillae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Perilla frutescens Rosmarinic Acid & Respiratory Comfort Studies.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [2, 5],
    folklore: '🥣 Bát cháo hành tía tô là món ăn giải cảm truyền thống gắn liền với ký ức văn hóa ẩm thực Việt Nam.'
  },
  {
    id: 18,
    name: 'Ngải Cứu',
    localNames: 'Thuốc cứu, Ngải diệp',
    scientific: 'Artemisia vulgaris',
    family: 'Asteraceae (Họ Cúc)',
    emoji: '🌿',
    category: 'am-bo',
    categoryName: 'Ấm bổ',
    partUsed: 'Lá',
    natureGroup: 'am-nong',
    origin: 'Phổ biến khắp Việt Nam',
    taste: 'Đắng, cay thơm',
    nature: 'Tính ấm (Ôn)',
    meridian: 'Can, Tỳ, Thận',
    natureExplain: 'Tính ấm giúp tán hàn, làm ấm vùng bụng dưới và hỗ trợ lưu thông khí huyết khi trời lạnh.',
    summary: 'Vị thảo mộc tính ấm lâu đời trong Đông y, thường dùng để làm ấm cơ thể, xông hơi thư giãn hoặc ngâm chân.',
    description: `Ngải cứu (Artemisia vulgaris) là vị thuốc quen thuộc với tính ấm, vị đắng cay, mùi thơm tinh dầu nồng đặc trưng (cineole, thujone).

Trong y học cổ truyền, ngải cứu được dùng cả đường uống lượng nhỏ lẫn dùng ngoài (chườm ấm, ngâm chân, cứu ngải) để hỗ trợ giảm cảm giác đau mỏi cơ khớp do lạnh ẩm.

Lưu ý quan trọng khi sử dụng là tinh dầu ngải cứu có chứa hoạt chất thujone nếu dùng liều quá cao hoặc kéo dài có thể gây kích ứng thần kinh, vì vậy cần tuân thủ liều tham khảo an toàn.`,
    identification: {
      fresh: 'Cây thân thảo có rãnh dọc; lá mọc so le không cuống, phiến lá xẻ thùy lông chim sâu; mặt trên màu xanh lục sẫm, mặt dưới phủ lớp lông trắng xám như nhung rất dễ nhận biết.',
      dried: 'Lá khô cuộn xoắn màu xanh xám, mặt dưới vẫn thấy rõ lớp tơ trắng bạc, mùi thơm tinh dầu hắc ấm.',
      lookalikeWarning: 'Tránh nhầm với cây Cúc tần hoặc cỏ dại họ Cúc có hình dáng lá tương tự nhưng mặt dưới không có lớp lông trắng mịn và mùi ngải đặc trưng. Tuyệt đối không hái cây mọc ven đường bị phun thuốc.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Artemisia vulgaris)'
    },
    benefits: [
      { icon: '🔥', title: 'Làm ấm cơ thể & xua lạnh', desc: 'Phù hợp cho người hay bị lạnh bụng, đau mỏi vai gáy khi thời tiết ẩm lạnh.' },
      { icon: '🦶', title: 'Ngâm chân thư giãn buổi tối', desc: 'Nước nấu lá ngải cứu cùng gừng và muối giúp bàn chân ấm áp, dễ ngủ hơn.' },
      { icon: '💨', title: 'Hỗ trợ lưu thông khí huyết', desc: 'Trong ẩm thực thường chế biến với lượng vừa phải để bồi bổ nhẹ nhàng.' }
    ],
    usage: [
      { method: 'Ngâm chân nước ngải cứu ấm', detail: 'Đun 1 nắm lá ngải cứu (tươi hoặc khô) với 1,5 lít nước và vài lát gừng trong 10 phút, pha ấm 40°C để ngâm chân 15 phút.' },
      { method: 'Trà ngải cứu liều nhẹ', detail: 'Chỉ dùng 3–5g lá khô hãm với 200ml nước sôi, không uống liên tục quá 1 tuần.' }
    ],
    cautions: [
      'KHÔNG dùng cho phụ nữ mang thai (đặc biệt 3 tháng đầu) vì ngải cứu có thể kích thích co bóp tử cung.',
      'Cảnh báo độc tính: Tinh dầu ngải cứu chứa thujone — tuyệt đối không uống nước sắc quá đặc hoặc dùng liên tục dài ngày vì có thể gây hại gan, chóng mặt, kích ứng thần kinh.',
      'Người bị rối loạn gan cấp tính, cơ địa nóng nhiệt hoặc dị ứng họ Cúc không nên sử dụng.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Ngải cứu (Folium Artemisiae vulgaris).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [2, 7],
    folklore: '🦶 Ngâm chân bằng nước lá ngải cứu ấm pha chút muối hạt là mẹo thư giãn cuối ngày được nhiều gia đình Việt áp dụng.'
  },
  {
    id: 19,
    name: 'Hà Thủ Ô Đỏ',
    localNames: 'Giao đằng, Dạ hợp',
    scientific: 'Fallopia multiflora',
    family: 'Polygonaceae (Họ Rau răm)',
    emoji: '🍠',
    category: 'bo-khi',
    categoryName: 'Bổ khí',
    partUsed: 'Thân rễ / Củ',
    natureGroup: 'am-nong',
    origin: 'Lai Châu, Lào Cai, Yên Bái, Nghệ An (Việt Nam)',
    taste: 'Đắng chát, hơi ngọt (sau chế biến)',
    nature: 'Tính hơi ấm',
    meridian: 'Can, Thận',
    natureExplain: 'Tác động vào Can và Thận, hỗ trợ bồi bổ tinh huyết, cải thiện tình trạng suy nhược cơ thể.',
    summary: 'Vị thuốc bổ nổi tiếng vùng núi phía Bắc, BẮT BUỘC phải bào chế kỹ (cửu chưng cửu sái với đậu đen) trước khi dùng để loại bỏ độc tính.',
    description: `Hà thủ ô đỏ (Fallopia multiflora) là dây leo sống lâu năm mọc ở vùng núi cao phía Bắc Việt Nam. Phần dùng làm thuốc là rễ củ phình to có màu nâu đỏ bên ngoài.

Trong y học cổ truyền, hà thủ ô đỏ dùng để bồi bổ Can Thận và hỗ trợ sức khỏe tóc, tuy nhiên điểm cực kỳ quan trọng về mặt an toàn là **không được dùng củ tươi hoặc củ sống chưa qua bào chế**.

Quá trình chế biến truyền thống (đồ với nước đậu đen nhiều lần) giúp giảm đáng kể hợp chất anthraquinone gây kích ứng đường ruột và giảm nguy cơ ảnh hưởng men gan.`,
    identification: {
      fresh: 'Dây leo thân quấn màu xanh tía nhẵn; lá mọc so le hình tim nhọn đầu, có bẹ chìa đặc trưng họ Rau răm; rễ củ hình khối không đều, vỏ nâu đỏ, mặt cắt ngang có các bó mạch xếp thành hình hoa cúc gỗ rõ nét.',
      dried: 'Miếng củ đã chế đậu đen có màu nâu đen sẫm, chắc nặng, vị bùi hơi chát ngọt, không còn vị chát gắt và nhựa sống.',
      lookalikeWarning: 'CẢNH BÁO NHẦM LẪN NGHIÊM TRỌNG: Rất hay bị làm giả hoặc nhầm lẫn với Củ Nâu (Dioscorea cirrhosa – mặt cắt không có vân hoa gỗ, nhiều nhựa chát gây táo bón nặng) hoặc Hà thủ ô trắng (Streptocaulon juventas – thân có nhựa mủ trắng, thuộc họ Thiên lý).',
      imageSource: 'Tham chiếu hình thái thực vật: GBIF & Wikimedia Commons (Fallopia multiflora)'
    },
    benefits: [
      { icon: '💪', title: 'Hỗ trợ bồi bổ tinh huyết', desc: 'Dược liệu đã chế đúng chuẩn giúp hỗ trợ cải thiện thể trạng mệt mỏi, suy nhược.' },
      { icon: '🖤', title: 'Hỗ trợ nuôi dưỡng tóc', desc: 'Thường có mặt trong các bài trà dưỡng sinh hỗ trợ chăm sóc sức khỏe nang tóc.' },
      { icon: '🩸', title: 'Chống oxy hóa tự nhiên', desc: 'Chứa stilbene glycoside (TSG) hỗ trợ bảo vệ tế bào trước lão hóa.' }
    ],
    usage: [
      { method: 'Chỉ sử dụng Hà thủ ô ĐÃ CHẾ ĐẬU ĐEN', detail: 'Dùng 5–10g lát hà thủ ô đỏ đã chế chín kỹ hãm cùng 300ml nước sôi trong bình giữ nhiệt 15 phút, kết hợp 2–3 hạt kỷ tử hoặc táo đỏ.' }
    ],
    cautions: [
      'CẢNH BÁO GAN: Tuyệt đối KHÔNG dùng Hà thủ ô đỏ sống (chưa chế) và ngừng ngay nếu có dấu hiệu vàng da, nước tiểu sẫm màu, mệt mỏi (nguy cơ tăng men gan do lạm dụng).',
      'Người có bệnh lý gan mật, đang dùng thuốc chuyển hóa qua gan, phụ nữ mang thai hoặc người đang tiêu chảy không được sử dụng.',
      'Không dùng chung với hành, tỏi, củ cải theo kiêng kỵ cổ truyền để tránh giảm hấp thu và gây đầy bụng.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Hà thủ ô đỏ chế (Radix Fallopiae multiflorae praeparata).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Polygonum multiflorum Processing & Hepatotoxicity Risk Assessments.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [6],
    folklore: '📚 Câu chuyện dân gian về "ông Hà Thủ Ô" gắn liền với bài học: dùng thuốc quý phải biết cách chế biến đúng phép mới an toàn.'
  },
  {
    id: 20,
    name: 'Diệp Hạ Châu',
    localNames: 'Chó đẻ răng cưa, Cây cau trời',
    scientific: 'Phyllanthus urinaria',
    family: 'Phyllanthaceae (Họ Diệp hạ châu)',
    emoji: '🌿',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Lá',
    natureGroup: 'han-mat',
    origin: 'Mọc phổ biến khắp Việt Nam',
    taste: 'Đắng, hơi ngọt hậu',
    nature: 'Tính mát (Hơi hàn)',
    meridian: 'Can, Đởm',
    natureExplain: 'Tác động trực tiếp vào gan mật (Can, Đởm) để giải nhiệt, giảm tình trạng nóng trong và hỗ trợ tiêu hóa chất béo.',
    summary: 'Loài thảo mộc nhỏ với hàng quả tròn mọc thẳng tắp dưới mặt lá, được nghiên cứu nhiều về khả năng hỗ trợ bảo vệ tế bào gan.',
    description: `Diệp hạ châu (Phyllanthus urinaria), dân gian gọi là cây chó đẻ răng cưa, rất dễ nhận biết nhờ những hạt quả tròn nhỏ xếp thành hàng dưới mặt dưới của cành lá.

Thành phần hóa học của diệp hạ châu giàu lignan (phyllanthin, hypophyllanthin) và flavonoid, được nhiều công trình trong và ngoài nước nghiên cứu về tác dụng chống oxy hóa và hỗ trợ chức năng gan.

Tuy nhiên, do có tính mát khá mạnh và vị đắng, không nên lạm dụng uống hàng ngày liên tục trong thời gian dài.`,
    identification: {
      fresh: 'Cây thân thảo nhỏ cao 20–50cm, cành xòe ngang trông như lá kép; lá nhỏ xếp 2 dãy sát nhau; đặc trưng nhất là quả tròn nhỏ có gai mịn mọc sát dọc mặt dưới các lá.',
      dried: 'Cả cây phơi khô cắt đoạn màu xanh nâu nhạt, vị đắng rõ rệt, nhiều lá nhỏ rụng vụn tự nhiên.',
      lookalikeWarning: 'Phân biệt Diệp hạ châu đắng thân xanh/hơi tía (Phyllanthus urinaria – quả có khía mờ) với một số cây cỏ sữa (có nhựa mủ trắng khi ngắt thân — không dùng thay thế) hoặc Diệp hạ châu thân xanh ngọt (P. amarus).',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Phyllanthus urinaria)'
    },
    benefits: [
      { icon: '🫀', title: 'Hỗ trợ chức năng gan', desc: 'Phyllanthin và chất chống oxy hóa hỗ trợ giảm áp lực oxy hóa cho tế bào gan.' },
      { icon: '🔥', title: 'Thanh nhiệt, giảm nóng trong', desc: 'Hỗ trợ làm dịu tình trạng nổi mụn nhọt, bứt rứt do nóng gan.' },
      { icon: '💧', title: 'Lợi tiểu nhẹ', desc: 'Hỗ trợ đào thải nhiệt độc qua đường tiết niệu.' }
    ],
    usage: [
      { method: 'Hãm trà liều ngắn ngày', detail: 'Dùng 5–8g diệp hạ châu khô rửa sạch, hãm với 300ml nước sôi 10 phút. Nên dùng đợt ngắn 7–10 ngày rồi nghỉ.' }
    ],
    cautions: [
      'KHÔNG dùng cho phụ nữ mang thai vì có thể gây co bóp tử cung.',
      'Người có tỳ vị hư hàn (hay lạnh bụng, tiêu chảy), người huyết áp thấp hoặc đang bị thiếu máu không nên dùng.',
      'Tương tác thuốc: Có thể làm hạ đường huyết hoặc huyết áp quá mức nếu dùng chung với thuốc điều trị tiểu đường, huyết áp.',
      'Không uống kéo dài liên tục nhiều tháng vì có thể gây lạnh tỳ vị và giảm hồng cầu nhẹ theo khuyến cáo YHCT.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Diệp hạ châu đắng (Herba Phyllanthi urinariae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Phyllanthus urinaria Lignan & Hepatoprotective Studies.'
    ],
    reviewer: 'ThS. DS. Nguyễn Minh Khuê (ĐH Dược Hà Nội)',
    relatedProducts: [3],
    folklore: '🌿 Tên gọi "Diệp hạ châu" xuất phát từ hình ảnh những quả tròn nhỏ như viên ngọc mọc ngay bên dưới phiến lá.'
  },
  {
    id: 21,
    name: 'Cỏ Ngọt',
    localNames: 'Cúc ngọt, Cỏ mật',
    scientific: 'Stevia rebaudiana',
    family: 'Asteraceae (Họ Cúc)',
    emoji: '🍃',
    category: 'thanh-nhiet',
    categoryName: 'Thanh nhiệt',
    partUsed: 'Lá',
    natureGroup: 'han-mat',
    origin: 'Lâm Đồng, Hà Giang, Hòa Bình (Việt Nam)',
    taste: 'Ngọt đậm tự nhiên, không năng lượng',
    nature: 'Tính mát',
    meridian: 'Phế, Vị',
    natureExplain: 'Tạo vị ngọt thanh mát tự nhiên thay thế đường tinh luyện mà không sinh nhiệt hay tăng calo.',
    summary: 'Chất tạo ngọt thảo mộc không calo chứa stevioside (ngọt gấp ~200 lần đường mía), giúp tách trà thảo mộc dễ uống và thân thiện với người ăn kiêng.',
    description: `Cỏ ngọt (Stevia rebaudiana) có nguồn gốc từ Nam Mỹ nhưng đã được trồng thích nghi rất tốt tại các vùng cao Việt Nam như Đà Lạt, Hòa Bình, Hà Giang.

Lá cỏ ngọt chứa nhóm glycoside tự nhiên (stevioside, rebaudioside A) tạo vị ngọt đậm nhưng hầu như không chứa calo và không làm tăng đường huyết sau khi uống.

Trong các set trà thảo mộc dành cho giới trẻ (như trà Bạc hà chanh sả, trà Atiso), chỉ cần 1–2 lá cỏ ngọt khô đã đủ làm dịu vị đắng của thảo mộc mà không cần thêm đường trắng.`,
    identification: {
      fresh: 'Cây thân thảo mọc thành bụi nhỏ; lá mọc đối hình mũi mác thuôn dài, nửa trên mép lá có răng cưa thưa; nếm thử một mẩu lá thấy vị ngọt đậm kéo dài.',
      dried: 'Lá khô nguyên hoặc cắt mảnh màu xanh xám, mỏng nhẹ, giữ nguyên vị ngọt gắt đặc trưng khi nếm.',
      lookalikeWarning: 'Tránh nhầm với các cây cỏ dại họ Cúc không có vị ngọt. Nên chọn lá cỏ ngọt sấy xanh tự nhiên, không bị ẩm mốc đen.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Stevia rebaudiana)'
    },
    benefits: [
      { icon: '🍯', title: 'Tạo ngọt tự nhiên 0 calo', desc: 'Giúp trà thảo mộc dễ uống hơn mà không lo nạp thêm đường tinh luyện gây tăng cân hay nổi mụn.' },
      { icon: '❄️', title: 'Thanh nhiệt, dịu cổ họng', desc: 'Tính mát giúp giảm cảm giác khát nước, khô rát họng nhẹ.' },
      { icon: '🩺', title: 'Thân thiện đường huyết', desc: 'Phù hợp cho người theo chế độ ăn ít đường (low-sugar / eat clean).' }
    ],
    usage: [
      { method: 'Phối hợp làm dịu vị trà', detail: 'Chỉ cần cho 1–2 lá cỏ ngọt khô (khoảng 0,5g) vào ấm trà atiso, trà đắng hoặc trà bạc hà để tạo vị ngọt thanh.' }
    ],
    cautions: [
      'Chỉ dùng lượng rất nhỏ để điều vị (1–2 lá/ấm), cho quá nhiều sẽ gây vị ngọt gắt và hơi ngái ở hậu vị.',
      'Người bị dị ứng với phấn hoa họ Cúc (Asteraceae) hoặc người huyết áp thấp nên thận trọng khi dùng lượng lớn.',
      'Không lạm dụng thay thế hoàn toàn chế độ dinh dưỡng cân bằng.'
    ],
    references: [
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.',
      'PubMed (NIH): Stevia rebaudiana Steviol Glycosides Safety & Glycemic Response.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [5, 3],
    folklore: '🍯 Chỉ một nhúm nhỏ lá cỏ ngọt trong ấm trà đã giúp thế hệ trẻ dễ dàng làm quen với những vị thuốc có hậu đắng.'
  },
  {
    id: 22,
    name: 'Trần Bì (Vỏ Quýt)',
    localNames: 'Quất bì, Vỏ quýt khô để lâu năm',
    scientific: 'Citrus reticulata',
    family: 'Rutaceae (Họ Cam)',
    emoji: '🍊',
    category: 'am-bo',
    categoryName: 'Ấm bổ',
    partUsed: 'Vỏ / Thân',
    natureGroup: 'am-nong',
    origin: 'Bắc Sơn (Lạng Sơn), Đồng Tháp, Hà Tĩnh (Việt Nam)',
    taste: 'Cay, hơi đắng, thơm dịu',
    nature: 'Tính ấm (Ôn)',
    meridian: 'Tỳ, Phế',
    natureExplain: 'Hương tinh dầu ấm giúp thông thoáng đường tiêu hóa (Tỳ) giảm đầy bụng và hỗ trợ làm sạch đờm nhẹ (Phế).',
    summary: 'Vỏ quýt chín phơi khô để lâu năm chứa tinh dầu limonene và hesperidin, nổi tiếng với công năng hỗ trợ tiêu hóa và giảm đầy hơi.',
    description: `Trần bì là vỏ quả quýt chín (Citrus reticulata) được phơi khô và bảo quản càng lâu năm càng quý (chữ "Trần" nghĩa là để lâu, giúp giảm bớt tính cay ráo ban đầu của vỏ tươi).

Trong vỏ quýt khô giàu tinh dầu (d-limonene) cùng flavonoid quý là hesperidin và nobiletin. Theo Đông y, trần bì có công năng "lý khí kiện tỳ", tức là giúp khí huyết ở hệ tiêu hóa lưu thông trơn tru, giảm đầy chướng sau bữa ăn.

Trong pha chế trà hiện đại, một sợi trần bì nhỏ làm dậy mùi thơm cam chanh ấm áp cực kỳ thư giãn.`,
    identification: {
      fresh: 'Vỏ quả quýt chín màu cam vàng tươi, mặt ngoài nhiều túi tiết tinh dầu nhỏ li ti; mặt trong màu trắng xốp.',
      dried: 'Vỏ khô cắt sợi hoặc miếng cong màu nâu cam đến nâu sẫm, dẻo dai nhẹ, mặt trong ngà trắng vàng có các mạch xơ rõ, mùi thơm cam quýt trầm ấm (không hắc mùi hóa chất bảo quản vỏ).',
      lookalikeWarning: 'Không tự ý dùng vỏ quýt mua ngoài chợ chưa rõ nguồn gốc vì vỏ cam quýt tươi thường tồn dư sáp bóng và thuốc bảo vệ thực vật. Cần dùng nguyên liệu từ vùng trồng sạch đã kiểm định.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Citrus reticulata)'
    },
    benefits: [
      { icon: '🫄', title: 'Hỗ trợ giảm đầy hơi, chướng bụng', desc: 'Tinh dầu tự nhiên giúp kích thích tiêu hóa nhẹ nhàng sau bữa ăn nhiều dầu mỡ.' },
      { icon: '🫁', title: 'Làm dịu cổ họng, giảm đờm nhẹ', desc: 'Hơi ấm và hương tinh dầu dễ chịu cho người ho nhẹ do lạnh.' },
      { icon: '🍵', title: 'Tăng hương vị cho tách trà', desc: 'Phối hợp rất hợp với hồng trà, trà gừng hoặc trà phổ nhĩ.' }
    ],
    usage: [
      { method: 'Trà trần bì gừng ấm', detail: 'Dùng 3–5g trần bì thái sợi hãm với 250ml nước sôi cùng 2 lát gừng trong 5 phút.' },
      { method: 'Hãm cùng hồng trà', detail: 'Thêm 2 sợi trần bì vào ấm hồng trà để tạo hương cam quýt thanh tao.' }
    ],
    cautions: [
      'Người đang bị ho khan do âm hư (họng khô rát, không có đờm), người nóng trong, ra mồ hôi trộm không nên dùng nhiều.',
      'Không dùng vỏ quýt có đốm mốc trắng/xanh hoặc có mùi hắc hóa chất.',
      'Người đang bị viêm loét dạ dày cấp nên dùng lượng ít sau khi ăn.'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Trần bì (Pericarpium Citri reticulatae perenne).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Citrus reticulata Peel Hesperidin & Digestive Motility Studies.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [7, 2],
    folklore: '🍊 Dân gian có câu: "Bán hạ, Trần bì để càng lâu càng tốt" — nhắc đến nghệ thuật ủ khô thảo mộc giúp hương vị trầm dịu và an toàn hơn.'
  },
  {
    id: 23,
    name: 'Táo Đỏ (Đại Táo)',
    localNames: 'Hồng táo, Táo tàu',
    scientific: 'Ziziphus jujuba',
    family: 'Rhamnaceae (Họ Táo ta)',
    emoji: '🫘',
    category: 'bo-khi',
    categoryName: 'Bổ khí',
    partUsed: 'Quả',
    natureGroup: 'am-nong',
    origin: 'Tân Cương, vùng ôn đới Á Đông',
    taste: 'Ngọt đậm, thơm bùi',
    nature: 'Tính ấm (Ôn)',
    meridian: 'Tỳ, Vị',
    natureExplain: 'Nuôi dưỡng hệ tiêu hóa (Tỳ, Vị), làm dịu vị gắt của các vị thuốc khác và hỗ trợ bồi bổ nhẹ nhàng.',
    summary: 'Quả chín sấy khô giàu vitamin C, sắt và polysaccharide, thường đóng vai trò "chất điều hòa" giúp trà hoa cúc, kỷ tử thêm ngọt thơm.',
    description: `Táo đỏ (Ziziphus jujuba) là quả chín phơi khô của cây táo tàu. Trong các bài thuốc cổ truyền, táo đỏ thường đi kèm với gừng tươi để điều hòa tỳ vị và làm dịu tính cay nóng hoặc đắng của các vị thuốc khác.

Về mặt dinh dưỡng, táo đỏ chứa hàm lượng cao chất chống oxy hóa, vitamin C, kali và hợp chất triterpenic acid cùng saponin hỗ trợ thư giãn nhẹ nhàng.

Đây là một trong những nguyên liệu được giới trẻ yêu thích nhất trong các set trà dưỡng nhan, trà hoa cúc kỷ tử.`,
    identification: {
      fresh: 'Quả hình bầu dục dài 2–4cm, khi non màu xanh, khi chín chuyển dần sang đỏ nâu bóng.',
      dried: 'Quả khô màu đỏ nâu sậm, vỏ nhăn đều, thịt quả bên trong màu vàng nâu xốp mềm, vị ngọt bùi tự nhiên (không có mùi khét lưu huỳnh).',
      lookalikeWarning: 'Chọn táo đỏ khô tự nhiên không ẩm ướt chảy nước hay tẩm đường hóa học quá ngọt gắt. Nên thái lát mỏng và bỏ hạt trước khi hãm trà để chiết xuất hương vị tốt nhất.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Ziziphus jujuba)'
    },
    benefits: [
      { icon: '💪', title: 'Bồi bổ nhẹ nhàng', desc: 'Cung cấp năng lượng lành mạnh và vi chất tự nhiên cho người hay mệt mỏi.' },
      { icon: '😴', title: 'Hỗ trợ thư giãn tinh thần', desc: 'Các flavonoid và saponin trong táo đỏ góp phần hỗ trợ giấc ngủ êm dịu.' },
      { icon: '🍵', title: 'Điều vị cho trà thảo mộc', desc: 'Tạo độ ngọt thanh tự nhiên, giúp tách trà thơm ngon không cần đường.' }
    ],
    usage: [
      { method: 'Trà Táo đỏ – Kỷ tử – Hoa cúc', detail: 'Thái lát 2–3 quả táo đỏ (bỏ hạt), hãm cùng 10 hạt kỷ tử và 5 bông hoa cúc với 300ml nước sôi trong 5–7 phút.' },
      { method: 'Trà Táo đỏ Gừng ấm', detail: 'Đun 3 quả táo đỏ thái lát với 3 lát gừng tươi trong 10 phút uống ấm buổi sáng.' }
    ],
    cautions: [
      'Người bị tiểu đường cần kiểm soát số lượng (do hàm lượng đường tự nhiên trong quả khô cao).',
      'Người đang bị đầy bụng, khó tiêu nặng, có đờm ẩm nhiều hoặc sâu răng cấp nên hạn chế.',
      'Liều tham khảo: Khoảng 2–4 quả/ngày (10–20g).'
    ],
    references: [
      'Dược điển Việt Nam V – Chuyên luận Đại táo (Fructus Ziziphi jujubae).',
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'PubMed (NIH): Ziziphus jujuba Polysaccharides & Sleep Quality Studies.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [6, 1],
    folklore: '🍎 "Mỗi ngày ba quả táo đỏ" là câu nói truyền miệng phổ biến về thói quen dưỡng sinh nhẹ nhàng của người Á Đông.'
  },
  {
    id: 24,
    name: 'Hoa Nhài',
    localNames: 'Hoa lài, Mạt lỵ hoa',
    scientific: 'Jasminum sambac',
    family: 'Oleaceae (Họ Nhài)',
    emoji: '🤍',
    category: 'an-than',
    categoryName: 'An thần',
    partUsed: 'Hoa',
    natureGroup: 'am-nong',
    origin: 'Hà Nội, Hưng Yên, Lâm Đồng (Việt Nam)',
    taste: 'Ngọt nhẹ, cay thơm thanh khiết',
    nature: 'Tính ấm nhẹ',
    meridian: 'Tỳ, Vị, Can',
    natureExplain: 'Hương thơm tự nhiên giúp thư giãn đầu óc (hành khí giải uất) và làm ấm nhẹ dạ dày.',
    summary: 'Loài hoa trắng tinh khiết giàu tinh dầu thơm linalool và benzyl acetate, nổi tiếng trong văn hóa ướp trà Việt Nam và hỗ trợ giảm căng thẳng.',
    description: `Hoa nhài (Jasminum sambac) gắn liền với nghệ thuật ướp trà truyền thống tinh tế của người Việt. Nụ hoa nhài thường được hái vào chiều muộn khi chuẩn bị hé nở để giữ trọn lượng tinh dầu thơm nhất.

Các nghiên cứu về liệu pháp hương thơm (aromatherapy) ghi nhận mùi hương tự nhiên từ tinh dầu hoa nhài (linalool, benzyl acetate) giúp làm dịu nhịp tim, giảm cảm giác lo âu nhẹ và cải thiện tâm trạng.

Trà hoa nhài khô có màu nước vàng nhạt thanh tao, rất dễ uống cho người mới bắt đầu làm quen với trà thảo mộc.`,
    identification: {
      fresh: 'Cây bụi nhỏ, lá mọc đối hình bầu dục bóng xanh; hoa mọc thành chùm nhỏ ở đầu cành, cánh hoa trắng muốt xếp 1 hoặc nhiều lớp, tỏa hương thơm ngát về đêm.',
      dried: 'Nụ hoặc bông hoa khô màu trắng ngà đến vàng kem nhạt, cánh hoa nguyên vẹn, mùi thơm hoa nhài dịu tự nhiên (không nồng gắt mùi hương liệu tổng hợp).',
      lookalikeWarning: 'CẢNH BÁO QUAN TRỌNG: Không nhầm lẫn với cây Lá ngón (Gelsemium elegans – hoa vàng mọc thành xim, rất độc) hoặc hoa Nhài cảnh trồng công viên có phun thuốc trừ sâu. Chỉ dùng nụ hoa nhài trắng sạch chuyên dùng ướp trà thực phẩm.',
      imageSource: 'Tham chiếu hình thái thực vật: Wikimedia Commons & GBIF (Jasminum sambac)'
    },
    benefits: [
      { icon: '😌', title: 'Thư giãn tinh thần qua hương thơm', desc: 'Linalool tự nhiên giúp xoa dịu căng thẳng, mang lại cảm giác nhẹ nhàng sau giờ làm.' },
      { icon: '🫄', title: 'Hỗ trợ tiêu hóa nhẹ', desc: 'Tính ấm nhẹ giúp giảm cảm giác đầy bụng khi uống ấm sau bữa ăn.' },
      { icon: '🛡️', title: 'Chống oxy hóa dịu nhẹ', desc: 'Chứa polyphenol tự nhiên hỗ trợ bảo vệ tế bào.' }
    ],
    usage: [
      { method: 'Trà hoa nhài thanh hương', detail: 'Dùng 6–8 bông hoa nhài khô hãm với 200ml nước nóng 85°C trong 3–4 phút (không dùng nước sôi 100°C để tránh mất hương hoa).' },
      { method: 'Phối hợp trà xanh hoặc hoa cúc', detail: 'Thêm 4 bông hoa nhài vào ấm trà hoa cúc để tăng tầng hương thơm thư giãn.' }
    ],
    cautions: [
      'Không uống trà hoa nhài khi bụng đang quá đói.',
      'Người có cơ địa quá nhạy cảm với phấn hoa hoặc phụ nữ mang thai nên dùng lượng loãng vừa phải.',
      'Tránh mua hoa nhài sấy có mùi thơm hắc bất thường (nguy cơ tẩm hương liệu hóa học).'
    ],
    references: [
      'GS. Đỗ Tất Lợi (2004), Những cây thuốc và vị thuốc Việt Nam.',
      'Viện Dược liệu (2004), Cây thuốc và động vật làm thuốc ở Việt Nam.',
      'PubMed (NIH): Jasminum sambac Essential Oil Linalool & Relaxation Studies.'
    ],
    reviewer: 'BS. YHCT. Trần Hoàng Nam',
    relatedProducts: [1, 6],
    folklore: '🤍 Trong văn hóa thưởng trà Việt Nam, trà ướp hoa nhài mang vẻ đẹp thanh tao, nhẹ nhàng và gắn kết những câu chuyện trò.'
  }
];

const HERB_CATEGORIES = [
  { id: 'all', name: 'Tất cả công dụng', emoji: '🌿' },
  { id: 'an-than', name: 'An thần', emoji: '😴' },
  { id: 'thanh-nhiet', name: 'Thanh nhiệt', emoji: '❄️' },
  { id: 'am-bo', name: 'Ấm bổ', emoji: '🔥' },
  { id: 'bo-khi', name: 'Bổ khí', emoji: '💪' }
];

const HERB_PARTS = [
  { id: 'all', name: 'Tất cả bộ phận' },
  { id: 'Hoa', name: '🌼 Hoa' },
  { id: 'Lá', name: '🍃 Lá' },
  { id: 'Thân rễ / Củ', name: '🫚 Thân rễ / Củ' },
  { id: 'Vỏ / Thân', name: '🌾 Vỏ / Thân' },
  { id: 'Phôi hạt', name: '🪷 Phôi hạt' },
  { id: 'Quả', name: '🔴 Quả' }
];

const HERB_NATURES = [
  { id: 'all', name: 'Tất cả tính vị' },
  { id: 'han-mat', name: '❄️ Tính Hàn / Mát' },
  { id: 'binh', name: '⚖️ Tính Bình (Trung tính)' },
  { id: 'am-nong', name: '🔥 Tính Ấm / Nóng' }
];

// Từ điển Bình dân hóa Thuật ngữ Đông y
const TCM_GLOSSARY = [
  {
    term: 'Tính Hàn / Mát vs. Ấm / Nóng (Tứ khí)',
    modern: 'Mức độ tác động nhiệt lên cơ thể',
    explain: 'Không phải nhiệt độ nước uống! "Tính mát/hàn" (như Atiso, Hoa cúc) giúp cơ thể hạ nhiệt khi bị nóng trong; "Tính ấm/nóng" (như Gừng, Quế) giúp làm ấm bụng và tay chân lạnh.'
  },
  {
    term: 'Quy kinh (Tâm, Can, Tỳ, Phế, Thận)',
    modern: '"Địa chỉ đích" mà dược liệu ưu tiên tác động',
    explain: 'Cho biết vị thảo mộc đó hướng tác động chính vào hệ cơ quan nào: Phế (hô hấp), Tỳ/Vị (tiêu hóa), Tâm (thần kinh/giấc ngủ), Can (gan/mắt/cảm xúc), Thận (sinh lực/tiết niệu).'
  },
  {
    term: 'Tỳ vị hư hàn',
    modern: 'Hệ tiêu hóa nhạy cảm, dễ lạnh bụng',
    explain: 'Chỉ người ăn đồ lạnh hoặc uống trà tính mát rất dễ bị đầy bụng, sôi bụng hoặc đi ngoài phân lỏng. Người có cơ địa này nên hạn chế đồ uống tính hàn.'
  },
  {
    term: 'Thanh nhiệt giải độc',
    modern: 'Làm dịu trạng thái "nóng trong" & stress oxy hóa',
    explain: 'Dùng thảo mộc tính mát (Kim ngân hoa, Atiso) để giảm cảm giác bứt rứt, nhiệt miệng hoặc nổi mụn do ăn đồ cay nóng, thức khuya.'
  },
  {
    term: 'An thần / Thanh tâm',
    modern: 'Làm dịu hệ thần kinh trung ương',
    explain: 'Giúp giảm căng thẳng, lo âu, bồn chồn vào buổi tối (như Hoa cúc, Tâm sen, Lá vông) để cơ thể tự nhiên dễ đi vào giấc ngủ.'
  },
  {
    term: 'Tán hàn / Ôn trung',
    modern: 'Làm ấm cơ thể và đường tiêu hóa',
    explain: 'Dùng các vị tính ấm (Gừng, Quế) khi cơ thể bị nhiễm lạnh nhẹ, ớn lạnh hoặc bụng đang lạnh ẩm.'
  }
];

let currentHerbFilter = 'all';
let currentPartFilter = 'all';
let currentNatureFilter = 'all';
let herbSearchQuery = '';

function initHerbPage() {
  renderHerbFilters();
  renderHerbs();
  renderTcmGlossary();
  initHerbSearch();
}

function renderHerbFilters() {
  const catContainer = document.getElementById('herbCategories');
  if (catContainer) {
    catContainer.innerHTML = HERB_CATEGORIES.map(cat => {
      const count = cat.id === 'all' ? HERBS.length : HERBS.filter(h => h.category === cat.id).length;
      return `
        <button class="herb-cat-btn ${cat.id === currentHerbFilter ? 'active' : ''}" 
                onclick="setHerbCategory('${cat.id}')">
          <span>${cat.emoji}</span>
          <span>${cat.name}</span>
          <span class="cat-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  const partSelect = document.getElementById('partFilter');
  if (partSelect && partSelect.options.length === 0) {
    partSelect.innerHTML = HERB_PARTS.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
    partSelect.addEventListener('change', (e) => {
      currentPartFilter = e.target.value;
      renderHerbs();
    });
  }

  const natureSelect = document.getElementById('natureFilter');
  if (natureSelect && natureSelect.options.length === 0) {
    natureSelect.innerHTML = HERB_NATURES.map(n => `<option value="${n.id}">${n.name}</option>`).join('');
    natureSelect.addEventListener('change', (e) => {
      currentNatureFilter = e.target.value;
      renderHerbs();
    });
  }
}

function setHerbCategory(categoryId) {
  currentHerbFilter = categoryId;
  renderHerbFilters();
  renderHerbs();
}

function resetHerbFilters() {
  currentHerbFilter = 'all';
  currentPartFilter = 'all';
  currentNatureFilter = 'all';
  herbSearchQuery = '';
  const searchInput = document.getElementById('herbSearch');
  const partSelect = document.getElementById('partFilter');
  const natureSelect = document.getElementById('natureFilter');
  if (searchInput) searchInput.value = '';
  if (partSelect) partSelect.value = 'all';
  if (natureSelect) natureSelect.value = 'all';
  renderHerbFilters();
  renderHerbs();
}

function initHerbSearch() {
  const input = document.getElementById('herbSearch');
  if (!input) return;
  input.addEventListener('input', function () {
    herbSearchQuery = this.value.toLowerCase().trim();
    renderHerbs();
  });
}

function renderHerbs() {
  const grid = document.getElementById('herbsGrid');
  const countEl = document.getElementById('herbResultCount');
  if (!grid) return;

  let herbs = [...HERBS];

  if (currentHerbFilter !== 'all') {
    herbs = herbs.filter(h => h.category === currentHerbFilter);
  }
  if (currentPartFilter !== 'all') {
    herbs = herbs.filter(h => h.partUsed === currentPartFilter);
  }
  if (currentNatureFilter !== 'all') {
    herbs = herbs.filter(h => h.natureGroup === currentNatureFilter);
  }

  if (herbSearchQuery) {
    herbs = herbs.filter(h =>
      h.name.toLowerCase().includes(herbSearchQuery) ||
      h.localNames.toLowerCase().includes(herbSearchQuery) ||
      h.scientific.toLowerCase().includes(herbSearchQuery) ||
      h.family.toLowerCase().includes(herbSearchQuery) ||
      h.summary.toLowerCase().includes(herbSearchQuery) ||
      h.partUsed.toLowerCase().includes(herbSearchQuery)
    );
  }

  if (countEl) {
    countEl.textContent = `Đang hiển thị ${herbs.length}/${HERBS.length} vị dược liệu`;
  }

  if (herbs.length === 0) {
    grid.innerHTML = `
      <div style="text-align:center; padding:60px 24px; grid-column:1/-1">
        <div style="font-size:4rem; margin-bottom:16px">🔍</div>
        <h3 style="color:var(--primary-dark); margin-bottom:8px">Không tìm thấy dược liệu phù hợp</h3>
        <p style="color:var(--text-light); margin-bottom:16px">Thử thay đổi bộ lọc bộ phận dùng, tính vị hoặc từ khóa tìm kiếm nhé!</p>
        <button class="btn btn-sm btn-secondary" onclick="resetHerbFilters()">↺ Đặt lại bộ lọc</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = herbs.map(herb => `
    <div class="herb-card fade-in" onclick="openHerbDetail(${herb.id})">
      <div class="herb-card-header" style="background: linear-gradient(135deg, ${getHerbGradient(herb.category)})">
        <img src="images/herbs/herb-${herb.id}.jpg" alt="${herb.name} (${herb.scientific})" class="herb-photo" loading="lazy"
             onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
        <span class="herb-emoji" style="display:none">${herb.emoji}</span>
        <span class="herb-part-tag">${herb.partUsed}</span>
        <span class="herb-category-tag">${herb.categoryName}</span>
      </div>
      <div class="herb-card-body">
        <h3>${herb.name}</h3>
        <p class="herb-scientific">${herb.scientific} • ${herb.family}</p>
        <p class="herb-local-name">Tên khác: ${herb.localNames}</p>
        <p class="herb-summary">${herb.summary}</p>
        <div class="herb-meta">
          <span>🌡️ ${herb.nature}</span>
          <span>🔗 ${herb.meridian}</span>
        </div>
        <div class="herb-benefits-preview">
          ${herb.benefits.slice(0, 2).map(b => `<span>${b.icon} ${b.title}</span>`).join('')}
        </div>
        <button class="btn btn-sm btn-secondary herb-detail-btn">Tra cứu chi tiết E-E-A-T →</button>
      </div>
    </div>
  `).join('');

  initScrollAnimations();
}

function renderTcmGlossary() {
  const container = document.getElementById('tcmGlossaryGrid');
  if (!container) return;

  container.innerHTML = TCM_GLOSSARY.map(item => `
    <div class="glossary-card fade-in">
      <div class="glossary-term">${item.term}</div>
      <div class="glossary-modern">💡 Hiểu đơn giản: <strong>${item.modern}</strong></div>
      <p>${item.explain}</p>
    </div>
  `).join('');

  initScrollAnimations();
}

function getHerbGradient(category) {
  const gradients = {
    'an-than': '#E8F5E9, #C8E6C9',
    'am-bo': '#FFF3E0, #FFE0B2',
    'thanh-nhiet': '#E3F2FD, #BBDEFB',
    'bo-khi': '#FCE4EC, #F8BBD0'
  };
  return gradients[category] || '#E8F5E9, #C8E6C9';
}

function openHerbDetail(herbId) {
  const herb = HERBS.find(h => h.id === herbId);
  if (!herb) return;

  const modal = document.createElement('div');
  modal.className = 'herb-modal';
  modal.innerHTML = `
    <div class="herb-modal-overlay" onclick="this.parentElement.remove()"></div>
    <div class="herb-modal-content">
      <button class="herb-modal-close" onclick="this.closest('.herb-modal').remove()">✕</button>
      
      <div class="herb-modal-header" style="background: linear-gradient(135deg, ${getHerbGradient(herb.category)})">
        <div class="herb-modal-photo-wrap">
          <img src="images/herbs/herb-${herb.id}.jpg" alt="${herb.name} (${herb.scientific})" class="herb-modal-photo"
               onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
          <span class="herb-modal-emoji" style="display:none">${herb.emoji}</span>
        </div>
        <div>
          <span class="herb-category-tag" style="position:static; display:inline-block; margin-bottom:6px">${herb.categoryName} • Dùng ${herb.partUsed}</span>
          <h1>${herb.name}</h1>
          <p class="herb-modal-scientific"><strong>Tên khoa học:</strong> <em>${herb.scientific}</em> — ${herb.family}</p>
          <p style="font-size:0.88rem; color:var(--text)"><strong>Tên địa phương / Tên khác:</strong> ${herb.localNames}</p>
        </div>
      </div>

      <div class="herb-modal-body">
        <!-- E-E-A-T Reviewer Badge -->
        <div class="eeat-reviewer-bar">
          <span>🩺 <strong>Kiểm duyệt chuyên môn:</strong> ${herb.reviewer}</span>
          <span>📚 <strong>Chuẩn đối chiếu:</strong> Dược điển VN &amp; Viện Dược liệu</span>
        </div>

        <!-- Quick Info & Bình dân hóa -->
        <div class="herb-quick-info">
          <div><strong>🌡️ Tính vị:</strong> ${herb.nature}, ${herb.taste}</div>
          <div><strong>🔗 Quy kinh:</strong> ${herb.meridian}</div>
          <div><strong>📍 Vùng trồng:</strong> ${herb.origin}</div>
        </div>
        <div class="herb-plain-explain">
          💡 <strong>Giải nghĩa dễ hiểu:</strong> ${herb.natureExplain}
        </div>

        <!-- Safety Warnings FIRST (E-E-A-T Priority) -->
        <div class="herb-section">
          <h2>⚠️ Cảnh báo An toàn, Chống chỉ định &amp; Tương tác thuốc</h2>
          <div class="herb-cautions">
            ${herb.cautions.map(c => `
              <div class="caution-item">
                <span class="caution-icon">⚠️</span>
                <span>${c}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Multi-angle Identification -->
        <div class="herb-section">
          <h2>🔍 Nhận diện Đa góc độ &amp; Tránh nhầm lẫn</h2>
          <div class="herb-ident-photo-box">
            <img src="images/herbs/herb-${herb.id}.jpg" alt="Hình thái thực vật ${herb.name} (${herb.scientific})"
                 onerror="this.parentElement.style.display='none'">
            <span>🌿 Ảnh thực tế loài <em>${herb.scientific}</em> — ${herb.identification.imageSource}</span>
          </div>
          <div class="herb-ident-grid">
            <div class="ident-card">
              <h4>🌱 Ngoài tự nhiên (Tươi)</h4>
              <p>${herb.identification.fresh}</p>
            </div>
            <div class="ident-card">
              <h4>📦 Sau sơ chế / Phơi khô</h4>
              <p>${herb.identification.dried}</p>
            </div>
          </div>
          <div class="ident-warning">
            <strong>🚨 Phân biệt &amp; Cảnh báo nhầm lẫn:</strong> ${herb.identification.lookalikeWarning}
          </div>
          <p class="ident-credit">📸 ${herb.identification.imageSource}</p>
        </div>

        <!-- Description -->
        <div class="herb-section">
          <h2>📖 Tổng quan Khoa học &amp; Cổ truyền</h2>
          <div class="herb-description">${herb.description.split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>
        </div>

        <!-- Benefits -->
        <div class="herb-section">
          <h2>✨ Công năng tham khảo</h2>
          <div class="herb-benefits-grid">
            ${herb.benefits.map(b => `
              <div class="herb-benefit-card">
                <div class="benefit-icon">${b.icon}</div>
                <h4>${b.title}</h4>
                <p>${b.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Usage -->
        <div class="herb-section">
          <h2>🍵 Cách dùng tham khảo</h2>
          <div class="herb-usage-list">
            ${herb.usage.map((u, i) => `
              <div class="herb-usage-item">
                <div class="usage-number">${i + 1}</div>
                <div>
                  <h4>${u.method}</h4>
                  <p>${u.detail}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Folklore -->
        <div class="herb-section herb-folklore">
          <p>${herb.folklore}</p>
        </div>

        <!-- References (E-E-A-T) -->
        <div class="herb-section">
          <h2>📚 Tài liệu Tham khảo Uy tín</h2>
          <ul class="herb-references">
            ${herb.references.map(ref => `<li>${ref}</li>`).join('')}
          </ul>
        </div>

        <!-- Related Products -->
        ${herb.relatedProducts.length > 0 ? `
          <div class="herb-section">
            <h2>🛍 Sản phẩm Trà thảo mộc liên quan</h2>
            <div class="products-grid" style="grid-template-columns: repeat(2, 1fr)">
              ${herb.relatedProducts.map(id => {
                const p = PRODUCTS.find(pr => pr.id === id);
                return p ? createProductCard(p) : '';
              }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Medical Disclaimer inside every detail article -->
        <div class="medical-disclaimer-box">
          <strong>⚕️ Tuyên bố miễn trừ trách nhiệm (Medical Disclaimer):</strong> Thông tin dược liệu trên chỉ mang tính chất giáo dục và tham khảo, không có giá trị kê đơn, bắt bệnh hay thay thế chẩn đoán y khoa. Vui lòng tham vấn bác sĩ Y học cổ truyền hoặc dược sĩ chuyên môn trước khi sử dụng, đặc biệt nếu bạn đang mang thai, cho con bú hoặc sử dụng thuốc điều trị bệnh lý nền.
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('active'), 10);

  const closeOnEsc = (e) => {
    if (e.key === 'Escape') {
      modal.remove();
      document.removeEventListener('keydown', closeOnEsc);
    }
  };
  document.addEventListener('keydown', closeOnEsc);
}

document.addEventListener('DOMContentLoaded', initHerbPage);
