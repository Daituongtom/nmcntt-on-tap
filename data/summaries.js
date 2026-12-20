window.NMCNTT_SUMMARIES = [
  {
    "id": "ch1",
    "order": 1,
    "title": "Chương 1: Tổng quan về Máy tính & CNTT",
    "shortTitle": "Tổng quan & Lịch sử",
    "badge": "Chương 1",
    "overview": "Chương 1 cung cấp bức tranh tổng quan về lịch sử hình thành máy tính, 5 thế hệ máy tính điện tử, 4 cuộc Cách mạng công nghiệp, cách phân loại máy tính, kiến trúc phần cứng và phần mềm, bản chất xử lý thông tin trong CNTT, các cột mốc CNTT tại Việt Nam, giới thiệu Khoa CNTT (FIT-HCMUS) và khung phân loại nghề nghiệp CNTT cơ bản.",
    "handwrittenHighlights": [
      "Nguyên lý Von Neumann (1945) là nền tảng rất quan trọng: chương trình được lưu trong bộ nhớ và thực thi tuần tự từng lệnh; sơ đồ gồm Memory trao đổi 2 chiều với CPU, từ CPU nối nhánh xuống Input và Output.",
      "Ghi chú đánh dấu sao (*): Dữ liệu của Cách mạng công nghiệp 4.0 (CMCN4) được lấy từ Cách mạng công nghiệp 3.0 (CMCN3).",
      "Lý do chia làm 2 loại bộ nhớ (mực đỏ trọng tâm): muốn CPU đọc lệnh nhanh thì phải dùng chất liệu đắt tiền cho bộ nhớ; vì vậy chia thành Bộ nhớ trong (nhanh, dung lượng nhỏ) và Bộ nhớ ngoài (lưu trữ thường, dung lượng lớn) để giảm chi phí.",
      "Bo mạch chủ (Motherboard): tất cả các thiết bị phần cứng của máy tính đều được gắn tại đây.",
      "Trình điều khiển thiết bị (Driver) nằm trong Phần mềm hệ thống, phụ thuộc vào 2 yếu tố: Thiết bị là gì và Hệ điều hành đang chạy là gì.",
      "CNTT nghiên cứu cách thức xử lý Thông tin: Thông tin là tất cả mọi thứ thực tế được số hóa và lưu trữ (Data, Text, Image, Audio, Video).",
      "Trong 7 nhu cầu xử lý thông tin, Bảo mật (Data security) được đánh dấu tam giác cảnh báo đỏ (!) vì tầm quan trọng đặc biệt.",
      "Lịch sử CNTT Việt Nam: Miền Nam dùng IBM 360 (Mỹ, 1964-1975), Miền Bắc dùng Minsk-22 (Liên Xô, 1968-1975); sau 1975 có các mốc 1976 (Viện KH Tính toán & Điều khiển/Công nghệ), 1988 (VAIP), 1997 (Internet toàn cầu), 2002 (VINASA).",
      "FIT-HCMUS thành lập năm 1995 (tiền thân là Bộ môn Khoa học Máy tính thuộc Khoa Toán), là một trong 7 khoa CNTT trọng điểm của Việt Nam."
    ],
    "sections": [
      {
        "heading": "1. Lịch sử phát triển máy tính",
        "summary": "",
        "bullets": [
          "Thiết bị tính toán cổ xưa nhất là bàn tính La Mã (Roman abacus); phiên bản quen thuộc nhất là bàn tính Trung Quốc (Chinese abacus).",
          "Năm 1641 (một số tài liệu ghi 1642): Blaise Pascal (1623-1662) chế tạo máy tính cơ học đầu tiên (Pascaline) thực hiện phép cộng.",
          "Năm 1671: Gottfried Leibniz (1646-1716) cải tiến máy tính cơ học của Pascal để thực hiện thêm các phép tính trừ, nhân và chia.",
          "Năm 1833: Charles Babbage (1792-1871), được coi là cha đẻ của máy tính với thiết kế Máy phân tích (Analytical Engine), đề xuất máy tính chạy chương trình nạp từ bên ngoài thông qua thẻ đục lỗ (punched card). Ada Lovelace là lập trình viên đầu tiên khi viết thuật toán cho máy này.",
          "Năm 1945: John Von Neumann giới thiệu nguyên lý mang tính bước ngoặt (Stored Program Concept): chương trình và dữ liệu đều được lưu trữ trong bộ nhớ máy tính và CPU thực thi các lệnh tuần tự (mỗi thời điểm một lệnh)."
        ],
        "tables": [
          {
            "headers": [
              "Thời gian",
              "Nhân vật / Thiết bị",
              "Đóng góp cốt lõi"
            ],
            "rows": [
              [
                "Cổ đại",
                "Roman / Chinese Abacus",
                "Thiết bị tính toán cổ xưa nhất (La Mã) và quen thuộc nhất (Trung Quốc)"
              ],
              [
                "1641",
                "Blaise Pascal",
                "Chế tạo máy tính cơ học đầu tiên (Pascaline) thực hiện phép cộng"
              ],
              [
                "1671",
                "Gottfried Leibniz",
                "Cải tiến máy Pascal thực hiện cộng, trừ, nhân, chia"
              ],
              [
                "1833",
                "Charles Babbage",
                "Đề xuất máy tính có chương trình nạp từ bên ngoài bằng thẻ đục lỗ (Analytical Engine)"
              ],
              [
                "1945",
                "John Von Neumann",
                "Đề xuất kiến trúc chương trình lưu trữ trong bộ nhớ và thực thi tuần tự"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "2. Năm thế hệ máy tính điện tử",
        "summary": "",
        "bullets": [
          "Tính đến hiện tại đã trải qua 4 thế hệ máy tính điện tử (thế hệ 5 đang hướng tới trong tương lai gần).",
          "Thế hệ 1 (1945-1959): Dùng bóng đèn chân không (vacuum tubes). Tiêu biểu có ENIAC (1946, Mỹ: dài 30,5m, nặng 30 tấn, 18.000 bóng đèn chân không, dùng thẻ đục lỗ, 1.900 phép cộng/giây, phục vụ quốc phòng như đạn đạo, bom nguyên tử) và UNIVAC (1951, nhanh gấp 10 lần ENIAC, dùng hơn 5.000 bóng đèn chân không).",
          "Thế hệ 2 (1960-1964): Dùng chất bán dẫn, bóng bán dẫn (semiconductors, transistors) giúp máy nhỏ hơn, rẻ hơn, ít tốn điện và ít tỏa nhiệt hơn. Tiêu biểu: IBM 7090 (2 triệu phép tính/giây, tham gia dự án Mercury đưa phi hành gia Mỹ lên vũ trụ, tính số nguyên tố lớn nhất năm 1961 dài 1.332 chữ số) và các máy M-3, Minsk-1, Minsk-2 (Liên Xô). Xuất hiện ngôn ngữ lập trình bậc cao như COBOL, FORTRAN.",
          "Thế hệ 3 (1964-1970): Dùng mạch tích hợp IC (Integrated Circuit), nhỏ hơn, nhanh hơn, rẻ hơn. Tiêu biểu: IBM 360 (Mỹ) đạt 500.000 phép cộng/giây (nhanh gấp 250 lần ENIAC).",
          "Thế hệ 4 (1970-nay): Dùng mạch tích hợp quy mô lớn (LSI) và rất lớn (VLSI), ra đời bộ vi xử lý (Intel 4004 năm 1971 4-bit, 8008 năm 1972 8-bit, 8086 năm 1978 16-bit, Core i7, Snapdragon 855, Apple A11 Bionic), hỗ trợ xử lý song song (parallel processing). Máy tính cá nhân ra đời: Micral N (1973, François Gernelle) và IBM PC (1981). Định luật Moore dự báo số transistor trên chip tăng gấp đôi khoảng mỗi 2 năm.",
          "Thế hệ 5 (tương lai gần): Hoạt động dựa trên Trí tuệ nhân tạo (AI) và tính toán song song, giao tiếp trực tiếp với con người bằng ngôn ngữ tự nhiên, học tri thức và bộc lộ cảm xúc (liên quan VR, AR, Hologram)."
        ],
        "tables": [
          {
            "headers": [
              "Thế hệ",
              "Giai đoạn",
              "Công nghệ linh kiện",
              "Ví dụ / Đặc điểm nổi bật"
            ],
            "rows": [
              [
                "Thế hệ 1",
                "1945 - 1959",
                "Bóng đèn chân không",
                "ENIAC (1946), UNIVAC (1951); kích thước khổng lồ, tốn điện"
              ],
              [
                "Thế hệ 2",
                "1960 - 1964",
                "Chất bán dẫn (Transistor)",
                "IBM 7090, M-3, Minsk-1/2; ngôn ngữ COBOL, FORTRAN"
              ],
              [
                "Thế hệ 3",
                "1964 - 1970",
                "Mạch tích hợp (IC)",
                "IBM 360 (500.000 phép cộng/giây, gấp 250 lần ENIAC)"
              ],
              [
                "Thế hệ 4",
                "1970 - nay",
                "LSI, VLSI, Vi xử lý",
                "Intel 4004 đến Core i7, Micral N (1973), IBM PC (1981), xử lý song song"
              ],
              [
                "Thế hệ 5",
                "Tương lai gần",
                "Trí tuệ nhân tạo (AI)",
                "Ngôn ngữ tự nhiên, học tri thức, bộc lộ cảm xúc, VR/AR/Hologram"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "3. Bốn cuộc Cách mạng công nghiệp (CMCN)",
        "summary": "",
        "bullets": [
          "CMCN lần 1: Chuyển từ sản xuất thủ công sang cơ giới hóa bằng sức hơi nước và thủy năng (bản viết tay có ghi chú thêm động cơ đốt trong).",
          "CMCN lần 2: Ứng dụng điện năng (động cơ điện) cho sản xuất hàng loạt.",
          "CMCN lần 3: Sử dụng điện tử, máy tính và công nghệ thông tin để tự động hóa toàn bộ quy trình sản xuất.",
          "CMCN lần 4 (Industry 4.0): Hợp nhất thế giới vật lý, kỹ thuật số và sinh học (Klaus Schwab), dùng thuật toán thông minh (AI) hỗ trợ con người ra quyết định hoặc quyết định thay con người.",
          "Điểm nhấn trọng tâm trong bản viết tay (*): Dữ liệu của CMCN4 được lấy từ CMCN3 (nhờ quá trình số hóa và tự động hóa ở CMCN3).",
          "4 nhóm thành phần chính của CMCN4: (1) AI (Trí tuệ nhân tạo), (2) IoT (Internet vạn vật), (3) Công nghệ 3D (Thực tế ảo VR, Thực tế tăng cường AR, In 3D), (4) SMAC (Social: mạng xã hội, Mobile: mạng di động, Analytic: phân tích dữ liệu lớn Big Data, Cloud: điện toán đám mây)."
        ],
        "tables": [
          {
            "headers": [
              "Cuộc CMCN",
              "Nền tảng công nghệ cốt lõi",
              "Vai trò chính"
            ],
            "rows": [
              [
                "CMCN 1.0",
                "Hơi nước và thủy năng (ghi chú vở: động cơ đốt trong)",
                "Cơ giới hóa, chuyển từ lao động thủ công sang máy móc"
              ],
              [
                "CMCN 2.0",
                "Động cơ điện, điện năng",
                "Sản xuất hàng loạt theo dây chuyền"
              ],
              [
                "CMCN 3.0",
                "Điện tử, máy tính và CNTT",
                "Tự động hóa quy trình sản xuất và tạo ra dữ liệu số"
              ],
              [
                "CMCN 4.0",
                "AI, IoT, 3D (VR/AR/In 3D), SMAC",
                "Thuật toán thông minh dùng dữ liệu từ CMCN3 để hỗ trợ hoặc thay con người ra quyết định"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "4. Phân loại máy tính",
        "summary": "",
        "bullets": [
          "Supercomputer (Siêu máy tính): Mạnh nhất hiện nay, tích hợp hàng trăm đến hàng ngàn bộ xử lý (CPU). Dùng cho ứng dụng thời gian thực và tính toán cực kỳ phức tạp như mô phỏng biến đổi khí hậu toàn cầu, vụ nổ hạt nhân; yêu cầu trả kết quả cực nhanh nếu không sẽ gây hậu quả nghiêm trọng.",
          "Mainframe (Máy tính lớn / máy tính cái): Thiết kế cho xử lý đa tác vụ (multitasking), khả năng Input/Output rất mạnh, tập trung xử lý dữ liệu lớn (Big Data) như giao dịch tài chính ngân hàng, kinh doanh bảo hiểm.",
          "Minicomputer (Máy tính tầm trung): Nằm giữa Mainframe và Microcomputer về hiệu năng và quy mô.",
          "Microcomputer (Máy vi tính / máy tính cá nhân thường ngày): Phù hợp cho đa số người dùng, gồm 3 loại chính: Desktop (máy tính để bàn), Laptop (máy tính xách tay) và Handheld (thiết bị cầm tay như smartphone, máy tính bỏ túi)."
        ],
        "tables": [
          {
            "headers": [
              "Loại máy tính",
              "Đặc điểm cấu trúc",
              "Ứng dụng điển hình"
            ],
            "rows": [
              [
                "Supercomputer",
                "Hàng trăm đến hàng ngàn CPU, mạnh nhất",
                "Mô phỏng khí hậu toàn cầu, vụ nổ hạt nhân, tính toán thời gian thực"
              ],
              [
                "Mainframe",
                "Đa tác vụ mạnh, Input/Output rất lớn",
                "Xử lý dữ liệu lớn trong tài chính, ngân hàng, bảo hiểm"
              ],
              [
                "Minicomputer",
                "Hiệu năng trung gian giữa Mainframe và Microcomputer",
                "Phục vụ hệ thống vừa và nhỏ"
              ],
              [
                "Microcomputer",
                "Dùng vi xử lý cho cá nhân (Desktop, Laptop, Handheld)",
                "Học tập, văn phòng, giải trí, sử dụng hằng ngày"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "5. Kiến trúc máy tính và Phần cứng",
        "summary": "",
        "bullets": [
          "Luồng xử lý tổng quát: Thiết bị Input -> CPU -> Thiết bị Output (CPU giao tiếp 2 chiều với Bộ nhớ trong và Bộ nhớ ngoài).",
          "Bo mạch chủ (Motherboard): Cầu nối trung tâm của máy tính; tất cả các thiết bị như nguồn, CPU, RAM, card đồ họa/âm thanh/mạng, ổ cứng, đầu đọc đĩa, màn hình, bàn phím, chuột đều gắn hoặc kết nối qua đây. Khi chọn cấu hình máy tính, Mainboard là thành phần cần quan tâm đầu tiên để đảm bảo tương thích.",
          "CPU (Central Processing Unit): Bộ não điều khiển mọi hoạt động của máy tính. Gồm 5 thành phần: Đơn vị điều khiển (CU), Đơn vị số học và luận lý (ALU), Các thanh ghi (Registers), Đường truyền (Bus line) và Đồng hồ xung nhịp (Clock). Bên trong CPU còn có bộ nhớ đệm tốc độ cao gọi là Cache. Chu kỳ máy (Machine Cycle) gồm 3 bước: Fetch (đón lệnh) -> Decode (giải mã) -> Execute (thực thi).",
          "Lý do chia thành 2 loại bộ nhớ (ghi chú mực đỏ): Để CPU đọc lệnh nhanh thì bộ nhớ phải làm từ chất liệu đắt tiền; do đó tách thành Bộ nhớ trong (đọc nhanh, dung lượng nhỏ) và Bộ nhớ ngoài (lưu trữ lâu dài, giá rẻ) nhằm tối ưu tốc độ và giảm chi phí.",
          "Bộ nhớ trong (Internal Memory): Gồm RAM (lưu tạm thời dữ liệu chuẩn bị thực thi, mất điện sẽ mất dữ liệu, tốc độ truy cập mọi ô nhớ như nhau; nếu lỗi RAM khi khởi động thường phát tiếng beep dài liên tục) và ROM (bộ nhớ chỉ đọc, chứa chương trình hệ thống giúp máy tính khởi động, không mất dữ liệu khi mất điện).",
          "Bộ nhớ ngoài (External Memory): Ưu điểm là dung lượng lớn, độ tin cậy cao, giá thành rẻ; nhược điểm là tốc độ truy cập chậm hơn đáng kể so với bộ nhớ trong. Phân loại theo công nghệ chế tạo: Hệ thống từ tính (Tape sao lưu chậm, Floppy Disk, Hard Disk đa lớp dung lượng TB), Hệ thống quang học (CD 700MB, DVD tới 17GB, HD DVD/Blu-ray 30-50GB, HVD 500GB-3,9TB, 5D DVD 10TB), Bộ nhớ Flash (USB nhỏ gọn, loại bỏ tính cơ học, làm đĩa mềm biến mất, chuẩn USB 2.0 tối đa 480 Mbps và hỗ trợ tối đa 127 thiết bị qua bộ chia) và Ổ cứng thể rắn SSD (đọc nhanh gấp 3 lần và ghi nhanh gấp 1,5 lần HDD thường, ít tốn điện, phù hợp thiết bị di động nhưng giá cao hơn).",
          "Thiết bị nhập (Input Devices): Bàn phím là thiết bị nhập chuẩn (gồm 5 nhóm phím: phím chữ và số, phím điều khiển Ctrl/Alt/Win/Esc, phím chức năng F1-F12, phím điều hướng, bàn phím số), Chuột, Máy quét (Scanner), Webcam/Camera, Máy ảnh số, Bảng vẽ điện tử (Drawing Tablet), Đầu đọc mã vạch (Barcode Reader).",
          "Thiết bị xuất (Output Devices): Màn hình là thiết bị xuất chuẩn (CRT, LCD, PDP, LED, OLED; độ phân giải 800x600, 1024x768; kích thước 15-22 inch; cổng VGA...), Máy chiếu (Projector), Máy in (Printer, máy in phun dùng mực nước), Loa (Speaker)."
        ],
        "tables": [
          {
            "headers": [
              "Tiêu chí",
              "RAM (Random Access Memory)",
              "ROM (Read Only Memory)"
            ],
            "rows": [
              [
                "Chức năng chính",
                "Lưu trữ tạm thời dữ liệu và lệnh chuẩn bị thực thi",
                "Lưu trữ chương trình hệ thống giúp máy khởi động"
              ],
              [
                "Khi mất điện",
                "Dữ liệu bị mất hoàn toàn (khả biến)",
                "Dữ liệu luôn được duy trì (không khả biến)"
              ],
              [
                "Tốc độ / Truy cập",
                "Truy cập ngẫu nhiên, tốc độ mọi ô nhớ là như nhau",
                "Bộ nhớ chỉ đọc, truy cập nhanh để nạp hệ thống"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "6. Phần mềm (Software)",
        "summary": "",
        "bullets": [
          "Định nghĩa: Phần mềm là tập hợp các chỉ thị lệnh được viết bằng một ngôn ngữ lập trình có cú pháp quy định để tự động thực hiện tác vụ hoặc giải quyết một vấn đề cụ thể.",
          "Phân loại thành 3 nhóm lớn: Phần mềm hệ thống, Phần mềm hỗ trợ phát triển phần mềm và Phần mềm ứng dụng.",
          "Phần mềm hệ thống (System Software): Gồm Hệ điều hành (OS như Windows, Linux, MacOS dùng để quản lý tài nguyên, giao tiếp phần cứng và người dùng), Phần mềm mạng (Network software), Phần mềm quản lý CSDL (DBMS) và Trình điều khiển thiết bị ngoại vi (Driver).",
          "Lưu ý bản viết tay về Driver: Driver giúp hệ thống máy tính liên hệ và điều khiển phần cứng; một thiết bị có thể cần nhiều driver khác nhau vì Driver phụ thuộc vào 2 yếu tố: Thiết bị cụ thể và Hệ điều hành đang chạy.",
          "Phần mềm hỗ trợ phát triển phần mềm: Trình biên dịch (Compiler), Trình thông dịch (Interpreter), Trình gỡ lỗi (Debugger), Trình liên kết (Linker), Trình nạp (Loader), ví dụ như Microsoft Visual Studio, Eclipse, Borland C++ Builder.",
          "Phần mềm ứng dụng (Application Software): Phục vụ công việc (Office, doanh nghiệp, thiết kế đồ họa), giải trí (game, nghe nhạc, xem phim) và tiện ích (chống virus, nén dữ liệu)."
        ],
        "tables": [
          {
            "headers": [
              "Nhóm phần mềm",
              "Vai trò chính",
              "Ví dụ tiêu biểu"
            ],
            "rows": [
              [
                "Phần mềm hệ thống",
                "Quản lý phần cứng, tài nguyên hệ thống, cung cấp nền tảng chạy ứng dụng",
                "Windows, Linux, MacOS, DBMS, Network software, Driver"
              ],
              [
                "Hỗ trợ phát triển phần mềm",
                "Hỗ trợ lập trình viên viết, dịch, liên kết và gỡ lỗi chương trình",
                "Visual Studio, Eclipse, Compiler, Interpreter, Debugger"
              ],
              [
                "Phần mềm ứng dụng",
                "Phục vụ nhu cầu công việc, giải trí và tiện ích của người dùng cuối",
                "Microsoft Office, Game, Norton Antivirus, phần mềm nén file"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "7. CNTT, Số hóa và 7 nhu cầu xử lý thông tin",
        "summary": "",
        "bullets": [
          "CNTT nghiên cứu cách thức xử lý Thông tin. Theo ghi chú bản viết tay, Thông tin là tất cả mọi thứ thực tế được số hóa và lưu trữ.",
          "5 dạng thông tin được ghi nhận và số hóa: Data (dữ liệu số/bảng), Text (văn bản), Image (hình ảnh), Audio (âm thanh) và Video, thông qua 3 phương thức: thủ công, bán tự động hoặc tự động.",
          "7 nhu cầu thiết yếu trong xử lý thông tin: (1) Lưu trữ (Data storage), (2) Tìm kiếm (Data search), (3) Rút trích / trích xuất dữ liệu (Data extraction: lấy dữ liệu từ nguồn phi cấu trúc hoặc ít cấu trúc để xử lý tiếp), (4) Thể hiện / trực quan hóa dữ liệu (Data visualization: biểu diễn bằng đồ thị/hình ảnh), (5) Truyền dữ liệu (Data transmission), (6) Cấp quyền truy cập và chia sẻ (Data sharing), (7) Bảo mật dữ liệu (Data security).",
          "Cảnh báo trọng tâm bản viết tay: Bảo mật dữ liệu được đánh dấu tam giác cảnh báo đỏ (!), là yếu tố sống còn khi lưu trữ và chia sẻ thông tin số."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "8. CNTT ở Việt Nam và Khoa CNTT (FIT-HCMUS)",
        "summary": "",
        "bullets": [
          "Trước năm 1975: Giai đoạn 1964-1975, Miền Nam sử dụng hệ thống máy tính IBM 360 của Mỹ (Trung tâm Máy tính phục vụ quân đội Mỹ). Giai đoạn 1968-1975, Miền Bắc sử dụng hệ thống máy tính Minsk-22 của Liên Xô (tại Phòng/Viện Toán học). Lưu ý: một số tài liệu Studocu ghi nhầm ngược Miền Bắc và Miền Nam, cần nhớ đúng theo slide và bản viết tay.",
          "Sau năm 1975: Năm 1976 thành lập Viện Khoa học Tính toán và Điều khiển (sau đổi thành Viện CNTT Việt Nam) tại Hà Nội; năm 1988 thành lập Hội Tin học Việt Nam (VAIP); năm 1997 Việt Nam chính thức kết nối Internet toàn cầu; năm 2002 thành lập Hiệp hội Phần mềm Việt Nam (VINASA).",
          "FIT-HCMUS (Khoa CNTT, Trường ĐH KHTN TP.HCM): Là một trong 7 khoa CNTT trọng điểm của Việt Nam, thành lập năm 1995 với tiền thân là Bộ môn Khoa học Máy tính thuộc Khoa Toán.",
          "6 bộ môn của FIT-HCMUS: Hệ thống thông tin (IS), Công nghệ phần mềm (SE), Mạng máy tính và Viễn thông (CN), Khoa học máy tính (CS), Công nghệ tri thức (KE), Thị giác máy tính và Điều khiển học nhận thức (CV).",
          "Các hệ đào tạo tại FIT-HCMUS: Cử nhân Chính quy (1995), Cử nhân Tài năng (2002), Tiên tiến tiếng Anh (2006/2013), Chương trình Pháp ngữ (1994, từ 2010 cấp bằng đôi với ĐH Claude Bernard Lyon 1), Liên thông, Đào tạo từ xa (2006), Thạc sĩ (CS, IS) và Tiến sĩ (CS)."
        ],
        "tables": [
          {
            "headers": [
              "Mốc thời gian",
              "Sự kiện CNTT tại Việt Nam"
            ],
            "rows": [
              [
                "1964 - 1975",
                "Miền Nam sử dụng hệ thống IBM 360 (Mỹ)"
              ],
              [
                "1968 - 1975",
                "Miền Bắc sử dụng hệ thống Minsk-22 (Liên Xô)"
              ],
              [
                "1976",
                "Thành lập Viện Khoa học Tính toán và Điều khiển tại Hà Nội (sau là Viện CNTT Việt Nam)"
              ],
              [
                "1988",
                "Thành lập Hội Tin học Việt Nam (VAIP)"
              ],
              [
                "1995",
                "Thành lập Khoa CNTT (FIT-HCMUS) từ Bộ môn KHMT thuộc Khoa Toán"
              ],
              [
                "1997",
                "Việt Nam chính thức kết nối Internet toàn cầu"
              ],
              [
                "2002",
                "Thành lập Hiệp hội Phần mềm Việt Nam (VINASA); FIT-HCMUS mở hệ Cử nhân Tài năng"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "9. Phân loại nghề nghiệp CNTT cơ bản",
        "summary": "",
        "bullets": [
          "Khung danh mục ngành công nghiệp phần mềm và dịch vụ CNTT do VINASA xây dựng dựa trên chuẩn kỹ năng CNTT Nhật Bản (ITSS) và chứng chỉ chuyên gia tin học châu Âu (EUCIP) gồm 9 ngạch, 33 phân ngạch và 7 bậc năng lực.",
          "9 ngạch trong khung VINASA: Kinh doanh, Tư vấn, Kiến trúc CNTT, Quản lý dự án, Hệ thống, Ứng dụng, Phát triển phần mềm, Dịch vụ khách hàng và Dịch vụ CNTT.",
          "Các vai trò chính trong dự án phần mềm và hệ thống: Trưởng dự án (quản lý, chịu trách nhiệm thành bại), Phân tích viên (tìm hiểu, làm rõ phạm vi và yêu cầu), Thiết kế viên (lập kiến trúc, xác định thành tố, phác thảo giao diện/dữ liệu/xử lý), Lập trình viên (hiện thực hệ thống theo thiết kế), Kiểm tra viên (kiểm thử hoạt động đúng yêu cầu), Kỹ thuật viên (triển khai và hỗ trợ kỹ thuật vận hành).",
          "Các vị trí chuyên sâu khác: Chuyên viên viễn thông (thiết kế hệ thống truyền thông video, giọng nói, dữ liệu), Phát triển ứng dụng web và quản trị website, Quản trị hệ thống mạng, Kiến trúc sư mạng, Chuyên viên an toàn máy tính.",
          "Trong nghiên cứu khoa học tại Việt Nam: Nghiên cứu cơ bản tập trung phát triển các lý thuyết hiện có cho sát với thế giới tự nhiên; Tiến sĩ là học vị dành cho người có thể đưa ra các phát kiến mới; Phó Giáo sư và Giáo sư là học hàm (không phải học vị)."
        ],
        "tables": [
          {
            "headers": [
              "Vị trí nghề nghiệp",
              "Nhiệm vụ trọng tâm"
            ],
            "rows": [
              [
                "Trưởng dự án (Project Manager)",
                "Quản lý tiến độ, nguồn lực và chịu trách nhiệm thành bại của dự án"
              ],
              [
                "Phân tích viên (Analyst)",
                "Tìm hiểu, thu thập và làm rõ phạm vi, yêu cầu của hệ thống"
              ],
              [
                "Thiết kế viên (Designer)",
                "Thiết lập kiến trúc, xác định thành tố, phác thảo giao diện, dữ liệu và xử lý"
              ],
              [
                "Lập trình viên (Developer)",
                "Hiện thực hóa, lập trình và tích hợp hệ thống theo bản thiết kế"
              ],
              [
                "Kiểm tra viên (Tester)",
                "Lập kế hoạch và kiểm thử hệ thống nhằm đảm bảo đáp ứng đúng yêu cầu"
              ],
              [
                "Kỹ thuật viên (Technician)",
                "Triển khai, cài đặt hệ thống và hỗ trợ kỹ thuật trong quá trình vận hành"
              ],
              [
                "Chuyên viên viễn thông",
                "Thiết kế hệ thống truyền thông video, giọng nói, dữ liệu giữa máy tính và thiết bị liên lạc"
              ],
              [
                "Phát triển & quản trị Web",
                "Thiết kế, lập trình, bảo trì và phát triển ứng dụng web, website"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch2",
    "order": 2,
    "title": "Chương 2: Hệ đếm, Lưu trữ dữ liệu & Số chấm động",
    "shortTitle": "Lưu trữ dữ liệu",
    "badge": "Chương 2",
    "overview": "Chương 2 trình bày cách máy tính biểu diễn và lưu trữ mọi loại thông tin dưới dạng chuỗi bit (0 và 1). Nội dung đi từ cấp độ phần cứng cơ bản (cổng logic, Flip-flop, ô nhớ RAM/ROM), các hệ đếm và quy tắc chuyển đổi cơ số (2, 8, 10, 16), cách mã hóa văn bản (ASCII, ISO, Unicode), hình ảnh (Bitmap, Vector), âm thanh (Sampling, MIDI), đến biểu diễn số nguyên có dấu Bù 2, số chấm động chuẩn IEEE 754 (32-bit, 64-bit), nén dữ liệu, phát hiện lỗi và các thiết bị lưu trữ ngoài.",
    "handwrittenHighlights": [
      "Quy tắc đổi cơ số (Trang 7): Đổi từ hệ 10 sang hệ 2 hoặc 16: phần nguyên chia liên tiếp lấy dư đọc từ dưới lên; phần thập phân nhân liên tiếp lấy phần nguyên đọc từ trên xuống.",
      "Quy tắc cộng hệ 2 và hệ 16 (Trang 8): Thực hiện từng cột từ phải sang trái theo công thức sum / base: ghi phần dư, nhớ phần thương sang cột kế tiếp.",
      "Cắt mảnh nhóm bit (Trang 8): Hệ 2 <-> Hệ 16 gom nhóm 4 bit; Hệ 2 <-> Hệ 8 cắt mảnh 3 bit.",
      "Bù 2 (Trang 8-9): Quan tâm kích thước biểu diễn (ví dụ 6-bit, 8-bit). Đổi số âm sang Bù 2 bằng cách đảo toàn bộ bit (0 thành 1, 1 thành 0) rồi cộng 1. Khi cộng/trừ bit không ghi phần tràn bit vượt quá kích thước.",
      "Bộ nhớ chính (Trang 10): Cell là đơn vị nhỏ nhất chứa 8 bit = 1 byte, gồm bit quan trọng nhất (MSB bên trái) và bit kém quan trọng nhất (LSB bên phải). Address là số nguyên tăng dần từ 0.",
      "Biểu diễn ký tự (Trang 11): ASCII dùng 7 bit ánh xạ ký tự sang số (ví dụ ký tự 'A' ứng với 65); ISO dùng ASCII + 1 bit = 8 bit; Unicode dùng 16 bit.",
      "Min/Max số nguyên n-bit (Trang 11): Không dấu từ 0...0 đến 1...1; Có dấu Bù 2 từ 10...0 (Min) đến 01...1 (Max).",
      "Ví dụ IEEE 754 32-bit trong vở (Trang 12-13): Đã giải chi tiết 13.25, -25.375 và -0.15625 (lưu ý vở ghi nhầm chỉ số cơ số 2 ở đề -0.15625 nhưng bản chất là hệ 10).",
      "Lời dặn ôn thi (Trang 28): Đề thi khoảng 45 câu, cần đặc biệt cẩn thận phần chuyển đổi nhị phân (Trans nhị phân cẩn thận)."
    ],
    "sections": [
      {
        "heading": "1. Bit, Mẫu bit, Cổng logic & Flip-flop",
        "summary": "Mọi dữ liệu trong máy tính đều được số hóa thành các mẫu bit. Ở tầng vật lý, các phép toán Bool được thực thi bằng cổng logic và lưu trữ trạng thái 1 bit nhờ mạch Flip-flop.",
        "bullets": [
          "Bit (Binary Digit): Đơn vị thông tin nhỏ nhất chỉ nhận 1 trong 2 giá trị 0 hoặc 1.",
          "Mẫu bit (Bit Pattern): Chuỗi gồm nhiều bit dùng để biểu diễn số, văn bản, hình ảnh, âm thanh và các loại dữ liệu khác.",
          "Phép toán Bool (Boolean operations): Thao tác trên giá trị đúng/sai (1/0), gồm các phép cơ bản AND, OR, XOR, NOT cùng các cổng kết hợp NAND, NOR, XNOR.",
          "Cổng logic (Gate): Vi mạch điện tử nhỏ thực thi một phép toán Bool, là khối xây dựng cơ bản của máy tính. Công nghệ VLSI (Very Large Scale Integration) cho phép tích hợp lượng rất lớn cổng trên một chip.",
          "AND: Chỉ trả về 1 khi tất cả đầu vào đều bằng 1.",
          "OR: Trả về 1 khi có ít nhất một đầu vào bằng 1 (chỉ bằng 0 khi tất cả đầu vào là 0).",
          "XOR: Trả về 1 khi hai đầu vào khác nhau (1 và 0), trả về 0 khi hai đầu vào giống nhau.",
          "NOT: Đảo ngược giá trị đầu vào (0 thành 1, 1 thành 0).",
          "NAND / NOR / XNOR: Lần lượt là phủ định của AND (chỉ ra 0 khi tất cả đầu vào là 1), phủ định của OR (chỉ ra 1 khi tất cả đầu vào là 0), và phủ định của XOR (ra 1 khi hai đầu vào giống nhau).",
          "Flip-flop: Mạch điện tử xây dựng từ các cổng logic để lưu trữ 1 bit (mạch chốt). Có một đầu vào để đặt giá trị thành 1, một đầu vào để đặt thành 0; khi cả hai đầu vào cùng bằng 0 thì Flip-flop giữ nguyên giá trị được lưu trữ gần nhất (khi còn cấp nguồn)."
        ],
        "tables": [
          {
            "title": "Bảng chân trị các cổng logic 2 đầu vào A, B",
            "headers": [
              "A",
              "B",
              "AND",
              "OR",
              "XOR",
              "NAND",
              "NOR",
              "XNOR"
            ],
            "rows": [
              [
                "0",
                "0",
                "0",
                "0",
                "0",
                "1",
                "1",
                "1"
              ],
              [
                "0",
                "1",
                "0",
                "1",
                "1",
                "1",
                "0",
                "0"
              ],
              [
                "1",
                "0",
                "0",
                "1",
                "1",
                "1",
                "0",
                "0"
              ],
              [
                "1",
                "1",
                "1",
                "1",
                "0",
                "0",
                "0",
                "1"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "2. Các hệ đếm (2, 8, 10, 16) & Quy tắc chuyển đổi",
        "summary": "Máy tính làm việc trên hệ nhị phân (cơ số 2). Để viết gọn chuỗi bit dài, người ta dùng hệ thập lục phân (cơ số 16) hoặc hệ bát phân (cơ số 8).",
        "bullets": [
          "Hệ thập phân (Base 10): Dùng 10 chữ số {0..9}, giá trị theo lũy thừa của 10.",
          "Hệ nhị phân (Base 2): Dùng 2 chữ số {0, 1}, giá trị theo lũy thừa của 2. Số vị trí thứ k bên trái dấu chấm có trọng số 2^k, bên phải dấu chấm có trọng số 2^(-k).",
          "Hệ bát phân (Base 8): Dùng 8 chữ số {0..7}. Mỗi chữ số hệ 8 tương ứng với một cụm 3 bit nhị phân (cắt mảnh ba).",
          "Hệ thập lục phân (Hexadecimal, Base 16): Dùng 16 ký hiệu {0..9, A, B, C, D, E, F} với A=10, B=11, C=12, D=13, E=14, F=15. Là cách viết rút gọn cho chuỗi bit dài bằng cách chia thành từng nhóm 4 bit (ví dụ: 1010 0011_2 = A3_16).",
          "Đổi từ Base 10 sang Base B (2, 8, 16): Tách phần nguyên và phần thập phân. Phần nguyên chia liên tiếp cho B đến khi thương bằng 0, đọc phần dư từ dưới lên. Phần thập phân nhân liên tiếp với B, lấy phần nguyên ở mỗi bước đọc từ trên xuống cho đến khi phần lẻ bằng 0 (hoặc đạt độ chính xác mong muốn).",
          "Đổi từ Base B sang Base 10: Nhân từng chữ số với B mũ vị trí của nó rồi cộng lại.",
          "Cộng và trừ trong hệ 2 và hệ 16: Cộng từ phải sang trái theo công thức sum / base: viết phần dư, nhớ phần thương sang cột bên trái. Trừ thực hiện tương tự bằng cách mượn 1 đơn vị của cột cao hơn (tương đương giá trị base ở cột hiện tại)."
        ],
        "tables": [
          {
            "title": "Bảng quy đổi Hệ 10, Hệ 2 (4-bit) và Hệ 16",
            "headers": [
              "Thập phân (10)",
              "Nhị phân (2)",
              "Thập lục phân (16)"
            ],
            "rows": [
              [
                "0",
                "0000",
                "0"
              ],
              [
                "1",
                "0001",
                "1"
              ],
              [
                "2",
                "0010",
                "2"
              ],
              [
                "3",
                "0011",
                "3"
              ],
              [
                "4",
                "0100",
                "4"
              ],
              [
                "5",
                "0101",
                "5"
              ],
              [
                "6",
                "0110",
                "6"
              ],
              [
                "7",
                "0111",
                "7"
              ],
              [
                "8",
                "1000",
                "8"
              ],
              [
                "9",
                "1001",
                "9"
              ],
              [
                "10",
                "1010",
                "A"
              ],
              [
                "11",
                "1011",
                "B"
              ],
              [
                "12",
                "1100",
                "C"
              ],
              [
                "13",
                "1101",
                "D"
              ],
              [
                "14",
                "1110",
                "E"
              ],
              [
                "15",
                "1111",
                "F"
              ]
            ]
          }
        ],
        "formulas": [
          "25.625_10 -> Base 2: 25 chia 2 dư lần lượt 1,0,0,1,1 (đọc ngược: 11001); 0.625*2 = 1.25 (1), 0.25*2 = 0.5 (0), 0.5*2 = 1.0 (1) -> 11001.101_2.",
          "254.6875_10 -> Base 16: 254 / 16 = 15 dư 14 (E), 15 / 16 = 0 dư 15 (F) -> FE; 0.6875 * 16 = 11.0 (B) -> FE.B_16.",
          "10.1111.1010.0111_2 -> Base 16: thêm 0 ở đầu thành 0010 1111 1010 0111 -> 2FA7_16.",
          "Cộng hệ 16 (Trang 8): ABCDE + 9AFF1 + B099 = 151D68_16 (lưu ý ở cột giữa C + F + 0 + 2 = 29, 29 / 16 thương 1 dư 13 là D; bản chép tay ghi nhầm thành C)."
        ],
        "notes": []
      },
      {
        "heading": "3. Bộ nhớ chính (Main Memory) & Đơn vị đo dung lượng",
        "summary": "Bộ nhớ chính được tổ chức thành các ô nhớ 8-bit có địa chỉ duy nhất. Dung lượng bộ nhớ được đo theo lũy thừa của 2.",
        "bullets": [
          "Cell (Ô nhớ): Đơn vị cơ bản của bộ nhớ chính, thông thường kích thước 8 bit = 1 byte.",
          "MSB (Most Significant Bit): Bit quan trọng nhất nằm ở đầu bên trái (trọng số cao nhất) trong một ô nhớ hoặc chuỗi bit.",
          "LSB (Least Significant Bit): Bit kém quan trọng nhất nằm ở đầu bên phải (trọng số thấp nhất).",
          "Address (Địa chỉ bộ nhớ): Tên định danh duy nhất cho mỗi ô nhớ, bản chất là các số nguyên không âm gán liên tục bắt đầu từ 0, tạo nên trật tự truy xuất cho bộ nhớ.",
          "RAM (Random Access Memory): Bộ nhớ truy cập ngẫu nhiên, cho phép đọc/ghi trực tiếp tới từng ô nhớ theo bất kỳ thứ tự nào với tốc độ tương đương nhau; mất dữ liệu khi mất điện.",
          "DRAM (Dynamic RAM): Loại RAM dùng bộ nhớ khả biến (cần làm tươi định kỳ), mất dữ liệu khi ngắt nguồn điện.",
          "ROM (Read Only Memory): Bộ nhớ chỉ đọc, không mất dữ liệu khi mất điện, chứa dữ liệu hệ thống và các chương trình khởi động máy (BIOS/Boot loader).",
          "Đơn vị Word: Trong tài liệu và ngân hàng câu hỏi chuẩn của môn học, 1 word = 16 bit = 2 byte (lưu được số nguyên không dấu tối đa 65,535).",
          "Tiền tố nhị phân chuẩn IEC: Kibi- (KiB), Mebi- (MiB), Gibi- (GiB)... tương ứng chính xác với 2^10, 2^20, 2^30 bytes (trong slide môn học dùng KB = 2^10, MB = 2^20, GB = 2^30)."
        ],
        "tables": [
          {
            "title": "Bảng đơn vị đo thông tin & dung lượng bộ nhớ",
            "headers": [
              "Đơn vị",
              "Ký hiệu",
              "Quy đổi chuẩn nhị phân",
              "Giá trị theo byte / bit"
            ],
            "rows": [
              [
                "Bit",
                "bit (b)",
                "Đơn vị nhỏ nhất",
                "0 hoặc 1"
              ],
              [
                "Byte",
                "B",
                "2^3 bit",
                "8 bit"
              ],
              [
                "Word (theo giáo trình)",
                "word",
                "2 byte",
                "16 bit"
              ],
              [
                "Kilobyte",
                "KB",
                "2^10 bytes",
                "1,024 bytes"
              ],
              [
                "Megabyte",
                "MB",
                "2^20 bytes",
                "1,048,576 bytes"
              ],
              [
                "Gigabyte",
                "GB",
                "2^30 bytes",
                "1,073,741,824 bytes"
              ],
              [
                "Terabyte",
                "TB",
                "2^40 bytes",
                "1,024 GB"
              ],
              [
                "Petabyte",
                "PB",
                "2^50 bytes",
                "1,024 TB"
              ],
              [
                "Exabyte",
                "EB",
                "2^60 bytes",
                "1,024 PB"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "4. Biểu diễn Văn bản, Hình ảnh, Âm thanh, Nén & Lỗi",
        "summary": "Văn bản được mã hóa thông qua bảng ánh xạ ký tự sang số; hình ảnh dùng kỹ thuật Bitmap hoặc Vector; âm thanh dùng lấy mẫu (Sampling) hoặc MIDI.",
        "bullets": [
          "ASCII (American Standard Code for Information Interchange): Công bố lần đầu năm 1963, dùng các mẫu 7-bit để biểu diễn 128 ký tự chuẩn trong tiếng Anh (ví dụ ký tự 'A' ứng với 65 trong hệ 10, hay 41 trong hệ 16; 'a' là 97).",
          "ISO 8-bit: Mở rộng ASCII bằng cách thêm 1 bit (thành 8 bit = 256 ký tự) để hỗ trợ thêm các nhóm ngôn ngữ khác nhau.",
          "Unicode: Bộ mã thống nhất toàn cầu chia thành 17 miền (planes), sử dụng mẫu 16-bit cơ bản (và mở rộng tới 32-bit) để biểu diễn hầu hết các ngôn ngữ trên thế giới (bao gồm tiếng Việt; ví dụ font Calibri dùng bảng mã Unicode).",
          "UTF-8 và UTF-16: Các dạng chuyển đổi Unicode. UTF-16 dùng 2 byte (hoặc 4 byte cho ký tự mở rộng); UTF-8 chuyển đổi ký tự Unicode thành chuỗi 8-bit có độ dài thay đổi để tương thích với các hệ thống hỗ trợ dữ liệu 8-bit.",
          "Hình ảnh Bitmap: Lưu ảnh dưới dạng lưới các điểm ảnh (Pixel = picture element). Mỗi pixel lưu thông tin màu theo hệ RGB (Red, Green, Blue) hoặc độ chói và sắc độ (Luminance & Chrominance). Nhược điểm: phóng to sẽ bị vỡ hình (răng cưa).",
          "Hình ảnh Vector: Lưu ảnh bằng các công thức và đối tượng hình học (đường thẳng, đường cong). Ưu điểm: phóng to thu nhỏ thoải mái không bị vỡ hình (Scalable), ứng dụng trong font TrueType, PostScript, SVG.",
          "Âm thanh Sampling (Lấy mẫu): Đo và ghi lại biên độ sóng âm thanh thực tế theo chu kỳ đều đặn (tần số lấy mẫu tiêu chuẩn CD là 44.1 kHz, tức 44,100 mẫu/giây). Dùng cho bản thu âm chất lượng cao.",
          "Âm thanh MIDI (Musical Instrument Digital Interface): Không lưu sóng âm trực tiếp mà lưu các chỉ dẫn/điểm nhạc (nốt nhạc, trường độ, nhạc cụ) cho nhạc tổng hợp, kích thước file rất nhỏ.",
          "Nén dữ liệu (Data Compression): Lossless (nén không mất dữ liệu: RLE, mã Huffman phụ thuộc tần số, mã hóa tương đối, LZW, ZIP, PNG, dùng cho văn bản/mã nguồn) so với Lossy (nén có mất dữ liệu: JPEG cho ảnh chụp, GIF cho hoạt hình, TIFF lưu trữ ảnh, MP3 dùng Temporal Masking và Frequency Masking, MPEG cho video).",
          "Phát hiện và sửa lỗi truyền tin: Bit chẵn lẻ (Parity bit), Checkbytes/Checksum, và Khoảng cách Hamming (số lượng vị trí bit khác nhau giữa hai mẫu bit cùng độ dài)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "5. Lưu trữ số nguyên (Không dấu, Bù 2 & Số quá) và Tràn số",
        "summary": "Số nguyên không dấu và có dấu bị giới hạn bởi số bit biểu diễn n. Bù 2 (Two's complement) là phương pháp chuẩn để biểu diễn số nguyên có dấu trong máy tính.",
        "bullets": [
          "Số nguyên không dấu (Unsigned) n-bit: Giá trị từ 0 (0...0) đến 2^n - 1 (1...1). Ví dụ 8-bit: 0 đến 255; 16-bit (1 word): 0 đến 65,535.",
          "Số nguyên có dấu Bù 2 (Two's Complement) n-bit: Bit trái cùng là bit dấu (0 là không âm, 1 là âm). Giá trị từ Min = -2^(n-1) (mẫu 10...0) đến Max = 2^(n-1) - 1 (mẫu 01...1).",
          "Quy tắc tìm số đối (-X) trong Bù 2: Biểu diễn X dưới dạng nhị phân n-bit -> đảo toàn bộ bit (0 thành 1, 1 thành 0, gọi là Bù 1) -> cộng thêm 1 (bỏ bit tràn vượt quá n bit nếu có).",
          "Tính nhanh giá trị thập phân từ chuỗi Bù 2 n-bit: Nếu bit trái cùng là 0 thì đổi bình thường; nếu bit trái cùng là 1 thì áp dụng trọng số âm cho bit đầu (-2^(n-1)) cộng với các bit còn lại, hoặc lấy Bù 2 ngược lại để tìm trị tuyệt đối rồi gắn dấu trừ.",
          "Cộng/trừ trong Bù 2: Thực hiện cộng nhị phân trực tiếp các số có dấu và bỏ phần bit tràn vượt quá kích thước n bit đang xét. Phép trừ A - B được chuyển thành A + (-B).",
          "Hệ thống số quá K (Excess notation): Một cách biểu diễn số nguyên có dấu khác, dùng giá trị lệch K = 2^(n-1) cho mẫu n-bit (ví dụ 3-bit là quá 4, 8-bit là quá 128). Giá trị biểu diễn = Giá trị không dấu - K.",
          "Hạn chế khi biểu diễn số: Overflow (Tràn số) xảy ra khi kết quả vượt ngoài phạm vi biểu diễn của n-bit (trong Bù 2: cộng hai số cùng dấu cho kết quả trái dấu). Truncation (Cắt cụt/Sai số) xảy ra khi giá trị thực không thể biểu diễn chính xác tuyệt đối với số bit hữu hạn."
        ],
        "tables": [
          {
            "title": "Phạm vi biểu diễn số nguyên theo số bit n",
            "headers": [
              "Số bit (n)",
              "Không dấu (Min .. Max)",
              "Có dấu Bù 2 (Min .. Max)",
              "Hệ số quá K"
            ],
            "rows": [
              [
                "4 bit",
                "0 .. 15",
                "-8 .. +7",
                "Quá 8"
              ],
              [
                "6 bit",
                "0 .. 63",
                "-32 .. +31",
                "Quá 32"
              ],
              [
                "8 bit",
                "0 .. 255",
                "-128 .. +127",
                "Quá 128"
              ],
              [
                "16 bit",
                "0 .. 65,535",
                "-32,768 .. +32,767",
                "Quá 32,768"
              ],
              [
                "32 bit",
                "0 .. 4,294,967,295",
                "-2,147,483,648 .. +2,147,483,647",
                "Quá 2^31"
              ],
              [
                "64 bit",
                "0 .. 2^64 - 1",
                "-2^63 .. +2^63 - 1",
                "Quá 2^63"
              ]
            ]
          }
        ],
        "formulas": [
          "6-bit Bù 2: Min = 100000_2 = -32; Max = 011111_2 = +31.",
          "8-bit Bù 2: Min = 10000000_2 = -128; Max = 01111111_2 = +127.",
          "Đổi -56 sang 8-bit Bù 2 (Trang 9): +56 = 00111000 -> đảo bit = 11000111 -> cộng 1 = 11001000_2.",
          "Giải mã 8-bit Bù 2: 10110110_2 = -128 + 32 + 16 + 4 + 2 = -74_10.",
          "Cộng 6-bit Bù 2: (-12) + (-9) = 110100 + 110111 = (1)101011 -> bỏ bit tràn còn 101011_2 = -21."
        ],
        "notes": []
      },
      {
        "heading": "6. Biểu diễn Số chấm động chuẩn IEEE 754 (32-bit & 64-bit)",
        "summary": "Chuẩn IEEE 754 biểu diễn số thực có phần thập phân theo 3 thành phần: Bit dấu (Sign), Phần mũ dạng quá K (Exponent) và Phần định trị (Mantissa/Fraction).",
        "bullets": [
          "Dạng chuẩn hóa nhị phân: Mọi số thực khác 0 đều đưa về dạng ±1.M * 2^E, trong đó M là phần lẻ sau dấu chấm và E là số mũ thực.",
          "Cấu trúc IEEE 754 chính xác đơn (32-bit): 1 bit Sign | 8 bit Exponent (quá K = 127) | 23 bit Mantissa.",
          "Cấu trúc IEEE 754 chính xác kép (64-bit): 1 bit Sign | 11 bit Exponent (quá K = 1023) | 52 bit Mantissa.",
          "Công thức số quá K cho trường Exponent n-bit: K = 2^(n - 1) - 1. Với n = 8 được K = 127; với n = 11 được K = 1023.",
          "Công thức giá trị chung: N = (-1)^S * (1.M) * 2^(e - K), trong đó S là bit dấu (0 là dương, 1 là âm), e là giá trị thập phân của trường Exponent.",
          "Quy trình đổi thập phân -> IEEE 754 32-bit: (1) Đổi phần nguyên và phần lẻ sang nhị phân; (2) Chuẩn hóa về ±1.M * 2^E; (3) Ghi bit Sign (0/1), tính e = E + 127 rồi đổi sang 8 bit, lấy M và điền thêm các số 0 vào bên phải cho đủ 23 bit.",
          "Quy trình đổi IEEE 754 32-bit -> thập phân: (1) Tách 1 bit Sign, 8 bit Exponent, 23 bit Mantissa; (2) Tính E = e - 127; (3) Ghép bit ẩn 1 thành 1.M (bỏ các số 0 thừa ở cuối); (4) Tính (-1)^S * 1.M * 2^E (dịch dấu chấm theo E rồi đổi sang hệ 10)."
        ],
        "tables": [
          {
            "title": "So sánh cấu trúc chuẩn IEEE 754 (32-bit và 64-bit)",
            "headers": [
              "Chuẩn",
              "Sign (Dấu)",
              "Exponent (Mũ)",
              "Giá trị Bias (K)",
              "Mantissa (Định trị)"
            ],
            "rows": [
              [
                "Chính xác đơn (32-bit)",
                "1 bit",
                "8 bits",
                "127",
                "23 bits"
              ],
              [
                "Chính xác kép (64-bit)",
                "1 bit",
                "11 bits",
                "1023",
                "52 bits"
              ]
            ]
          }
        ],
        "formulas": [
          "Ví dụ vở 1 (13.25): 13.25_10 = 1101.01_2 = +1.10101 * 2^3 -> S=0, e = 3+127 = 130 (1000 0010), M = 10101 + 18 số 0 -> 0 10000010 10101000000000000000000.",
          "Ví dụ vở 2 (-25.375): -25.375_10 = -11001.011_2 = -1.1001011 * 2^4 -> S=1, e = 4+127 = 131 (1000 0011), M = 1001011 + 16 số 0 -> 1 10000011 10010110000000000000000.",
          "Ví dụ vở 3 (-0.15625): -0.15625_10 = -0.00101_2 = -1.01 * 2^(-3) -> S=1, e = -3+127 = 124 (0111 1100), M = 01 + 21 số 0 -> 1 01111100 01000000000000000000000.",
          "Ví dụ slide (-5.25): -5.25_10 = -101.01_2 = -1.0101 * 2^2 -> S=1, e = 2+127 = 129 (1000 0001), M = 0101 + 19 số 0 -> 1 10000001 01010000000000000000000.",
          "Ví dụ đổi ngược slide: 1 10000010 10101100000000000000000 -> S=1 (-), e=130 -> E=3, 1.M = 1.101011 -> -1.101011 * 2^3 = -1101.011_2 = -13.375_10."
        ],
        "notes": []
      },
      {
        "heading": "7. Lưu trữ ngoài (Mass Storage), Tổ chức File & Buffer",
        "summary": "Lưu trữ ngoài có dung lượng lớn, giá thành rẻ, không mất dữ liệu khi mất điện nhưng tốc độ chậm hơn bộ nhớ chính. Để khắc phục chênh lệch tốc độ và chuyển đổi dữ liệu, hệ thống dùng vùng đệm Buffer.",
        "bullets": [
          "Đặc điểm lưu trữ ngoài: Lưu trữ lâu dài (không khả biến), dung lượng lớn hơn nhiều và chi phí trên mỗi GB rẻ hơn RAM, nhưng tốc độ truy cập chậm hơn.",
          "Công nghệ Từ tính (Magnetic Systems): Đĩa cứng HDD (lưu trên mặt đĩa quay chia thành các vòng đồng tâm gọi là Track, mỗi track chia thành Sector; tập hợp các track cùng bán kính trên tất cả các mặt đĩa gọi là Cylinder) và Băng từ (Magnetic Tape, truy cập tuần tự).",
          "Các thông số hiệu năng đĩa từ HDD: Seek time (thời gian di chuyển đầu đọc/ghi đến đúng track); Latency / Rotational delay (thời gian chờ sector xoay tới dưới đầu đọc/ghi, trung bình bằng một nửa thời gian quay 1 vòng); Transfer time / Transfer rate (thời gian/tốc độ truyền toàn bộ sector vào bộ nhớ).",
          "Công thức thời gian truy cập đĩa từ: Access Time = Seek Time + Latency + Transfer Time.",
          "Công nghệ Quang học (Optical Systems): Đĩa CD, DVD sử dụng tia laser để đọc/ghi dữ liệu trên bề mặt phản quang.",
          "Công nghệ Flash & SSD: USB Flash Drive, thẻ nhớ SD (Secure Digital) và ổ cứng thể rắn SSD (Solid State Drive). SSD dùng chip nhớ bán dẫn không có bộ phận chuyển động cơ học nên bền hơn, chống sốc tốt và có Seek time gần như bằng 0, tốc độ vượt trội so với HDD (nhưng giá trên mỗi GB cao hơn và có giới hạn chu kỳ ghi).",
          "Tổ chức File: File là đơn vị lưu trữ logic trên bộ nhớ ngoài, gồm các trường (Fields) và trường khóa (Keyfields). Phân biệt bản ghi vật lý (Physical record) trên thiết bị với bản ghi logic (Logical record) ở mức phần mềm.",
          "Buffer (Bộ nhớ đệm): Là một vùng nhớ được dùng để lưu trữ dữ liệu tạm thời, thường đóng vai trò trung gian trong quá trình truyền tải hoặc chuyển đổi dữ liệu giữa các thiết bị có tốc độ chênh lệch."
        ],
        "tables": [],
        "formulas": [
          "Bài toán HDD trong slide (7200 RPM): 7200 vòng/phút = 120 vòng/giây -> 1 vòng mất 8.33 ms. Với 1000 track/bề mặt, 0.02 ms/track, trung bình di chuyển 300 track, 64 sector/track: Seek time TB = 300 * 0.02 = 6 ms; Average Latency = 8.33 / 2 = 4.17 ms; Transfer time = (1/64) * 8.33 = 0.13 ms -> Access time TB ≈ 10.30 ms."
        ],
        "notes": []
      }
    ]
  },
  {
    "id": "ch3",
    "order": 3,
    "title": "Chương 3: Thao tác dữ liệu & Kiến trúc máy tính",
    "shortTitle": "Thao tác dữ liệu",
    "badge": "Chương 3",
    "overview": "Chương 3 trình bày cách máy tính tổ chức phần cứng theo mô hình chương trình lưu trữ (Von Neumann), cấu trúc và cơ chế hoạt động của CPU (ALU, CU, thanh ghi, bus), ngôn ngữ máy 16-bit (tập lệnh Vole), chu kỳ máy (Fetch, Decode, Execute), các phép toán thao tác bit (AND, OR, XOR, masking, dịch/xoay bit), giao tiếp thiết bị ngoại vi (Controller, DMA, Memory-mapped I/O) và các kỹ thuật tăng tốc xử lý (Pipelining, SIMD, MIMD).",
    "handwrittenHighlights": [
      "CPU gồm ALU (đơn vị số học & logic), CU (điều khiển) và Registers (thanh ghi). Giao tiếp với Memory qua Bus (Trang 14).",
      "Thanh ghi (Registers) không có address, gọi theo ký hiệu bất kỳ (R0, R1...), truy cập nhanh hơn memory cells, không dùng lưu trữ chung mà trữ đối số cho ALU tính (Trang 14).",
      "Tăng tốc CPU: Hyperthreading, Hypertransport, tăng số chu kỳ xung nhịp (Hz/MHz/GHz), Overclocking giúp hiệu suất cao nhưng nhanh nóng (Trang 14).",
      "Ngôn ngữ máy Vole (16 bit): Op-code 4 bit (đóng khung đỏ, tối đa 2^4 = 16 lệnh) + Operand 12 bit (diễn giải phụ thuộc Op-code). RISC ít lệnh chạy nhanh; CISC nhiều lệnh tiện lợi (Trang 15).",
      "Bảng phép toán bit thuộc lòng (Trang 15): OR 1 (bật/lật bit), OR 0 (giữ bit), AND 0 (tắt bit), AND 1 (giữ bit), XOR 0 (giữ bit), XOR 1 (đảo bit).",
      "Lưu ý đề thi (Trang 28): Có câu cho đoạn lệnh máy Vole, chạy xong hỏi giá trị còn lại trong thanh ghi Re 0, Re 1.",
      "Theo ghi chú Trang 28: đề thi có phần đọc một đoạn lệnh máy Vole (3 đến 5 lệnh) rồi xác định giá trị thanh ghi R0, R1 (hoặc ô nhớ, PC) sau khi chạy xong.",
      "Thuộc lòng bảng Op-code 1..C, đặc biệt phân biệt `1 RXY` (lấy từ ô nhớ XY) với `2 RXY` (nạp hằng XY), và thứ tự `4 0RS` (chép R sang S) với `5 RST` (R = S + T).",
      "Nắm chắc quy tắc masking: `AND 0` tắt bit, `AND 1` giữ; `OR 1` bật bit, `OR 0` giữ; `XOR 1` đảo bit, `XOR 0` giữ; `9RRR` xóa thanh ghi về 0.",
      "Phân biệt Circular Shift (xoay vòng không mất bit, xoay trái K bit = xoay phải 8-K bit) và Logical Shift (mất bit đẩy ra, chèn 0 vào đầu còn lại)."
    ],
    "sections": [
      {
        "heading": "1. Kiến trúc Von Neumann, Bo mạch chủ và CPU",
        "summary": "Máy tính hiện đại hoạt động dựa trên khái niệm chương trình lưu trữ (Stored Program Concept / kiến trúc Von Neumann): cả dữ liệu và chương trình đều được mã hóa thành các mẫu bit (bit patterns) và lưu trữ trong bộ nhớ chính (Main Memory), cho phép CPU lấy lệnh ra thực thi và thay đổi chương trình dễ dàng.",
        "bullets": [
          "Bo mạch chủ (Motherboard): bảng mạch in chính chứa hệ thống bus, CPU, RAM, khe cắm mở rộng (expansion slots), cụm tản nhiệt/quạt, chip BIOS, chipset, ổ cắm (sockets) và các cổng kết nối (ports).",
          "Bus (Đường truyền): đường dẫn tín hiệu điện truyền dữ liệu giữa CPU và bộ nhớ chính hoặc giữa các thành phần khác nhau trên bo mạch chủ. Lượng dữ liệu CPU có thể xử lý tại một thời điểm phụ thuộc vào kích thước của bus dữ liệu (data bus).",
          "CPU (Central Processing Unit / Bộ vi xử lý): được ví như bộ não của máy tính, thực thi chương trình (chuỗi các lệnh đã lưu trữ sẵn trong bộ nhớ). Gồm 3 khối chính: Đơn vị số học/logic (ALU), Đơn vị điều khiển (CU) và các Thanh ghi (Registers).",
          "ALU (Arithmetic/Logic Unit): thực hiện các phép toán số học (cộng, trừ, nhân, chia) và logic (AND, OR, XOR, so sánh bằng nhau). Thành phần gồm các thanh ghi, mạch kết nối nội bộ và mạch ALU.",
          "CU (Control Unit): điều khiển hoạt động của CPU và điều phối thực thi lệnh qua chu trình nạp lệnh (fetch), giải mã lệnh (decode) và thực thi lệnh (execute).",
          "CPU đa nhân (Multi-core): tích hợp nhiều nhân xử lý trên cùng một con chip như Dual Core (2 nhân), Triple Core (3 nhân), Quad Core (4 nhân), Hexa-Core (6 nhân), Octa-Core (8 nhân)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "2. Xung nhịp CPU, Ép xung và Công nghệ tăng tốc",
        "summary": "Tốc độ hoạt động của CPU được đo bằng số chu kỳ xung nhịp mỗi giây (cycles per second), kết hợp với các công nghệ như Hyperthreading, Hypertransport và ép xung để cải thiện hiệu năng.",
        "bullets": [
          "Đơn vị đo xung nhịp: Hertz (Hz = số chu kỳ / giây), 1 MHz = 1.000.000 Hz, 1 GHz = 1.000.000.000 Hz. Số chu kỳ mỗi giây càng lớn thì CPU thực hiện lệnh càng nhanh.",
          "Overclocking (Ép xung): kỹ thuật làm cho bộ vi xử lý hoạt động ở tốc độ cao hơn thông số thiết kế ban đầu của nhà sản xuất. Giúp CPU đạt hiệu suất cao hơn nhưng làm linh kiện nhanh nóng.",
          "Hyperthreading (Siêu phân luồng): kỹ thuật cho phép nhiều luồng/tiến trình chạy đồng thời trên CPU để nâng cao hiệu năng xử lý.",
          "Hypertransport (Siêu truyền tải): công nghệ liên kết tốc độ cao giúp truyền dữ liệu nhanh giữa các thành phần, tránh tắc nghẽn thông tin."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "3. Phân biệt Thanh ghi (Registers) và Ô nhớ (Memory Cells)",
        "summary": "Thanh ghi nằm bên trong CPU còn ô nhớ (Memory Cell) nằm trong bộ nhớ chính (RAM). Dù đều lưu trữ các mẫu bit, hai loại này khác nhau rõ rệt về cách đánh địa chỉ, tốc độ và mục đích sử dụng.",
        "bullets": [
          "Cách truy cập: Thanh ghi không có địa chỉ bộ nhớ dạng số mà được truy cập bằng tên định danh đặc biệt (như A, X, hoặc R0 đến RF). Ô nhớ trong Main Memory có địa chỉ dạng số tăng dần (ví dụ từ 00 đến FF trong máy mẫu).",
          "Tốc độ truy cập: Thanh ghi có tốc độ truy cập nhanh hơn rất nhiều so với các ô nhớ RAM thông thường, là nơi thông tin sẵn sàng nhất cho CPU thao tác.",
          "Mục đích sử dụng: Thanh ghi không dùng cho mục đích lưu trữ chung đại trà mà dùng cho mục đích chuyên biệt (như giữ toán hạng đầu vào và kết quả cho ALU). Một ALU điển hình có 16, 32 hoặc 64 thanh ghi.",
          "Phân loại thanh ghi: Thanh ghi đa dụng (General-purpose registers, dùng lưu trữ toán hạng/dữ liệu tạm) và Thanh ghi chuyên dụng (Special-purpose registers, gồm PC và IR)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "4. Ngôn ngữ máy Vole (16-bit), RISC vs CISC và Bảng Op-code",
        "summary": "Ngôn ngữ máy (Machine language) là tập hợp tất cả các chỉ thị mã máy dạng mẫu bit mà CPU nhận diện được. Máy tính mẫu Vole dùng 16 thanh ghi đa dụng (0 đến F), bộ nhớ chính 256 ô nhớ (địa chỉ hex 00 đến FF, mỗi ô 1 byte) và độ dài mỗi lệnh là 16 bit (2 byte, biểu diễn bằng 4 ký tự Hex).",
        "bullets": [
          "Cấu trúc lệnh máy 16-bit: gồm 4 bit đầu là Mã thao tác (Op-code, biểu diễn tối đa 2^4 = 16 loại lệnh) và 12 bit sau là Toán hạng (Operand). Cách diễn giải toán hạng phụ thuộc vào giá trị của Op-code.",
          "Kiến trúc RISC (Reduced Instruction Set Computing): tập lệnh rút gọn, ít lệnh, đơn giản, hiệu quả và thực thi nhanh (ví dụ: ARM, PowerPC).",
          "Kiến trúc CISC (Complex Instruction Set Computing): tập lệnh phức hợp, nhiều lệnh, tiện lợi và mạnh mẽ (ví dụ: Intel x86).",
          "3 nhóm lệnh máy cơ bản: (1) Truyền dữ liệu (Data Transfer: sao chép dữ liệu giữa thanh ghi và ô nhớ, gồm opcode 1, 2, 3, 4); (2) Số học/Logic (Arithmetic/Logic: tính ra mẫu bit mới từ mẫu bit sẵn có, gồm opcode 5, 6, 7, 8, 9, A); (3) Điều khiển (Control: điều hướng luồng thực thi chương trình, gồm opcode B, C).",
          "Lưu ý quan trọng khi đọc lệnh: Với các lệnh 3 thanh ghi như 5 RST, 6 RST, 7 RST, 8 RST, 9 RST thì R là thanh ghi ĐÍCH lưu kết quả, còn S và T là hai thanh ghi NGUỒN. Riêng lệnh 4 0RS sao chép từ thanh ghi R sang thanh ghi S."
        ],
        "tables": [
          {
            "title": "Bảng mã lệnh ngôn ngữ máy Vole (Op-code 1 đến C)",
            "headers": [
              "Op-code",
              "Operand",
              "Nhóm lệnh",
              "Ý nghĩa và thao tác"
            ],
            "rows": [
              [
                "1",
                "RXY",
                "Data Transfer",
                "LOAD: Nạp nội dung từ ô nhớ có địa chỉ XY vào thanh ghi R."
              ],
              [
                "2",
                "RXY",
                "Data Transfer",
                "LOAD trực tiếp: Nạp trực tiếp giá trị hằng XY vào thanh ghi R."
              ],
              [
                "3",
                "RXY",
                "Data Transfer",
                "STORE: Lưu nội dung thanh ghi R vào ô nhớ có địa chỉ XY."
              ],
              [
                "4",
                "0RS",
                "Data Transfer",
                "MOVE: Sao chép nội dung thanh ghi R sang thanh ghi S."
              ],
              [
                "5",
                "RST",
                "Arithmetic/Logic",
                "ADD (Bù 2): Cộng hai giá trị trong thanh ghi S và T theo biểu diễn bù 2, lưu kết quả vào thanh ghi R."
              ],
              [
                "6",
                "RST",
                "Arithmetic/Logic",
                "ADD (Số chấm động): Cộng hai giá trị trong thanh ghi S và T theo số dấu phẩy động, lưu kết quả vào thanh ghi R."
              ],
              [
                "7",
                "RST",
                "Arithmetic/Logic",
                "OR: Thực hiện phép OR từng bit giữa thanh ghi S và T, lưu vào thanh ghi R."
              ],
              [
                "8",
                "RST",
                "Arithmetic/Logic",
                "AND: Thực hiện phép AND từng bit giữa thanh ghi S và T, lưu vào thanh ghi R."
              ],
              [
                "9",
                "RST",
                "Arithmetic/Logic",
                "XOR: Thực hiện phép XOR từng bit giữa thanh ghi S và T, lưu vào thanh ghi R."
              ],
              [
                "A",
                "R0X",
                "Arithmetic/Logic",
                "ROTATE: Xoay vòng mẫu bit trong thanh ghi R sang phải X lần."
              ],
              [
                "B",
                "RXY",
                "Control",
                "JUMP có điều kiện: So sánh nội dung thanh ghi R với thanh ghi 0; nếu bằng nhau thì gán PC = XY để nhảy tới lệnh ở ô nhớ XY. Nếu R là 0 (dạng B0XY) thì luôn nhảy (nhảy vô điều kiện)."
              ],
              [
                "C",
                "000",
                "Control",
                "HALT: Dừng thực thi chương trình."
              ]
            ]
          }
        ],
        "formulas": [
          "Giải mã 35A7: Op-code 3 (Store), thanh ghi nguồn là 5, địa chỉ ô nhớ đích là A7 (lưu nội dung R5 vào ô nhớ A7).",
          "Giải mã 20A3: Op-code 2 (Load hằng), nạp trực tiếp giá trị hex A3 vào thanh ghi 0.",
          "Giải mã 40A4: Op-code 4 (Move), sao chép nội dung thanh ghi A sang thanh ghi 4.",
          "Giải mã 9555: Op-code 9 (XOR), lấy R5 XOR R5 rồi lưu vào R5, kết quả luôn là 00000000 (00 hex).",
          "Giải mã B258: So sánh nội dung R2 với R0; nếu bằng nhau thì đặt giá trị 58 vào thanh ghi Program Counter (PC)."
        ],
        "notes": []
      },
      {
        "heading": "5. Thực thi chương trình & Chu kỳ máy (Machine Cycle)",
        "summary": "Quá trình thực thi chương trình được điều phối bởi hai thanh ghi chuyên dụng là Bộ đếm chương trình (PC) và Thanh ghi lệnh (IR) theo vòng lặp 3 bước liên tục.",
        "bullets": [
          "Program Counter (PC / Bộ đếm chương trình): thanh ghi chuyên dụng chứa địa chỉ của lệnh TIẾP THEO sẽ được thực thi.",
          "Instruction Register (IR / Thanh ghi lệnh): thanh ghi chuyên dụng chứa lệnh HIỆN ĐANG được thực thi.",
          "Bước 1 - Fetch (Nạp lệnh): CPU đọc lệnh tại địa chỉ do PC trỏ tới từ bộ nhớ chính qua Bus (gồm 2 ô nhớ liên tiếp) để đưa vào IR, sau đó tự động tăng giá trị PC lên 2 (vì mỗi lệnh Vole dài 2 byte) để trỏ tới lệnh kế tiếp.",
          "Bước 2 - Decode (Giải mã lệnh): Đơn vị điều khiển (CU) kiểm tra và giải mã mẫu bit đang nằm trong IR để xác định Op-code và Operand.",
          "Bước 3 - Execute (Thực thi lệnh): Thực hiện hành động được yêu cầu bởi lệnh trong IR (ví dụ kích hoạt ALU tính toán, truyền dữ liệu, hoặc cập nhật lại PC nếu gặp lệnh nhảy B RXY thỏa điều kiện)."
        ],
        "tables": [],
        "formulas": [
          "Giả sử chương trình bắt đầu ở địa chỉ A0 (chứa lệnh 156C tại hai ô A0 và A1). Ban đầu PC = A0. Khi Fetch xong, IR = 156C và PC tăng thành A2 để chuẩn bị cho lệnh kế tiếp.",
          "Giả sử lệnh B1A5 nằm tại hai ô E0 và E1. Khi Fetch xong, PC tự tăng thành E2. Ở bước Execute: nếu R1 == R0 thì PC bị ghi đè thành A5; nếu R1 != R0 thì PC giữ nguyên là E2."
        ],
        "notes": []
      },
      {
        "heading": "6. Phép toán Bit, Kỹ thuật Masking và Dịch/Xoay Bit",
        "summary": "Các phép toán thao tác trực tiếp trên từng bit là nền tảng để kiểm tra, bật, tắt, đảo bit và dịch chuyển dữ liệu trong thanh ghi.",
        "bullets": [
          "Kỹ thuật tạo mặt nạ bit (Masking): sử dụng một mẫu bit (mask) kết hợp với AND, OR, XOR để tác động có chọn lọc lên các bit cụ thể.",
          "Mặt nạ với AND (Tắt bit / Xóa bit về 0): x AND 0 = 0 (xóa bit về 0), x AND 1 = x (giữ nguyên bit). Ví dụ: AND với 01111111 để đặt MSB về 0 mà không ảnh hưởng 7 bit còn lại.",
          "Mặt nạ với OR (Bật bit / Đặt bit lên 1): x OR 1 = 1 (đặt bit lên 1), x OR 0 = x (giữ nguyên bit). Ví dụ: OR với 10000000 để bật MSB lên 1 mà không ảnh hưởng 7 bit còn lại.",
          "Mặt nạ với XOR (Đảo bit): x XOR 1 = NOT x (đảo bit 0 thành 1 và ngược lại), x XOR 0 = x (giữ nguyên bit). Đặc biệt R XOR R luôn bằng 0.",
          "Dịch vòng / Xoay bit (Circular shift / Rotation): bit bị đẩy ra ngoài ở một đầu được đưa vòng lại chèn vào chỗ trống ở đầu bên kia, không làm mất thông tin. Trên thanh ghi 8-bit: xoay phải 8 lần giữ nguyên giá trị (ví dụ A508); xoay trái K bit tương đương xoay phải (8 - K) bit (ví dụ xoay trái 3 bit tương đương A R05).",
          "Dịch logic (Logical shift): dịch trái hoặc dịch phải một số vị trí; bit tràn ra ngoài bị loại bỏ và luôn chèn bit 0 vào vị trí trống ở đầu còn lại.",
          "Dịch số học (Arithmetic shift): dùng cho số có dấu nhằm giữ nguyên giá trị dấu khi dịch bit."
        ],
        "tables": [
          {
            "title": "Tóm tắt quy tắc Masking trên từng bit x",
            "headers": [
              "Phép toán với bit 0",
              "Phép toán với bit 1",
              "Công dụng chính"
            ],
            "rows": [
              [
                "x AND 0 = 0 (Tắt/Xóa về 0)",
                "x AND 1 = x (Giữ nguyên)",
                "Xóa một số bit về 0 và giữ lại các bit cần thiết"
              ],
              [
                "x OR 0 = x (Giữ nguyên)",
                "x OR 1 = 1 (Bật/Đặt lên 1)",
                "Bật một số bit lên 1 và giữ nguyên các bit còn lại"
              ],
              [
                "x XOR 0 = x (Giữ nguyên)",
                "x XOR 1 = NOT x (Đảo bit)",
                "Đảo trạng thái các bit được chọn hoặc xóa thanh ghi về 0 (R XOR R)"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "7. Giao tiếp thiết bị (I/O, DMA, Memory-mapped I/O) & Kiến trúc song song",
        "summary": "Máy tính giao tiếp với thiết bị ngoại vi qua các bộ điều khiển gắn trên bus hệ thống và sử dụng kỹ thuật đường ống hoặc xử lý song song để tăng thông lượng.",
        "bullets": [
          "Bộ điều khiển (Controller): thiết bị phần cứng trung gian xử lý giao tiếp giữa máy tính và thiết bị ngoại vi (chuyên dụng hoặc đa dụng như USB, FireWire). Lưu ý phân biệt Controller (phần cứng) với Driver (phần mềm giúp hệ điều hành làm việc với Controller).",
          "USB và FireWire: hỗ trợ trao đổi nóng (hot-swapping: cắm/rút không cần tắt máy) và Plug-and-Play (PnP: tự động nhận diện thiết bị). Các chuẩn đầu nối hình ảnh gồm VGA (analog), DVI và HDMI (kỹ thuật số).",
          "Giao tiếp nối tiếp (Serial) vs Song song (Parallel): các chuẩn nối tiếp hiện đại (USB, SATA) nhanh và phổ biến hơn giao tiếp song song cũ vì ít nhiễu xuyên âm (crosstalk) giữa các dây và tránh lệch pha (skew), cho phép nâng tần số xung nhịp lên rất cao.",
          "DMA (Direct Memory Access): cơ chế cho phép bộ điều khiển (Controller) của thiết bị ngoại vi đọc/ghi trực tiếp khối dữ liệu vào RAM mà không cần CPU trung gian từng bước; CPU chỉ phát lệnh khởi tạo rồi rảnh tay xử lý việc khác.",
          "Memory-mapped I/O: kỹ thuật gán địa chỉ trong không gian địa chỉ bộ nhớ cho các cổng/thanh ghi của thiết bị I/O, giúp CPU giao tiếp với ngoại vi bằng chính các lệnh đọc/ghi bộ nhớ thông thường (như LOAD/STORE).",
          "Pipelining (Kỹ thuật đường ống): chồng chéo các bước của chu kỳ máy cho nhiều lệnh cùng lúc (lệnh 1 Execute, lệnh 2 Decode, lệnh 3 Fetch) giống dây chuyền lắp ráp để tăng thông lượng.",
          "Xử lý song song (Parallel Processing) theo phân loại Flynn: SISD (không song song: 1 lệnh, 1 dữ liệu), SIMD (cùng 1 chương trình/lệnh chạy trên nhiều dữ liệu khác nhau), MIMD (nhiều chương trình/lệnh chạy đồng thời trên nhiều dữ liệu khác nhau, điển hình là CPU đa nhân hiện đại)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Thuật ngữ cần nhớ nhanh",
        "summary": "Bảng thuật ngữ trọng tâm xuất hiện trong bài giảng và câu hỏi trắc nghiệm.",
        "bullets": [],
        "tables": [
          {
            "title": "Từ điển nhanh của chương",
            "headers": [
              "Thuật ngữ",
              "Giải thích"
            ],
            "rows": [
              [
                "CPU",
                "Bộ xử lý trung tâm, gồm ALU, CU và Registers, thực thi chuỗi lệnh lưu trong bộ nhớ."
              ],
              [
                "ALU (Arithmetic/Logic Unit)",
                "Đơn vị thực hiện phép toán số học và phép toán logic."
              ],
              [
                "CU (Control Unit)",
                "Đơn vị điều khiển, điều phối quá trình Fetch, Decode, Execute."
              ],
              [
                "Register (Thanh ghi)",
                "Ô lưu trữ tốc độ cao nằm trong CPU, truy cập bằng tên định danh (R0..RF, PC, IR)."
              ],
              [
                "Program Counter (PC)",
                "Thanh ghi chuyên dụng lưu địa chỉ của lệnh tiếp theo cần thực thi."
              ],
              [
                "Instruction Register (IR)",
                "Thanh ghi chuyên dụng lưu mã lệnh hiện đang thực thi."
              ],
              [
                "Op-code & Operand",
                "Hai phần của lệnh máy: Op-code (4 bit) chỉ định thao tác, Operand (12 bit) cung cấp thông số/đối tượng thao tác."
              ],
              [
                "Overclocking",
                "Ép xung CPU chạy nhanh hơn thông số gốc của nhà sản xuất, tăng hiệu năng nhưng nhanh nóng."
              ],
              [
                "Masking",
                "Kỹ thuật dùng mẫu bit mặt nạ với AND/OR/XOR để xóa, bật hoặc đảo các bit chỉ định."
              ],
              [
                "DMA (Direct Memory Access)",
                "Cho phép bộ điều khiển thiết bị ngoại vi truy cập trực tiếp vào RAM mà không qua CPU."
              ],
              [
                "Memory-mapped I/O",
                "Ánh xạ cổng thiết bị vào không gian địa chỉ bộ nhớ để CPU dùng lệnh đọc/ghi bộ nhớ giao tiếp với ngoại vi."
              ],
              [
                "Pipelining",
                "Thực thi gối đầu các bước Fetch, Decode, Execute của nhiều lệnh liên tiếp để tăng thông lượng CPU."
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch4",
    "order": 4,
    "title": "Chương 4: Hệ thống thông tin & Cơ sở dữ liệu",
    "shortTitle": "Hệ thống thông tin",
    "badge": "Chương 4",
    "overview": "Chương 4 trình bày khái niệm cơ sở dữ liệu (Database) so với hệ thống tập tin phẳng (Flat file), kiến trúc triển khai CSDL 3 tầng, quy trình 3 bước thiết kế CSDL (ERM và Relational Model), khái niệm và thành phần của Hệ thống thông tin (IS), phân biệt IS với IT, dữ liệu và thông tin, quy trình nghiệp vụ (Business Process), các loại hình hệ thống thông tin doanh nghiệp (TPS, MIS, DSS, ERP, ESS) và vòng đời phát triển cùng phân bổ chi phí HTTT.",
    "handwrittenHighlights": [
      "Database lưu dữ liệu kèm mối liên kết bên trong (internal links); khác với Flat file system một chiều không liên kết được thông tin (Trang 16).",
      "Kiến trúc ứng dụng CSDL: Database server (CSDL bản chất là phần mềm cài trên máy chủ) kết nối mạng hai chiều với Application software rồi tới User (Trang 16).",
      "3 bước thiết kế CSDL (Trang 16): (1) Phân tích nghiệp vụ (lưu cái gì, dùng mô hình ERM) -> (2) Thiết kế (lưu thế nào, dùng Relational Model dạng bảng) -> (3) Cài đặt.",
      "Phân biệt IS và IT (Trang 17): IT là một phần nằm trong IS. Paper-based IS có hàm lượng công nghệ thấp/lạc hậu; Computer-based IS có hàm lượng công nghệ cao/tiên tiến.",
      "Phân bổ công việc và chi phí phát triển HTTT (Trang 18): 43% phân tích dữ liệu/nghiệp vụ để cải tiến, 12-15% phần cứng và phần mềm, 15% huấn luyện sự thay đổi, 15% chuyển đổi dữ liệu.",
      "Phân biệt rạch ròi Database vs Flat file system, và IS vs IT (IT chỉ là một thành phần của IS).",
      "Nhớ 3 bước thiết kế CSDL: (1) Phân tích nghiệp vụ dùng ERM -> (2) Thiết kế dùng Relational Model -> (3) Cài đặt.",
      "Nhớ đúng thứ tự phân cấp dữ liệu: Bit -> Byte -> Field -> Record -> File -> Database; và trong bảng quan hệ: Row = Tuple = Record, Column = Attribute = Field.",
      "Phân biệt chức năng của TPS, MIS, DSS, ERP, ESS khi đọc tình huống doanh nghiệp.",
      "Ghi nhớ số liệu phân bổ chi phí triển khai HTTT mới trong vở: 43% phân tích nghiệp vụ/cải tiến, 12-15% phần cứng/phần mềm, 15% huấn luyện, 15% chuyển đổi dữ liệu; và giai đoạn tốn kém nhất toàn vòng đời SDLC là Bảo trì (Maintenance)."
    ],
    "sections": [
      {
        "heading": "1. Cơ sở dữ liệu (Database), Kiến trúc 3 tầng và Thiết kế CSDL",
        "summary": "Cơ sở dữ liệu khắc phục hạn chế của hệ thống tập tin phẳng nhờ các liên kết nội bộ cho phép khai thác dữ liệu đa chiều, được quản trị bởi DBMS và thiết kế theo quy trình 3 bước.",
        "bullets": [
          "Database system (Hệ thống CSDL): tập hợp dữ liệu có các mối liên kết nội bộ (internal links), giúp truy cập và khai thác thông tin từ nhiều góc nhìn (perspectives) khác nhau.",
          "Flat file system (Hệ thống tập tin phẳng): hệ thống lưu trữ tập tin một chiều (one-dimensional), không có liên kết giữa các thông tin nên chỉ xem được từ một góc nhìn duy nhất.",
          "Bản chất hệ quản trị CSDL (DBMS): là phần mềm trung gian (ví dụ MySQL, SQL Server) dùng để xây dựng, quản trị và truy xuất cơ sở dữ liệu (Excel là bảng tính, không phải DBMS thực thụ).",
          "Kiến trúc 3 tầng triển khai ứng dụng CSDL: Database (lưu dữ liệu, cài đặt và quản trị trên máy chủ Database server) kết nối mạng hai chiều (<->) với Application software / Application server, và tầng ngoài cùng là User tương tác thông qua Application software.",
          "Quy trình 3 bước thiết kế CSDL: Bước 1 là Phân tích nghiệp vụ (xác định cần lưu cái gì như Sinh viên, Giảng viên, Dạy-Học, Điểm bằng mô hình thực thể kết hợp ERM - Entity Relationship Model); Bước 2 là Thiết kế (xác định lưu như thế nào bằng mô hình quan hệ Relational Model); Bước 3 là Cài đặt trên hệ quản trị CSDL.",
          "Mô hình CSDL quan hệ (Relational Model): CSDL là tập hợp các bảng (table), mỗi bảng gọi là một quan hệ (relation), mỗi cột (column/field) ghi nhận một thuộc tính (attribute), mỗi dòng (row) là một bộ/bản ghi (tuple/record) mô tả một đối tượng cụ thể. Khóa chính (Primary Key) định danh duy nhất mỗi bản ghi và không được rỗng; Khóa ngoại (Foreign Key) dùng để liên kết giữa các bảng.",
          "Phân cấp dữ liệu từ nhỏ đến lớn: Bit -> Byte -> Field (Trường) -> Record (Bản ghi) -> File (Bảng) -> Database (Cơ sở dữ liệu)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "2. Khái niệm Hệ thống thông tin (IS), Thành phần và Phân biệt IS vs IT",
        "summary": "Hệ thống thông tin là một tổ hợp có cấu trúc gồm cả yếu tố con người, quy trình và công nghệ nhằm thu thập, xử lý, lưu trữ và phân phối thông tin phục vụ ra quyết định trong tổ chức.",
        "bullets": [
          "Định nghĩa IS: Tập hợp các thành phần có liên quan với nhau cùng thu thập/truy xuất (collect), xử lý (process), lưu trữ (store) và phân phối thông tin (distribute) nhằm hỗ trợ ra quyết định và kiểm soát trong một tổ chức.",
          "Các thành phần nguồn lực của IS: Con người (People - thành phần quan trọng nhất vì trực tiếp vận hành, bảo trì và ra quyết định), Phần cứng (Hardware), Phần mềm (Software), Mạng truyền thông (Communications networks), Tài nguyên dữ liệu (Data resources), Chính sách và quy trình (Policies and procedures).",
          "5 hoạt động chức năng của IS: Đầu vào (Input: thu thập dữ liệu thô qua bàn phím, máy quét, cảm biến...), Xử lý (Processing: biến dữ liệu thô thành đầu ra hữu ích), Lưu trữ (Storing: lưu dữ liệu phục vụ tính toán về sau), Đầu ra (Output: tạo báo cáo, văn bản, biểu đồ...), và Phản hồi (Feedback: thông tin phản hồi từ hệ thống/bên ngoài để điều chỉnh đầu vào hoặc quy trình xử lý).",
          "Phân biệt Data, Information, Knowledge: Data (Dữ liệu) là dòng các sự kiện thô chưa qua xử lý; Information (Thông tin) là dữ liệu đã được xử lý, đặt vào ngữ cảnh mang lại ý nghĩa; Knowledge (Tri thức) là thông tin được tích lũy từ học tập và trải nghiệm.",
          "Phân biệt IS và IT: IS bao gồm toàn bộ các thành phần và nguồn lực cần thiết (con người, quy trình, chính sách và công nghệ) để cung cấp thông tin cho tổ chức. IT (Công nghệ thông tin) chỉ là một phần của IS, gồm Hardware, Software, Networking và Database.",
          "Paper-based IS vs Computer-based IS (CBIS): Về mặt lý thuyết, IS có thể là hệ thống trên giấy (Paper-based IS) với hàm lượng công nghệ thấp và lạc hậu tại thời điểm hiện tại. Ngược lại, Computer-based IS (CBIS) có hàm lượng công nghệ cao và tiên tiến, là trọng tâm nghiên cứu và ứng dụng hiện nay."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "3. Quy trình nghiệp vụ (Business Process) và Phân loại HTTT (BIS)",
        "summary": "Hệ thống thông tin phục vụ các quy trình nghiệp vụ ở nhiều cấp bậc quản lý khác nhau trong doanh nghiệp thông qua các loại hình hệ thống chuyên biệt.",
        "bullets": [
          "Quy trình nghiệp vụ (Business Process): cách thức công việc được tổ chức, phối hợp và tập trung theo một chuỗi hoạt động có thứ tự nhằm tạo ra sản phẩm/dịch vụ có giá trị hoặc đạt mục tiêu kinh doanh (ví dụ quy trình xử lý đơn hàng Order fulfillment), thường được trực quan hóa bằng lưu đồ (Flowchart).",
          "Vai trò phân tích nghiệp vụ: Phân tích nghiệp vụ là tuyến đầu tiên để xây dựng dữ liệu; đòi hỏi kiến thức chuyên ngành (y tế, ngân hàng, giáo dục...), kiến thức CNTT và kỹ năng mềm (Soft skills) tốt để làm cầu nối tiếp xúc giữa khách hàng/nhân viên nghiệp vụ với đội ngũ kỹ thuật (vai trò Systems Analyst / Business Analyst).",
          "TPS (Transaction Processing System - Hệ thống xử lý giao dịch): phục vụ cấp tác nghiệp (nhân viên), ghi nhận và xử lý khối lượng lớn giao dịch lặp đi lặp lại hàng ngày (bán hàng, chấm công, rút tiền ATM).",
          "MIS (Management Information System - Hệ thống thông tin quản lý): tổng hợp dữ liệu từ TPS để tạo các báo cáo tóm tắt định kỳ (tuần/tháng) giúp quản lý giám sát hoạt động.",
          "DSS (Decision Support System - Hệ thống hỗ trợ ra quyết định): hỗ trợ quản lý cấp trung/cao giải quyết các bài toán bán cấu trúc hoặc không cấu trúc (phân tích 'What-if' hay 'Nếu... thì...'). Cấu tạo thường gồm Cơ sở mô hình (Model base), Cơ sở dữ liệu (Database), Giao diện người dùng (User Interface) và Dialogue manager.",
          "ESS (Executive Support System - Hệ thống hỗ trợ lãnh đạo cấp cao): cung cấp cái nhìn tổng quan phục vụ quyết định chiến lược dài hạn.",
          "ERP (Enterprise Resource Planning - Hoạch định nguồn lực doanh nghiệp): hệ thống xương sống tích hợp toàn bộ quy trình nghiệp vụ của doanh nghiệp (tài chính, nhân sự, kho, bán hàng...) vào một cơ sở dữ liệu duy nhất.",
          "Các nhánh khác của BIS: Thương mại điện tử (E-commerce / m-commerce / E-business), Hệ thống quản lý tri thức (KMS), AI và Hệ chuyên gia (Expert System), Trí tuệ doanh nghiệp và Kho dữ liệu (BI / Data Warehouse), CRM và SCM."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "4. Phát triển Hệ thống thông tin và Phân bổ chi phí",
        "summary": "Quá trình phát triển HTTT đi từ tìm hiểu nghiệp vụ đến triển khai và bảo trì, trong đó chi phí phân tích nghiệp vụ chiếm tỷ trọng lớn nhất khi xây dựng mới và bảo trì chiếm phần lớn chi phí toàn vòng đời.",
        "bullets": [
          "Các bước phát triển HTTT (theo vở ghi Trang 18 & slide 18): (1) Tìm hiểu nghiệp vụ / Thu thập yêu cầu -> (2) Phân tích vấn đề (nghiệp vụ, dữ liệu, hệ thống; tập trung trả lời 'What' - hệ thống cần làm gì) -> (3) Đưa công nghệ vào (Thiết kế 'How' - HTTT và CSDL) -> (4) Kiểm thử & Triển khai (Testing & Deployment) -> (5) Bảo trì (Maintenance).",
          "Các công cụ phát triển HTTT hỗ trợ xuyên suốt từ thu thập yêu cầu, phân tích quy trình nghiệp vụ, phân tích dữ liệu, phân tích thiết kế HTTT đến kiểm thử, triển khai và bảo trì.",
          "Chi phí toàn vòng đời SDLC: Giai đoạn Bảo trì (sửa lỗi, nâng cấp sau bàn giao) là giai đoạn tốn kém chi phí và thời gian nhất trong vòng đời hệ thống (thường chiếm 60 đến 80% tổng chi phí vòng đời)."
        ],
        "tables": [
          {
            "title": "Phân bổ công việc và chi phí triển khai một HTTT mới (theo vở ghi Trang 18)",
            "headers": [
              "Hạng mục công việc / chi phí",
              "Tỷ trọng (%)",
              "Ghi chú"
            ],
            "rows": [
              [
                "Phân tích dữ liệu / nghiệp vụ để cải tiến",
                "43%",
                "Chiếm tỷ trọng lớn nhất trong quá trình xây dựng mới"
              ],
              [
                "Phần cứng và Phần mềm",
                "12% - 15%",
                "Chi phí trang bị hạ tầng kỹ thuật và bản quyền/phần mềm"
              ],
              [
                "Huấn luyện sự thay đổi",
                "15%",
                "Đào tạo nhân sự thích nghi với quy trình và hệ thống mới"
              ],
              [
                "Chuyển đổi dữ liệu",
                "15%",
                "Chuẩn hóa và đưa dữ liệu cũ sang hệ thống mới"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Thuật ngữ cần nhớ nhanh",
        "summary": "Bảng thuật ngữ trọng tâm xuất hiện trong bài giảng và câu hỏi trắc nghiệm.",
        "bullets": [],
        "tables": [
          {
            "title": "Từ điển nhanh của chương",
            "headers": [
              "Thuật ngữ",
              "Giải thích"
            ],
            "rows": [
              [
                "Database System",
                "Tập hợp dữ liệu có các liên kết nội bộ giúp truy cập thông tin từ nhiều góc nhìn khác nhau."
              ],
              [
                "Flat File System",
                "Hệ thống lưu trữ tập tin một chiều, không có liên kết giữa các dữ liệu."
              ],
              [
                "DBMS (Database Management System)",
                "Phần mềm quản trị CSDL đóng vai trò trung gian để tạo, truy xuất và quản lý dữ liệu (ví dụ MySQL, SQL Server)."
              ],
              [
                "ERM (Entity Relationship Model)",
                "Mô hình thực thể kết hợp dùng trong bước phân tích nghiệp vụ để xác định cần lưu trữ những gì."
              ],
              [
                "Relational Model",
                "Mô hình quan hệ tổ chức CSDL thành các bảng (relation), cột (attribute) và dòng (tuple/record)."
              ],
              [
                "Primary Key (Khóa chính)",
                "Trường dùng để định danh duy nhất mỗi bản ghi trong bảng và không được phép rỗng."
              ],
              [
                "Information System (IS)",
                "Tập hợp các thành phần liên quan thu thập, xử lý, lưu trữ, phân phối thông tin và có phản hồi để hỗ trợ tổ chức."
              ],
              [
                "Information Technology (IT)",
                "Là một thành phần của IS, bao gồm Hardware, Software, Networking và Database."
              ],
              [
                "Business Process",
                "Chuỗi các hoạt động có thứ tự được phối hợp để tạo ra sản phẩm/dịch vụ hoặc đạt mục tiêu kinh doanh."
              ],
              [
                "TPS / MIS / DSS / ERP",
                "Các hệ thống thông tin doanh nghiệp theo cấp bậc và chức năng: xử lý giao dịch (TPS), báo cáo quản lý (MIS), hỗ trợ ra quyết định What-if (DSS), tích hợp toàn doanh nghiệp (ERP)."
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch5",
    "order": 5,
    "title": "Chương 5: Hệ điều hành",
    "shortTitle": "Hệ điều hành",
    "badge": "Chương 5",
    "overview": "Hệ điều hành (OS) là lớp phần mềm hệ thống nằm giữa phần cứng và các chương trình ứng dụng hoặc người dùng, đóng vai trò cung cấp giao diện máy ảo dễ sử dụng, an toàn và quản lý, điều phối các tài nguyên phần cứng một cách công bằng, hiệu quả.",
    "handwrittenHighlights": [
      "Trọng tâm bản viết tay (Trang 25 - 26): 6 loại HĐH theo hình thức xử lý gồm Xử lý theo lô, Đa chương, Chia sẻ thời gian, Song song, Thời gian thực và Phân tán.",
      "Trọng tâm bản viết tay (Trang 26): Nắm rõ vai trò Boot loader trong ROM, phân biệt Cold boot vs Warm boot và thuộc quy trình 6 bước (đặc biệt Bước 1: BIOS)."
    ],
    "sections": [
      {
        "heading": "Định nghĩa, vai trò và lợi ích của Hệ điều hành",
        "summary": "Hệ điều hành là cầu nối trung gian giữa phần cứng, ứng dụng và người dùng, giúp khai thác tài nguyên máy tính hiệu quả và an toàn.",
        "bullets": [
          "Định nghĩa: Lớp phần mềm nằm giữa phần cứng và chương trình ứng dụng / người dùng, cung cấp giao diện máy ảo (virtual machine) thuận tiện và an toàn.",
          "Bộ quản lý tài nguyên (Resource Manager): Cho phép các chương trình và người dùng chia sẻ tài nguyên phần cứng (CPU, bộ nhớ, thiết bị I/O) công bằng và hiệu quả.",
          "Phân loại phần mềm: Phần mềm ứng dụng (Application software), Phần mềm hệ thống (System software gồm HĐH và phần mềm tiện ích Utility software), Phần mềm tầng giữa (Middleware).",
          "5 chức năng cơ bản: Khởi động máy tính, quản lý ứng dụng, quản lý bộ nhớ, xử lý tín hiệu thiết bị đầu vào / đầu ra, cung cấp giao diện người dùng.",
          "Lợi ích với lập trình viên: Làm việc ở mức trừu tượng cao (ví dụ thao tác với tập tin thay vì các block vật lý trên ổ cứng) và đảm bảo tính tương thích.",
          "Lợi ích với người dùng: Dễ dàng sử dụng máy tính và bảo vệ an toàn giữa các chương trình cũng như giữa các người dùng khác nhau."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Lịch sử phát triển Hệ điều hành",
        "summary": "Sự phát triển của hệ điều hành gắn liền với các thế hệ công nghệ phần cứng máy tính qua 4 giai đoạn chính và định hướng tương lai.",
        "bullets": [
          "Thế hệ 1 (1945 - 1955): Công nghệ bóng đèn chân không và rờ le. Chưa có hệ điều hành, chỉ một người dùng vận hành trực tiếp bằng công tắc và đèn nhấp nháy.",
          "Thế hệ 2 (1955 - 1965): Công nghệ bán dẫn (transistors). Xuất hiện hệ điều hành đơn chương xử lý tuần tự theo lô (Batch processing) theo hàng đợi FIFO.",
          "Thế hệ 3 (1965 - 1980/1985): Công nghệ mạch tích hợp (IC). Xuất hiện hệ điều hành đa chương, đa nhiệm và chia sẻ thời gian (Time-sharing), xuất hiện chế độ đặc quyền, tăng bảo mật và tương tác.",
          "Thế hệ 4 (1980/1985 - nay): Công nghệ LSI và VLSI. Phát triển HĐH mạng, điện toán Client-Server, giao diện đồ họa (GUI), HĐH thời gian thực, HĐH cho máy tính cá nhân và thiết bị cầm tay / hệ thống nhúng (Embedded OS).",
          "Thế hệ 5 (tương lai): Giao diện đa phương tiện, hệ điều hành song song quy mô lớn và môi trường điện toán phân tán."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Phân loại Hệ điều hành theo hình thức xử lý (6 loại trọng tâm)",
        "summary": "Theo tài liệu bài giảng và ghi chép trọng tâm, hệ điều hành được chia thành 6 loại chính theo cơ chế xử lý công việc.",
        "bullets": [
          "1. HĐH xử lý theo lô (Batch System): Mỗi chương trình gồm 3 tác vụ (đọc đầu vào, xử lý, xuất kết quả). Cấp CPU cho từng chương trình chạy tuần tự hết lượt rồi mới chuyển sang chương trình khác. Có kỹ thuật Spooling (cuộn) để chồng lấn đọc, xử lý, xuất giữa các chương trình.",
          "2. HĐH đa chương (Multiprogramming System): Chương trình chuyển đổi giữa 2 trạng thái là chờ nhập liệu (I/O) và xử lý bởi CPU. Khi một chương trình chờ nhập liệu, HĐH lấy CPU cấp cho chương trình khác để tận dụng tối đa năng lực CPU. Nhược điểm (lỗi tiềm ẩn): Có thể gây chờ đợi vô hạn nếu một chương trình giữ CPU không nhả vì HĐH đa chương không ép buộc thu hồi CPU.",
          "3. HĐH chia sẻ thời gian (Time-sharing System): Chia thời gian CPU thành các khoảng bằng nhau (time slice). Hết khoảng thời gian, HĐH ép buộc chương trình tạm dừng để trả CPU cho chương trình khác, giúp giảm thiểu thời gian phản hồi cho người dùng. Lưu ý: Hệ đa chương tối ưu thông lượng (throughput) và tận dụng CPU, còn hệ chia sẻ thời gian tối ưu thời gian phản hồi (response time).",
          "4. HĐH song song (Parallel System): Chạy đồng thời các công việc trên máy có nhiều bộ xử lý (CPU) dùng chung bộ nhớ và đường truyền (ví dụ dự báo thời tiết, mô phỏng). Hỗ trợ cân bằng tải (load balancing), chia tỷ lệ (scaling), chia thành đa xử lý đối xứng (SMP) và bất đối xứng (AMP).",
          "5. HĐH thời gian thực (Real-time System): Thực thi tác vụ theo thời hạn (deadline) định trước. Gồm Hard real-time (điều khiển bay, công nghiệp: trễ hạn gây thảm họa) và Soft real-time (ứng dụng đa phương tiện: trễ hạn gây khó chịu nhưng không gây thảm họa).",
          "6. HĐH phân tán (Distributed System): Sử dụng tài nguyên vật lý ở nhiều máy tính khác nhau kết nối qua mạng (mỗi máy có bộ nhớ riêng), giúp người dùng nhìn thấy hệ thống như một máy tính duy nhất có năng lực lớn hơn. Tương thích với mô hình Peer-to-Peer và Client-Server."
        ],
        "tables": [],
        "formulas": [],
        "notes": [
          "Trọng tâm bản viết tay (Trang 25 - 26): 6 loại HĐH theo hình thức xử lý gồm Xử lý theo lô, Đa chương, Chia sẻ thời gian, Song song, Thời gian thực và Phân tán.",
          "Ngoài 6 loại trên, slide còn đề cập Hệ điều hành nhúng (Embedded OS) dùng cho điện thoại, thiết bị cầm tay và IoT với tài nguyên hạn hẹp (CPU chậm, bộ nhớ nhỏ, pin giới hạn)."
        ]
      },
      {
        "heading": "Kiến trúc và các thành phần của Hệ điều hành",
        "summary": "Kiến trúc hệ điều hành gồm hai lớp chính là Giao diện người dùng (Shell) để giao tiếp và Nhân (Kernel) để thực hiện các chức năng cốt lõi.",
        "bullets": [
          "Giao diện người dùng (User Interface / Shell): Thành phần giao tiếp giữa người dùng và Kernel. Gồm Giao diện đồ họa (GUI), Giao diện dòng lệnh (CLI / Text-based shell như Command Prompt, Terminal) và Giao diện trình đơn (Menu-driven).",
          "Nhân hệ điều hành (Kernel): Thành phần cốt lõi thường trú trong RAM, gồm 4 bộ phận chính: Bộ quản lý tập tin (File Manager), Trình điều khiển thiết bị (Device Drivers), Bộ quản lý bộ nhớ (Memory Manager), Bộ lập lịch và điều phối (Scheduler & Dispatcher).",
          "File Manager và Hệ thống tập tin: Quản lý thư mục (Directory/Folder), đường dẫn (Directory Path), tìm kiếm, sao chép, xóa tập tin. Tập tin chia làm 2 loại: Tập tin văn bản thô (Plain text như .txt, .cpp, .html, không có header, dùng mã ASCII, UTF-8, UTF-16) và Tập tin nhị phân (Binary như .exe, .doc, .jpg, .mp3, thường có phần header mô tả cấu trúc byte).",
          "Device Drivers và cơ chế Ngắt (Interrupt): Cho phép máy tính giao tiếp với thiết bị ngoại vi. Tín hiệu ngắt (IRQ) kích hoạt trình xử lý ngắt (Interrupt Handler / ISR) thông qua Bảng vectơ ngắt (Interrupt Vector Table) trong RAM theo thứ tự ưu tiên.",
          "Lời gọi hệ thống (System Calls) và các mô hình kiến trúc Kernel: Chương trình gọi dịch vụ của Kernel thông qua System Call (gồm 4 nhóm: Process control, Device management, File management, Communication). Kiến trúc Kernel gồm Monolithic (gom hết vào nhân), Layered (phân lớp), Microkernel (nhân chỉ giữ quản lý bộ nhớ và liên lạc tiến trình)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Quá trình khởi động máy tính (Booting Process)",
        "summary": "Bootstrapping là quá trình nạp hệ điều hành từ bộ nhớ ngoài vào bộ nhớ chính khi bật máy, gồm 6 bước chuẩn.",
        "bullets": [
          "Boot loader: Chương trình nạp khởi động lưu sẵn trong ROM (bộ nhớ bất biến chỉ đọc). Khi nhấn nút nguồn, CPU chạy Boot loader để chuyển (transfer) hệ điều hành từ bộ nhớ ngoài vào bộ nhớ chính (RAM) và nhảy tới vùng nhớ hệ điều hành để trao quyền điều khiển.",
          "Phân biệt chế độ khởi động: Khởi động lạnh (Cold boot, bản viết tay ghi 'Cool boot') là bật máy từ trạng thái tắt nguồn hoàn toàn. Khởi động nóng (Warm boot) là khởi động lại máy khi máy đang bật nguồn.",
          "Bước 1 (Trọng tâm): Kích hoạt BIOS và chương trình Setup. BIOS (Basic Input Output System) là chương trình mã hóa trong ROM, cung cấp mô tả thiết bị nội bộ và cho phép cấu hình phần cứng (thứ tự khởi động, mật khẩu BIOS, ngày giờ, bật/tắt Quick POST). Lưu ý thay đổi sai thiết lập BIOS có thể khiến máy không khởi động được.",
          "Bước 2: Chạy chương trình tự kiểm tra khi bật nguồn POST (Power-On Self-Test) để kiểm tra phần cứng và thiết bị ngoại vi. Nếu lỗi: phát tiếng bíp, hiện thông báo lỗi và dừng máy.",
          "Bước 3: Nạp hệ điều hành. BIOS tìm kiếm HĐH trên ổ đĩa và nạp nhân (Kernel) vào bộ nhớ chính (RAM) để chạy.",
          "Bước 4: Cấu hình hệ thống. HĐH kiểm tra Registry (cơ sở dữ liệu cấu hình phần mềm/ngoại vi), kiểm tra driver, tự động nhận diện thiết bị Plug-and-Play (PnP), kiểm tra xung đột và nạp driver cần thiết.",
          "Bước 5: Nạp các chương trình tiện ích hệ thống cơ bản (phần mềm diệt virus, điều khiển âm lượng loa, tùy chọn quản lý nguồn).",
          "Bước 6: Chứng thực người dùng (Authenticate a User). Kiểm tra tên đăng nhập và mật khẩu để nạp hồ sơ cá nhân (Profile) và tài khoản (Account)."
        ],
        "tables": [],
        "formulas": [],
        "notes": [
          "Trọng tâm bản viết tay (Trang 26): Nắm rõ vai trò Boot loader trong ROM, phân biệt Cold boot vs Warm boot và thuộc quy trình 6 bước (đặc biệt Bước 1: BIOS)."
        ]
      },
      {
        "heading": "Quản lý tiến trình (Process Management)",
        "summary": "Hệ điều hành phân biệt chương trình tĩnh và tiến trình động, đồng thời điều phối thời gian CPU cho các tiến trình thông qua Scheduler và Dispatcher.",
        "bullets": [
          "Chương trình (Program) vs Tiến trình (Process): Program là thực thể tĩnh chứa tập lệnh lưu trên ổ đĩa; Process là hoạt động thực thi một chương trình trong bộ nhớ chính (thực thể động).",
          "Trạng thái tiến trình (Process State): Tình trạng hiện hành của tiến trình gồm Bộ đếm chương trình (Program Counter), các thanh ghi mục đích chung (General Purpose Registers) và vùng bộ nhớ chính liên quan.",
          "Bộ lập lịch (Scheduler): Duy trì Bảng tiến trình (Process Table). Tạo dòng mới khi chương trình chạy, chuyển vào vùng chờ nếu tiến trình bị chặn, xóa dòng khi tiến trình hoàn tất.",
          "Bộ điều phối (Dispatcher): Thành phần hạt nhân giao CPU cho tiến trình đã sẵn sàng và phân bổ khoảng thời gian (time slice). Kết thúc time slice được báo hiệu bằng ngắt (Interrupt).",
          "Chuyển ngữ cảnh (Context Switch) và đa nhiệm: Khi chuyển từ tiến trình A sang B, HĐH lưu trạng thái A và nạp trạng thái B. Đa nhiệm có hai cơ chế: Preemptive (thu hồi cưỡng bức bằng ngắt như trong Time-sharing) và Cooperative (tiến trình tự nguyện nhường CPU)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Xử lý tranh chấp tài nguyên và Tắc nghẽn (Deadlock)",
        "summary": "Khi nhiều tiến trình cùng truy cập tài nguyên dùng chung, hệ điều hành cần cơ chế đồng bộ để tránh xung đột dữ liệu và ngăn ngừa tắc nghẽn.",
        "bullets": [
          "Miền găng (Critical Region): Một nhóm các câu lệnh chỉ được phép thực thi bởi duy nhất một tiến trình tại một thời điểm.",
          "Loại trừ lẫn nhau (Mutual Exclusion): Yêu cầu đảm bảo không có hai tiến trình nào cùng lúc đi vào miền găng.",
          "Semaphore (Cờ hiệu / Cờ điều khiển): Biến cờ báo hiệu một tài nguyên đang bận (bật, có tranh chấp) hay rảnh (tắt, hết tranh chấp) để điều phối quyền truy cập tài nguyên chia sẻ.",
          "Tắc nghẽn (Deadlock): Tình trạng hai hay nhiều tiến trình chặn lẫn nhau, chờ đợi vô hạn định vì không tiến trình nào giải phóng tài nguyên (ví dụ kẹt xe ở giao lộ không chia sẻ).",
          "3 điều kiện cần để xảy ra Deadlock (theo giáo trình): (1) Cạnh tranh nguồn tài nguyên không thể chia sẻ; (2) Tài nguyên được yêu cầu từng phần (giữ tài nguyên này và xin thêm tài nguyên khác); (3) Tài nguyên đã được cấp phát không thể bị thu hồi cưỡng bức."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Quản lý bộ nhớ, Phân trang (Paging) và Bộ nhớ ảo (Virtual Memory)",
        "summary": "Bộ nhớ ảo cho phép chạy chương trình lớn hơn dung lượng RAM vật lý bằng cách hoán đổi các trang dữ liệu giữa RAM và đĩa cứng.",
        "bullets": [
          "Bộ nhớ ảo (Virtual Memory): Dùng một phần dung lượng ổ đĩa cứng (tệp hoán đổi Swap file) để mở rộng RAM, tạo ảo giác máy tính có nhiều bộ nhớ chính hơn thực tế.",
          "Trang (Page) và Phân trang (Paging): Bộ nhớ được chia thành các đơn vị kích thước cố định gọi là Page. Quá trình chuyển đổi qua lại các trang giữa RAM và đĩa cứng gọi là Paging.",
          "Hiện tượng Thrashing: Xảy ra khi RAM quá thiếu khiến máy tính phải phân trang (hoán đổi qua lại với đĩa cứng) liên tục quá mức, làm hiệu suất hệ thống sụt giảm nghiêm trọng.",
          "Giải pháp cải thiện hiệu năng: Bổ sung thêm RAM vật lý là cách hiệu quả nhất vì tốc độ truy xuất từ đĩa cứng chậm hơn rất nhiều so với truy xuất từ RAM."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Hệ điều hành phổ biến và Bảo mật hệ thống",
        "summary": "Các hệ điều hành thông dụng và cơ chế bảo vệ chống tấn công từ bên ngoài lẫn bên trong hệ thống.",
        "bullets": [
          "Các hệ điều hành phổ biến: Windows (giao diện GUI và CLI), macOS, Linux (hệ điều hành mã nguồn mở thông dụng nhất), UNIX (đa nhiệm nhiều người dùng), MS-DOS (đơn nhiệm một người dùng), Android và iOS (cho thiết bị di động).",
          "Quy tắc đặt tên thư mục/tập tin trên Windows: Tối đa 255 ký tự, không trùng tên trong cùng một cấp thư mục, không chứa các ký tự đặc biệt như / \\ : * ? \" < > |.",
          "Tấn công bên ngoài: Thông qua mật khẩu không an toàn (password cracker, network sniffer, Trojan Horse login) và phần mềm nghe lén (spyware, sniffing). Biện pháp: dùng hệ thống đăng nhập và phần mềm kiểm tra giám sát (auditing software) để phát hiện bất thường.",
          "Tấn công bên trong: Tiến trình thực thi hoặc thay đổi dữ liệu vượt quá quyền hạn. Biện pháp: Phần cứng và HĐH hỗ trợ ít nhất 2 mức đặc quyền (User mode cho chương trình bình thường và Kernel mode cho nhân HĐH)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Thuật ngữ cần nhớ nhanh",
        "summary": "Bảng thuật ngữ trọng tâm xuất hiện trong bài giảng và câu hỏi trắc nghiệm.",
        "bullets": [],
        "tables": [
          {
            "title": "Từ điển nhanh của chương",
            "headers": [
              "Thuật ngữ",
              "Giải thích"
            ],
            "rows": [
              [
                "Kernel",
                "Nhân hệ điều hành, thường trú trong RAM, quản lý tập tin, bộ nhớ, thiết bị và tiến trình."
              ],
              [
                "Shell",
                "Lớp vỏ giao diện người dùng (CLI hoặc GUI) giúp người dùng giao tiếp với Kernel."
              ],
              [
                "Boot loader",
                "Chương trình nằm trong ROM chạy khi bật nguồn để nạp hệ điều hành từ ổ đĩa vào RAM."
              ],
              [
                "BIOS & POST",
                "BIOS mô tả và cấu hình phần cứng nội bộ; POST tự kiểm tra phần cứng khi bật nguồn."
              ],
              [
                "Process",
                "Tiến trình, là thực thể động của một chương trình đang thực thi trong RAM."
              ],
              [
                "Scheduler & Dispatcher",
                "Scheduler lập lịch bảng tiến trình; Dispatcher cấp CPU và time slice cho tiến trình."
              ],
              [
                "Semaphore & Critical Region",
                "Semaphore là cờ điều khiển truy cập; Critical Region là vùng lệnh chỉ cho 1 tiến trình chạy tại một thời điểm."
              ],
              [
                "Deadlock",
                "Tắc nghẽn do các tiến trình giữ tài nguyên và chờ đợi lẫn nhau vô hạn định."
              ],
              [
                "Virtual Memory & Paging",
                "Dùng ổ đĩa mở rộng RAM thông qua hoán đổi các khối dữ liệu kích thước cố định (Pages)."
              ],
              [
                "Thrashing",
                "Phân trang quá mức khiến hệ thống dành phần lớn thời gian tráo đổi giữa RAM và đĩa cứng, làm chậm máy nghiêm trọng."
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch6",
    "order": 6,
    "title": "Chương 6: Mạng máy tính và Internet",
    "shortTitle": "Mạng & Internet",
    "badge": "Chương 6",
    "overview": "Mạng máy tính là tập hợp nhiều máy tính và thiết bị xử lý thông tin được kết nối qua các phương tiện truyền dẫn nhằm trao đổi thông tin và chia sẻ tài nguyên.",
    "handwrittenHighlights": [
      "Trọng tâm bản viết tay (Trang 27): Phân biệt rõ chức năng kiểm soát lưu lượng của Router, Switch so với cơ chế phát tán tín hiệu của Hub.",
      "Trọng tâm bản viết tay (Trang 27): Nắm rõ LAN/MAN/WAN, Peer-to-Peer vs Client-Server và 3 hình thái nối mạng Bus, Star, Ring.",
      "Trọng tâm bản viết tay (Trang 28): DNS giúp phân giải tên miền thành địa chỉ IP; VPN giúp chạy mạng nội bộ của một nơi thông qua Internet."
    ],
    "sections": [
      {
        "heading": "Định nghĩa, mục đích và các thành phần của mạng máy tính",
        "summary": "Cấu trúc cơ bản của một mạng máy tính bao gồm thiết bị đầu cuối, phương tiện truyền dẫn và thiết bị liên mạng.",
        "bullets": [
          "Định nghĩa: Tập hợp nhiều máy tính hoặc thiết bị xử lý thông tin được kết nối với nhau qua các phương tiện truyền dẫn.",
          "Lợi ích (Ưu điểm): Trao đổi thông tin, chia sẻ dữ liệu và tài nguyên phần cứng (máy in, ổ đĩa), chia sẻ ứng dụng, giảm chi phí, quản lý dữ liệu tập trung. Nhược điểm: Nguy cơ bảo mật, thiếu riêng tư, giảm quyền tự chủ.",
          "Thành phần cấu tạo (3 nhóm): (1) Thiết bị đầu cuối (PC, laptop, server, thiết bị di động chạy ứng dụng mạng); (2) Phương tiện kết nối/truyền dẫn (có dây như cáp xoắn đôi, cáp quang; không dây như sóng vô tuyến, hồng ngoại); (3) Thiết bị liên mạng (Hub, Switch, Router, Repeater, Bridge, Modem).",
          "Các thiết bị liên mạng trọng tâm: Repeater (khuếch đại/truyền tín hiệu giữa 2 mạng); Bridge (chuyển tiếp thông điệp có nghĩa giữa 2 mạng tương thích); Hub (chỉ nhận tín hiệu vào và phát tán ra mọi cổng, không kiểm soát lưu lượng, kém bảo mật nhưng dễ giám sát sự cố); Switch (đọc địa chỉ MAC, lọc và chuyển tiếp dữ liệu, tạo mạch ảo giữa 2 máy trong cùng mạng LAN giúp giảm va chạm); Router (đọc địa chỉ IP, dùng bảng định tuyến để kết nối nhiều mạng khác nhau và chọn đường đi tối ưu); Modem (điều chế và giải điều chế tín hiệu số với tín hiệu tương tự).",
          "Các khái niệm thiết bị và địa chỉ: Node (nút mạng), NIC (card mạng có dây/không dây), Địa chỉ vật lý MAC (gắn cố định trên phần cứng NIC, không thay đổi được), Địa chỉ logic IP (định danh nút mạng trên mạng, có thể thay đổi được; xem bằng lệnh ipconfig trong cmd trên Windows)."
        ],
        "tables": [],
        "formulas": [],
        "notes": [
          "Trọng tâm bản viết tay (Trang 27): Phân biệt rõ chức năng kiểm soát lưu lượng của Router, Switch so với cơ chế phát tán tín hiệu của Hub."
        ]
      },
      {
        "heading": "Phân loại mạng theo phạm vi, chức năng và hình thái (Topology)",
        "summary": "Mạng máy tính được phân loại theo quy mô địa lý, vai trò của các máy tính và cách bố trí kết nối vật lý.",
        "bullets": [
          "Phân loại theo phạm vi (thứ tự tăng dần PAN << LAN << CAN << MAN << WAN): PAN (mạng cá nhân < 10m, thường dùng Bluetooth/không dây); LAN (mạng cục bộ trong nhà, trường học, văn phòng, phạm vi nhỏ, tốc độ cao > 100 Mbps); CAN (mạng khuôn viên nối các LAN trong trường đại học hoặc doanh nghiệp); MAN (mạng đô thị trong một thành phố, tốc độ 1 đến 10 Mbps); WAN (mạng diện rộng nối các quốc gia hoặc giữa các quốc gia, Internet là mạng WAN lớn nhất).",
          "Phân loại theo chức năng: Mạng ngang hàng (Peer-to-Peer - P2P: các máy vai trò ngang nhau, dễ thiết lập, phù hợp dưới 10 máy, không cần NOS, chậm và bảo mật yếu khi đông người dùng); Mạng khách - chủ (Client-Server: Server cung cấp dịch vụ/tài nguyên, Client gửi yêu cầu, ổn định khi nhiều người dùng, phổ biến nhất hiện nay).",
          "Phân loại theo hình thái (Topology): Bus (trục tuyến: tất cả máy nối chung vào một đường trục chính); Star (hình sao: tất cả máy nối về thiết bị trung tâm là Switch hoặc Hub, phổ biến nhất hiện nay); Ring (hình vòng: các nút nối thành vòng tròn khép kín).",
          "Giao thức truy cập đường truyền LAN: Mạng Ethernet có dây dùng CSMA/CD (Carrier-Sense Multiple Access with Collision Detection: phát hiện va chạm, khi xung đột thì dừng và đợi gửi lại). Mạng không dây Wi-Fi dùng CSMA/CA (Collision Avoidance: tránh va chạm và xử lý vấn đề đầu cuối ẩn Hidden Terminal Problem thông qua Access Point).",
          "Mạng nội bộ và Mạng riêng ảo: Intranet là mạng nội bộ có mật khẩu của tổ chức chỉ dành cho nhân viên. VPN (Virtual Private Network) cho phép người dùng được ủy quyền kết nối và sử dụng mạng nội bộ của một tổ chức từ xa thông qua Internet nhờ đường truyền mã hóa an toàn."
        ],
        "tables": [],
        "formulas": [],
        "notes": [
          "Trọng tâm bản viết tay (Trang 27): Nắm rõ LAN/MAN/WAN, Peer-to-Peer vs Client-Server và 3 hình thái nối mạng Bus, Star, Ring."
        ]
      },
      {
        "heading": "Mô hình phân tầng OSI (7 tầng), Bộ giao thức TCP/IP (4 tầng) và Chuyển mạch gói",
        "summary": "Truyền thông trên Internet hoạt động theo nguyên lý chuyển mạch gói và kiến trúc phân tầng giúp chuẩn hóa quá trình gửi nhận dữ liệu.",
        "bullets": [
          "Chuyển mạch gói (Packet Switching - 4 bước): (1) Chia dữ liệu thành các gói tin nhỏ và mã hóa; (2) Đánh số thứ tự, gắn địa chỉ gửi và nhận cho từng gói; (3) Router dựa vào bảng định tuyến chọn đường đi tốt nhất chuyển gói tin; (4) Tại nơi nhận, các gói tin được sắp xếp lại đúng thứ tự và khôi phục nội dung ban đầu.",
          "Bộ giao thức TCP/IP (4 tầng): Application (tạo thông điệp và địa chỉ) -> Transport (cắt thông điệp thành gói tin) -> Network (định địa chỉ IP và định tuyến) -> Link (truyền tải gói tin vật lý). Phía gửi đi từ Application xuống Link; phía nhận đi ngược lại từ Link lên Application.",
          "So sánh TCP và UDP (tầng Transport): TCP (Transmission Control Protocol) hướng kết nối, chia nhỏ dữ liệu, kiểm tra lỗi và truyền lại nếu mất gói nên tin cậy và đúng thứ tự. UDP (User Datagram Protocol) không kiểm tra lỗi, truyền nhanh hơn nhưng có thể mất gói (dùng cho video call, streaming, game online).",
          "Mô hình OSI / ISO (7 tầng): (1) Physical (Vật lý), (2) Data Link (Liên kết dữ liệu), (3) Network (Mạng), (4) Transport (Vận chuyển), (5) Session (Phiên), (6) Presentation (Trình diễn), (7) Application (Ứng dụng). Ba tầng trên cùng của OSI tương ứng với tầng Application của TCP/IP; hai tầng dưới cùng tương ứng với tầng Link."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Địa chỉ IP (IPv4 vs IPv6), Tên miền và DNS",
        "summary": "Mỗi thiết bị trên Internet cần một địa chỉ IP duy nhất và được ánh xạ với tên miền dễ nhớ thông qua hệ thống DNS.",
        "bullets": [
          "Địa chỉ IPv4 vs IPv6: IPv4 dùng định danh 32-bit (thường viết dạng thập phân có dấu chấm). IPv6 dùng định danh 128-bit nhằm khắc phục tình trạng cạn kiệt địa chỉ IPv4.",
          "Tên miền (Domain Name): Địa chỉ gợi nhớ thay cho dãy số IP (ví dụ hcmus.edu.vn), trong đó phần đuôi (.com, .vn) là tên miền cấp cao nhất (Top-Level Domain - TLD). Tên miền được quản lý và đăng ký qua tổ chức ICANN.",
          "DNS (Domain Name System): Hệ thống phân giải tên miền, đóng vai trò như danh bạ của Internet giúp chuyển đổi tên miền trên URL sang địa chỉ IP nhị phân và ngược lại."
        ],
        "tables": [],
        "formulas": [],
        "notes": [
          "Trọng tâm bản viết tay (Trang 28): DNS giúp phân giải tên miền thành địa chỉ IP; VPN giúp chạy mạng nội bộ của một nơi thông qua Internet."
        ]
      },
      {
        "heading": "Internet, World Wide Web (WWW) và các dịch vụ mạng",
        "summary": "Lịch sử hình thành Internet, cơ chế kết nối qua ISP và sự khác biệt giữa hạ tầng Internet với dịch vụ World Wide Web.",
        "bullets": [
          "Các mốc lịch sử Internet: 1969 (ARPANET do Bộ Quốc phòng Mỹ phát triển, tiền thân của Internet); 1971 (Email ra đời bởi Ray Tomlinson, dùng ký tự @ ngăn cách username và tên máy); 1974 (ra đời TCP/IP và thuật ngữ Internet); 1984 (hệ thống DNS); 1986 (mạng NSFNET); 1990 (Tim Berners-Lee hiện thực World Wide Web với HTML, HTTP, URL); 1997 (dịch vụ Internet chính thức cung cấp tại Việt Nam).",
          "Kết nối Internet: Tổ chức lớn thuê đường truyền riêng (Lease line). Người dùng và tổ chức nhỏ kết nối qua nhà cung cấp dịch vụ Internet (ISP) gồm 3 cấp: Tier-1, Tier-2 và Access ISP (Tier-3) qua DSL, cáp quang (fiber optics), cáp truyền hình, vệ tinh, điểm phát Wi-Fi.",
          "Internet vs World Wide Web (WWW): Internet là hạ tầng mạng vật lý toàn cầu, còn WWW là một dịch vụ chạy trên nền Internet cho phép trao đổi tài liệu siêu văn bản (hypertext/hypermedia) chứa các liên kết (hyperlink).",
          "Thành phần của WWW: Web server (lưu trữ và cung cấp trang web), Web browser (trình duyệt hiển thị web như Chrome, Firefox), HTTP/HTTPS (giao thức trao đổi giữa browser và server), URL (địa chỉ duy nhất của tài liệu trên web gồm giao thức và authority/đường dẫn), HTML (ngôn ngữ đánh dấu siêu văn bản dùng các thẻ như <html>, <head>, <p>, <h1>, <a href=...>, <img src=...>), XML (ngôn ngữ đánh dấu mở rộng để mô tả dữ liệu).",
          "Trang web động: Client-side (chạy phía máy khách như JavaScript) và Server-side (chạy phía máy chủ như PHP, JSP, ASP, CGI, Servlets).",
          "Các dịch vụ Internet khác: Email (giao thức SMTP để gửi thư; POP3 hoặc IMAP để nhận thư), FTP (truyền tải tập tin), Telnet & SSH (điều khiển từ xa, SSH có mã hóa an toàn), VoIP (truyền thoại qua IP), NNTP, CDN và Streaming."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "An ninh mạng, Phần mềm độc hại (Malware) và Biện pháp phòng chống",
        "summary": "Nhận diện các loại phần mềm độc hại, hình thức tấn công mạng phổ biến và các công cụ bảo vệ hệ thống.",
        "bullets": [
          "Virus máy tính: Chương trình có khả năng tự nhân bản/sao chép từ đối tượng này sang đối tượng khác để phá hoại (lây qua USB, thẻ nhớ, email, Internet; không thể lây ghi thêm lên đĩa CD-ROM chỉ đọc). Phân loại: Virus khởi động (Boot virus), Virus tập tin (.exe, .com, .bat), Virus macro (lây vào file Word, Excel, PowerPoint).",
          "Worm (Sâu máy tính): Loại mã độc độc lập có khả năng tự sao chép và lây lan rất nhanh qua mạng mà không cần vật chủ hay thao tác mở file của người dùng.",
          "Trojan Horse & Backdoor: Trojan ngụy trang thành phần mềm hợp pháp (không tự lây lan) để đánh cắp mật khẩu, thẻ tín dụng hoặc xóa dữ liệu. Backdoor là loại Trojan mở sẵn một cổng dịch vụ trên máy nạn nhân (Trojan Server) để kẻ tấn công điều khiển từ xa qua Trojan Client.",
          "Spyware, Adware và Rootkit: Spyware (phần mềm gián điệp theo dõi thu thập thông tin người dùng); Adware (phần mềm quảng cáo bất hợp pháp tự mở popup, đổi trang chủ trình duyệt); Rootkit (bộ công cụ ẩn giấu sự tồn tại của tiến trình, tập tin, registry khỏi Task Manager hay Registry Editor).",
          "Các hình thức tấn công mạng: DoS / DDoS (tấn công từ chối dịch vụ bằng cách làm quá tải máy chủ khiến người dùng hợp lệ không truy cập được); Phishing (giả mạo email/website ngân hàng, tổ chức uy tín để lừa đảo đánh cắp thông tin nhạy cảm).",
          "Biện pháp phòng chống: Phần mềm diệt virus (Antivirus như BKAV, Kaspersky giúp phát hiện, loại bỏ và học mẫu mới; lưu ý thuật ngữ False Positive là cảnh báo nhầm file sạch thành virus); Tường lửa Firewall (lọc gói tin ra vào mạng theo quy tắc bảo mật); Mã hóa khóa công khai (Public-key Encryption: người gửi A dùng khóa công khai của người nhận B để mã hóa, chỉ B có khóa bí mật tương ứng mới giải mã được)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Thuật ngữ cần nhớ nhanh",
        "summary": "Bảng thuật ngữ trọng tâm xuất hiện trong bài giảng và câu hỏi trắc nghiệm.",
        "bullets": [],
        "tables": [
          {
            "title": "Từ điển nhanh của chương",
            "headers": [
              "Thuật ngữ",
              "Giải thích"
            ],
            "rows": [
              [
                "Hub vs Switch vs Router",
                "Hub phát tán ra mọi cổng; Switch chuyển tiếp theo địa chỉ MAC trong LAN; Router định tuyến theo IP giữa các mạng khác nhau."
              ],
              [
                "PAN / LAN / MAN / WAN",
                "Phân loại mạng theo phạm vi từ cá nhân (<10m), cục bộ, đô thị đến diện rộng (quốc gia/toàn cầu)."
              ],
              [
                "Topology (Bus, Star, Ring)",
                "Cấu trúc liên kết vật lý của mạng LAN: trục tuyến, hình sao (tâm là Switch/Hub) và hình vòng."
              ],
              [
                "CSMA/CD vs CSMA/CA",
                "Ethernet dùng CSMA/CD phát hiện va chạm; Wi-Fi dùng CSMA/CA tránh va chạm và xử lý đầu cuối ẩn."
              ],
              [
                "TCP vs UDP",
                "TCP tin cậy, kiểm tra lỗi và sắp xếp đúng thứ tự; UDP nhanh, không kiểm tra lỗi."
              ],
              [
                "IPv4 vs IPv6",
                "IPv4 dài 32-bit; IPv6 dài 128-bit."
              ],
              [
                "DNS",
                "Hệ thống phân giải tên miền dễ nhớ thành địa chỉ IP số học."
              ],
              [
                "VPN",
                "Mạng riêng ảo cho phép kết nối an toàn, mã hóa vào mạng nội bộ của tổ chức qua Internet."
              ],
              [
                "Virus vs Worm vs Trojan",
                "Virus cần vật chủ để lây; Worm tự lây lan độc lập qua mạng; Trojan ngụy trang đánh cắp dữ liệu/mở backdoor."
              ],
              [
                "Firewall & Public-key Encryption",
                "Firewall kiểm soát truy cập mạng; Mã hóa khóa công khai dùng public key người nhận để mã hóa."
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch7",
    "order": 7,
    "title": "Chương 7: Công nghệ phần mềm (Software Engineering)",
    "shortTitle": "Công nghệ phần mềm",
    "badge": "Chương 7",
    "overview": "Công nghệ phần mềm (Software Engineering) là ngành nghiên cứu toàn bộ các khía cạnh liên quan đến việc phát triển phần mềm chuyên nghiệp nhằm tạo ra hệ thống phần mềm chất lượng cao, chi phí thấp, đúng thời hạn, đáp ứng nhu cầu khách hàng và dễ bảo trì.",
    "handwrittenHighlights": [
      "Chu trình sống phần mềm (Trang 22): Phát triển -> Dùng -> Lỗi -> Nâng cấp -> Dùng.",
      "4 giai đoạn phát triển phần mềm (Trang 22-23): Analysis (lấy yêu cầu, đề xuất giải pháp kỹ thuật) -> Design (hệ thống, công cụ, giao diện khó) -> Implementation (viết chương trình & database) -> Test (Validation vs Defect; Unit -> Integration -> System).",
      "Waterfall Model (Thác nước, Trang 24): đi từng bước xuống, không được quay lại, dễ triển khai nhưng không hợp dự án lớn. Incremental Model: chia nhiều story độc lập, mỗi story chạy Waterfall rồi gom lại, khách thấy sớm nhưng rất khó triển khai.",
      "Thiết kế mô-đun & Mẫu thiết kế (Trang 24): Tính phụ thuộc (Coupling) càng thấp càng tốt; Tính gắn kết logic bên trong module (Cohesion) càng cao càng tốt. Mực đỏ: Design Patterns (các mẫu thiết kế sẵn có, bắt nguồn từ ngành kiến trúc)."
    ],
    "sections": [
      {
        "heading": "Khái niệm, Thách thức và Công cụ CASE",
        "summary": "Phần mềm khác phần cứng ở tính vô hình, linh hoạt dễ chỉnh sửa, phụ thuộc lớn vào con người và đa dạng về môi trường vận hành. Theo báo cáo Standish Group Chaos (2003), tỷ lệ dự án phần mềm thành công đúng hạn và chi phí chỉ đạt 34%, có tới 51% bị kéo dài thời gian hoặc đội chi phí và 15% thất bại.",
        "bullets": [
          "Mục tiêu của Software Engineering: tạo ra phần mềm chất lượng cao (High quality), chi phí thấp (Low cost), đúng giờ (On time), làm hài lòng khách hàng (Customer satisfaction) và dễ bảo trì.",
          "CASE tools (Computer-Aided Software Engineering): các công cụ hỗ trợ tự động hóa quá trình phát triển phần mềm, bao gồm lập kế hoạch dự án (Project planning), quản lý dự án (Project management), làm tài liệu (Documentation), giả lập phần mềm và tạo bản mẫu (Prototyping and simulation), thiết kế giao diện (Interface design), lập trình (Programming), quản lý cấu hình như Git (Configuration management) và cộng tác nhóm như Slack, Trello (Collaboration)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Vòng đời phần mềm (Software Life Cycle)",
        "summary": "Theo ghi chép viết tay Trang 22, vòng đời phần mềm vận hành theo chu trình: Phát triển -> Dùng -> Lỗi -> Nâng cấp -> Dùng. Giai đoạn bảo trì và nâng cấp (Maintenance/Enhancement) thường chiếm 60-80% tổng chi phí vòng đời.",
        "bullets": [
          "Chu trình sống của phần mềm: Phát triển -> Dùng -> Lỗi -> Nâng cấp -> Dùng.",
          "Nếu ở giai đoạn phát triển kỹ sư làm cẩu thả hoặc gấp gáp không tuân thủ quy trình và chuẩn mực, phần mềm về sau sẽ rất khó hoặc không thể nâng cấp, cải tiến chức năng (Enhancement).",
          "Giai đoạn bảo trì (Maintenance) tốn kém nhất (chiếm khoảng 60-80% chi phí) vì kéo dài nhiều năm sau khi phát hành để sửa lỗi phát sinh, cập nhật tính năng mới và thích nghi với môi trường mới."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "4 giai đoạn phát triển phần mềm (Development Phases)",
        "summary": "Riêng pha phát triển trong vòng đời phần mềm được chia làm 4 giai đoạn tuần tự: Phân tích yêu cầu (Analysis), Thiết kế (Design), Cài đặt (Implementation) và Kiểm thử (Testing).",
        "bullets": [
          "Giai đoạn 1 - Phân tích yêu cầu (Analysis Stage): Trả lời câu hỏi WHAT (phần mềm cần làm gì). Vị trí phụ trách chính là Business Analyst (nhà phân tích nghiệp vụ). Hoạt động gồm tìm hiểu yêu cầu khách hàng (Requirements, hướng ứng dụng), đề xuất giải pháp kỹ thuật và chuyển thành đặc tả kỹ thuật (Specifications), xuất ra tài liệu đặc tả yêu cầu phần mềm (SRS - Software Requirements Specification).",
          "Giai đoạn 2 - Thiết kế (Design Stage): Trả lời câu hỏi HOW (hệ thống được xây dựng như thế nào). Vị trí phù hợp là Kiến trúc sư phần mềm. Thiết kế cấu trúc hệ thống, công cụ, dữ liệu và giao diện người dùng (Human interface, gắn với tâm lý học và công thái học; lưu ý viết tay: thiết kế giao diện phần mềm là phần khó).",
          "Giai đoạn 3 - Cài đặt / Thực hiện (Implementation Stage): Dùng ngôn ngữ lập trình để hiện thực hóa thiết kế thành hệ thống thực tế, rẽ thành 2 mảng chính là viết chương trình (Coding, Debugging) và xây dựng tệp dữ liệu cùng cơ sở dữ liệu (Database). Phân biệt vai trò của Software Analyst (phân tích) và Programmer (lập trình viên).",
          "Giai đoạn 4 - Kiểm thử (Testing Stage): Gồm hai mục tiêu là Validation testing (kiểm tra hệ thống có đáp ứng đúng yêu cầu khách hàng hay không) và Defect testing (tìm kiếm lỗi, bugs).",
          "Unit test (Kiểm thử đơn vị): kiểm tra từng đơn vị nhỏ nhất trong chương trình như từng hàm (function).",
          "Integration test (Kiểm thử tích hợp): kiểm tra sự liên kết và tương tác giữa các hàm hoặc module.",
          "System test (Kiểm thử hệ thống): kiểm tra toàn bộ hệ thống hoàn chỉnh.",
          "Glass-box / White-box testing (Kiểm thử hộp trắng): người kiểm thử (thường là lập trình viên) biết cấu trúc mã nguồn bên trong, áp dụng cho Unit test và Integration test (gồm Nguyên lý Pareto 80/20, Basis path testing, Alpha testing).",
          "Black-box testing (Kiểm thử hộp đen): không cần biết mã nguồn bên trong, chỉ kiểm tra đầu vào và đầu ra theo đặc tả chức năng, áp dụng cho System test (gồm phân tích giá trị biên Boundary value analysis, Redundancy testing, Beta testing)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Các mô hình phát triển phần mềm (Methodologies)",
        "summary": "Lựa chọn mô hình phát triển phù hợp quyết định tốc độ, khả năng thích ứng thay đổi và tỷ lệ thành công của dự án.",
        "bullets": [
          "Waterfall Model (Mô hình Thác nước): Thực hiện theo bậc thang đi xuống tuần tự (Phân tích -> Thiết kế -> Cài đặt -> Kiểm thử) và KHÔNG được quay lại bước trước. Ưu điểm: dễ triển khai, quy trình rõ ràng. Nhược điểm: cứng nhắc, không phù hợp với các dự án lớn hoặc yêu cầu hay thay đổi.",
          "Incremental Model (Mô hình Tăng trưởng): Chia yêu cầu khách hàng thành nhiều story độc lập, mỗi story nhỏ chạy theo Waterfall để ra sản phẩm con rồi gom lại thành sản phẩm lớn. Ưu điểm: khách hàng sớm thấy kết quả và triển khai sớm. Nhược điểm: rất khó triển khai và quản lý tích hợp.",
          "Iterative Model (Mô hình Lặp): Phát triển sản phẩm qua nhiều chu kỳ lặp, hoàn thiện và mở rộng chức năng dần qua từng vòng.",
          "Prototyping (Làm bản mẫu): Xây dựng phiên bản nháp sơ khai để khách hàng xem và phản hồi sớm, giúp xác định chính xác yêu cầu ngay từ đầu.",
          "Extreme Programming (XP) và Pair Programming: Đề cao thực hành lập trình linh hoạt; Pair Programming là kỹ thuật 2 lập trình viên cùng làm việc trên một máy tính (một người viết code, một người rà soát logic và phát hiện lỗi tức thì).",
          "Agile và Scrum: Phương pháp hiện đại, phát triển lặp theo các chu kỳ ngắn (Sprints), đề cao sự linh hoạt, giao tiếp liên tục và sẵn sàng thích nghi với thay đổi yêu cầu của khách hàng."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Thiết kế mô-đun: Coupling, Cohesion và Design Patterns",
        "summary": "Một kiến trúc phần mềm tốt cần chia tách hệ thống thành các mô-đun độc lập hợp lý (Functions, Classes, Components, Services) để dễ bảo trì và tái sử dụng.",
        "bullets": [
          "Coupling (Tính phụ thuộc / liên kết giữa các module): Đo mức độ phụ thuộc lẫn nhau giữa các module hoặc class (gồm Control coupling và Data coupling). Nguyên tắc thiết kế: Low / Loose Coupling (các module càng ít phụ thuộc nhau càng tốt để khi sửa một module không làm hỏng module khác).",
          "Cohesion (Tính gắn kết bên trong một module): Đo mức độ liên quan chặt chẽ về mặt logic và chức năng giữa các thành phần bên trong cùng một module (gồm Logical cohesion và Functional cohesion). Nguyên tắc thiết kế: High Cohesion (các thành phần trong một module liên kết logic càng cao càng tốt, mỗi module tập trung làm tốt một nhiệm vụ).",
          "Design Patterns (Mực đỏ Trang 24): Các mẫu thiết kế chuẩn có sẵn, là giải pháp tối ưu cho những vấn đề lặp đi lặp lại trong quá trình thiết kế phần mềm, bắt nguồn từ ngành kiến trúc (Christopher Alexander). Ví dụ tiêu biểu: Adapter pattern (chuyển đổi giao diện của một module cho phù hợp nhu cầu hiện tại) và Decorator pattern (kiểm soát sự phức tạp khi cần nhiều tổ hợp khác nhau của các hành vi tương tự)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Tài liệu, Quản trị dự án và Bản quyền / License phần mềm",
        "summary": "Quản trị dự án, hệ thống tài liệu chuẩn mực và tuân thủ bản quyền là nền tảng đảm bảo dự án phần mềm đi đến đích an toàn và hợp pháp.",
        "bullets": [
          "4 loại tài liệu (Documentation): User Documentation (hướng dẫn người dùng cuối), System Documentation (mã nguồn và tài liệu phân tích, thiết kế, kiểm thử, bảo trì), Technical Documentation (hướng dẫn cài đặt, tùy chỉnh, nâng cấp), Support Documentation (tài liệu quản lý, họp nhóm, cộng tác).",
          "Quản trị dự án (Project Management): Gồm lập kế hoạch phát triển (Project Planning), giám sát tiến độ (Monitoring and Control) và quản lý phạm vi, thời gian, chi phí, rủi ro, chất lượng, nhân sự, truyền thông.",
          "Copyright (Bản quyền độc quyền, ký hiệu ©): Tác giả giữ quyền sở hữu trí tuệ trên mọi thành phần (đặc tả, mã nguồn, sản phẩm cuối), hạn chế sao chép và chỉnh sửa để bảo vệ lợi ích độc quyền của tác giả.",
          "Copyleft và Open-source (Mã nguồn mở): Cho phép người dùng tự do nghiên cứu, sửa đổi và chia sẻ lại mã nguồn (ví dụ giấy phép GPL), với điều kiện các bản phái sinh phải giữ nguyên quyền tự do đó cho cộng đồng.",
          "Software License (Giấy phép sử dụng): Thỏa thuận pháp lý cấp một số quyền sử dụng phần mềm cho người dùng mà KHÔNG chuyển giao quyền sở hữu. Mua phần mềm thương mại thực chất là mua License chứ không phải mua mã nguồn hay quyền sở hữu.",
          "Phân loại phân phối phần mềm: Commercial / Proprietary software (thương mại, mua bản quyền kèm hỗ trợ), Shareware (dùng thử miễn phí có giới hạn thời gian hoặc tính năng), Freeware (miễn phí sử dụng nhưng có thể giới hạn sao chép/phân phối), Open-source software (công bố mã nguồn theo giấy phép nguồn mở). Bằng sáng chế (Patents) bảo hộ giải pháp mới, hữu ích và không hiển nhiên nhưng quy trình đăng ký tốn kém và mất nhiều thời gian."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch8",
    "order": 8,
    "title": "Chương 8: Khoa học máy tính & Trí tuệ nhân tạo (CS & AI)",
    "shortTitle": "KHMT & Trí tuệ nhân tạo",
    "badge": "Chương 8",
    "overview": "Khoa học máy tính nghiên cứu về thuật toán và tính toán. Trí tuệ nhân tạo (AI) là một lĩnh vực đa ngành cốt lõi của Khoa học máy tính, hướng tới việc xây dựng các máy móc và tác nhân tự chủ có khả năng cảm nhận, suy luận và học hỏi như con người.",
    "handwrittenHighlights": [
      "AI là lĩnh vực của KHMT nghiên cứu xây dựng máy tự động thực hiện tác vụ phức tạp không cần con người can thiệp (Trang 19).",
      "Tác nhân thông minh (Intelligent Agent, Trang 19): dùng Cảm biến (Sensors: mic, cam) thu nhận thông tin và Bộ truyền động (Actuators: bánh xe, tay chân, bộ phát tiếng nói) để hành động.",
      "Cấp độ thông minh (Trang 19-20): Phản xạ dựa trên Rule định sẵn; Học dựa trên hàm `learn(dữ liệu quá khứ) -> tri thức`. Hai việc khó nhất của Perception là cảm nhận ảnh và ngôn ngữ.",
      "Mực đỏ Luật Heuristic (Trang 20): rule tính toán nhanh với độ chính xác chấp nhận được. Turing Test đo độ giống giữa AI và người.",
      "Mạng Neuron nhân tạo & Học máy (Trang 20-21): thiếu trọng số w và ngưỡng thì chưa thể hình thành hàm f(x)/tri thức. Huấn luyện (Supervised Learning) là tìm tham số sao cho `|A - 1| = Min`. Unsupervised học dữ liệu không nhãn bằng cách gom cụm."
    ],
    "sections": [
      {
        "heading": "Khái niệm AI và Tác nhân thông minh (Intelligent Agent)",
        "summary": "AI kết hợp CNTT (vai trò cốt lõi) với Tâm lý học, Thần kinh học, Toán học, Ngôn ngữ học, Kỹ thuật điện tử và Cơ khí. Phần lớn nghiên cứu AI tập trung vào xây dựng Intelligent Agents.",
        "bullets": [
          "Trí tuệ nhân tạo (AI): Lĩnh vực của Khoa học máy tính nhằm xây dựng máy tự động (autonomous machines) có thể thực hiện các tác vụ phức tạp mà không cần con người can thiệp, đồng thời có khả năng nhận thức (perceive) và suy luận (reason).",
          "Intelligent Agent (Tác nhân thông minh): Thực thể phản ứng trước các kích thích từ môi trường bên ngoài. Agent có thể là robot vật lý, máy bay tự hành (UAV), nhân vật trong trò chơi điện tử hoặc tiến trình phần mềm giao tiếp qua Internet (client, server, peer).",
          "Sensors (Cảm biến, ghi chú mực đỏ Trang 19): Thiết bị thu thập thông tin đầu vào từ môi trường như micro, camera, cảm biến khoảng cách (range sensors), thiết bị lấy mẫu không khí hoặc đất.",
          "Actuators (Bộ truyền động / Cơ cấu chấp hành, ghi chú mực đỏ Trang 19): Thiết bị thực hiện hành vi tác động ra môi trường theo quyết định như bánh xe, tay chân máy, cánh, kẹp gắp (grippers), bộ tổng hợp tiếng nói (speech synthesizers)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Cấp độ thông minh, Hướng nghiên cứu và Turing Test",
        "summary": "Hành vi thông minh chia làm cấp thấp (phản xạ theo luật định trước) và cấp cao (học từ dữ liệu quá khứ để tạo tri thức). Phép thử Turing là chuẩn mực đánh giá trí tuệ máy móc.",
        "bullets": [
          "Cấp độ 1 - Phản xạ (Reflex): Hành động là phản hồi được xác định trước (Rule / luật định trước) ứng với dữ liệu đầu vào, xuất phát từ tri thức có sẵn của con người lập trình vào.",
          "Cấp độ 2 - Hành vi thông minh hơn (More intelligent behavior): Cần tri thức về môi trường thông qua tìm kiếm mục tiêu (Goal seeking) và học tập (Learning). Luồng tạo tri thức: Dữ liệu trong quá khứ -> Học (Learning) -> Tri thức (Knowledge). Dữ liệu trong quá khứ là yếu tố nền tảng quan trọng nhất.",
          "Hai hướng nghiên cứu AI: Engineering track (hướng kỹ thuật, định hướng hiệu suất để tạo sản phẩm thực tế) và Theoretical track (hướng lý thuyết, định hướng mô phỏng để hiểu cơ chế trí tuệ sinh học và con người).",
          "Turing Test (Phép thử Turing, đề xuất bởi Alan Turing năm 1950): Chuẩn mực đo mức độ thông minh của AI. Thiết lập gồm người thẩm vấn giao tiếp qua văn bản (máy đánh chữ) với một người thật và một máy tính cùng thực hiện một tác vụ; nếu người thẩm vấn không phân biệt được đâu là người đâu là máy thì AI đạt chuẩn thông minh tương đương con người."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Nhận thức (Perception), Suy luận (Reasoning) và Luật Heuristic",
        "summary": "Để phản hồi thông minh, tác nhân phải hiểu dữ liệu từ cảm biến và biết suy luận logic hoặc dùng chiến lược phỏng đoán nhanh.",
        "bullets": [
          "Perception (Cảm nhận / Nhận thức): Khả năng hiểu dữ liệu đầu vào từ cảm biến. Hai bài toán khó nhất trong nghiên cứu Perception là hiểu hình ảnh (Understanding images / Thị giác máy tính) và hiểu ngôn ngữ tự nhiên (Understanding language / NLP).",
          "Reasoning (Suy luận): Quá trình tư duy logic nhằm rút ra kết luận mới từ những tiền đề và phương pháp đã có.",
          "Heuristic Strategies (Chiến lược phỏng đoán / Luật Heuristic, ghi chú mực đỏ Trang 20): Là quy tắc kinh nghiệm (rule of thumb) giúp ra quyết định nhanh. Một luật Heuristic tốt phải thỏa 2 yêu cầu: (1) dễ tính toán và nhanh hơn nhiều so với giải pháp đầy đủ, (2) đưa ra ước lượng hợp lý về mức độ gần với mục tiêu (độ chính xác chấp nhận được)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Học máy (Machine Learning) và các cơ chế học",
        "summary": "Học máy giúp hệ thống rút ra tri thức hoặc hàm quy luật từ dữ liệu thay vì chỉ làm theo luật cứng nhắc.",
        "bullets": [
          "Imitation (Bắt chước): Máy tính ghi lại trực tiếp các bước thực hiện nhiệm vụ mẫu do con người trình diễn.",
          "Supervised Learning (Học có giám sát): Học trên dữ liệu ĐÃ DÁN NHÃN (Input = data, Output = nhãn). Mục tiêu là tìm hàm f(x) ánh xạ đầu vào (IP) sang đầu ra (OP) dựa trên các cặp I/O mẫu có sẵn. Bản chất của học có giám sát là học ra các tham số tối ưu của hàm.",
          "Unsupervised Learning (Học không giám sát): Học trên dữ liệu KHÔNG có nhãn. Thay vì phản hồi theo nhãn, thuật toán tìm điểm tương đồng trong dữ liệu để gom cụm (clustering) và phân loại dữ liệu mới dựa vào sự hiện diện hay vắng mặt của các điểm tương đồng đó.",
          "Reinforcement Learning (Học tăng cường): Thuật toán định hướng mục tiêu, tự thử nghiệm hành động trong môi trường để tối đa hóa phần thưởng tích lũy. Theo ghi chú viết tay Trang 21: dùng tri thức đã có đi thực nghiệm; nếu đúng (T) thì cập nhật tự tin/chính xác hơn, nếu sai (F) thì học cách thay đổi và điều chỉnh."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Mạng Nơ-ron nhân tạo (Artificial Neural Networks - ANN)",
        "summary": "ANN mô phỏng cơ chế xử lý của tế bào thần kinh sinh học bằng cách tính tổng trọng số các đầu vào và so sánh với giá trị ngưỡng.",
        "bullets": [
          "Cấu tạo một Artificial Neuron (Trang 21 và Slide 20): Mỗi giá trị đầu vào (v1, v2, ...) được nhân với một trọng số tương ứng (w1, w2, ...). Hệ thống tính tổng có trọng số rồi so sánh với Ngưỡng (Threshold): nếu vượt ngưỡng thì trả về đầu ra 1, ngược lại trả về 0.",
          "Nếu thiếu Ngưỡng và các trọng số w1, w2 thì không thể xác định được hàm f(x) và chưa thể hình thành tri thức.",
          "Cơ chế huấn luyện (Học): Điều chỉnh các trọng số (w1, w2, w3, ...) và ngưỡng (n) dựa trên sai số so với nhãn thực tế. Ví dụ trên lớp với bộ mẫu (20, 12, 1) -> A(w1, w2, w3, n) có kết quả thực là 1: hàm mục tiêu huấn luyện là tối thiểu hóa sai lệch |A - 1| = Min (tổng quát Min |A - 1| + |B - 0| + |C - 0| + ...)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Robotics, Ứng dụng và Tác động xã hội của AI",
        "summary": "Robot tự chủ cần kết hợp cảm nhận, suy luận và cơ cấu vận động. Song song với lợi ích lớn, AI đặt ra nhiều câu hỏi về niềm tin, việc làm và đạo đức.",
        "bullets": [
          "Robotics: Để robot thực sự tự chủ cần tiến bộ ở cả Perception, Reasoning và cơ chế thao tác vật lý (cánh tay cơ khí, bánh xe, khả năng định vị vị trí và hướng). Ví dụ ứng dụng: Asimo, xe tự hành Tartan Racing.",
          "Khi nào tin cậy quyết định của máy tính hơn con người: khi quá trình học dùng thuật toán tốt và dữ liệu quá khứ đủ lớn, chất lượng cao, bao phủ toàn diện.",
          "Khi nào con người vẫn nên trực tiếp làm việc: những việc cần giám sát đầu vào và đầu ra của AI, đòi hỏi sự sáng tạo đột phá hoặc cần xây dựng mối quan hệ cảm xúc giữa người với người.",
          "Tác động xã hội của AI: Tích cực là nâng cao năng suất, giải phóng sức lao động, giảm chi phí và kết nối đa ngôn ngữ; Tiêu cực là nguy cơ gia tăng thất nghiệp, AI không có cảm xúc hay nhận thức đạo đức nên có thể gây hại nếu tối ưu sai mục tiêu hoặc bị lập trình cho mục đích phá hủy.",
          "Thông tin Bộ môn KHMT (ĐH KHTN - ĐHQG HCM): Thành lập năm 2006, phòng I81, đào tạo và nghiên cứu về tính toán mềm, khai thác dữ liệu, sinh trắc học, học máy và nhận dạng mẫu, lập trình song song, ẩn dữ liệu."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch9",
    "order": 9,
    "title": "Chương 9: Đạo đức nghề nghiệp & Pháp lý CNTT (Professional Ethics & IT Law)",
    "shortTitle": "Đạo đức nghề nghiệp",
    "badge": "Chương 9",
    "overview": "Đạo đức nghề nghiệp CNTT cung cấp hệ thống chuẩn mực và quy tắc ứng xử giúp người học và kỹ sư công nghệ phân biệt đúng sai, tôn trọng pháp luật sở hữu trí tuệ và chịu trách nhiệm với xã hội.",
    "handwrittenHighlights": [
      "Định hướng chấm tự luận cuối kỳ của thầy (Trang 28): Đề yêu cầu phân tích một tình huống công nghệ để chấm bản chất Đúng/Sai dưới quan điểm người học công nghệ, viết ngắn gọn súc tích.",
      "Khung phân tích Học thuyết Vị lợi (chiếm 1/2 điểm tự luận, Trang 28): Liệt kê Lợi và Hại -> Xét xem có hạn chế/khắc phục phần Hại được không qua 3 nhánh: Giải pháp Pháp luật (PL), Giải pháp Tuyên truyền/Tẩy chay (Tẩy Tr), Giải pháp Công nghệ (CN).",
      "Kết luận Đúng/Sai (Trang 28): Nếu hạn chế được mặt hại để lợi ích vượt trội -> Đúng; nếu không hạn chế được -> Sai."
    ],
    "sections": [
      {
        "heading": "Đạo đức nghề nghiệp, Khế ước xã hội và Quy tắc ACM/IEEE",
        "summary": "Đạo đức nghề nghiệp giúp định hướng hành vi cho người làm công nghệ dựa trên lợi ích tập thể và chuẩn mực cộng đồng chuyên môn.",
        "bullets": [
          "Đạo đức nghề nghiệp (Professional Ethics): Là tập hợp các tiêu chuẩn, quy tắc được cộng đồng tán thành đặt ra trong một ngành nghề cụ thể, giúp người trong ngành xác định vấn đề cần giải quyết là đúng hay sai.",
          "Khế ước xã hội (Social Contract): Thỏa thuận ngầm giữa các thành viên trong xã hội về việc tuân thủ các quy tắc chung để duy trì trật tự, sự hợp tác và lợi ích tập thể.",
          "Quy tắc đạo đức (Code of Ethics): Được xây dựng bởi các tổ chức nghề nghiệp quốc tế uy tín như ACM (Association for Computing Machinery) và IEEE để hướng dẫn hành vi cho kỹ sư CNTT.",
          "Quy tắc Vàng (Golden Rule): 'Whatever you don't like, don't do it to others' (Điều gì mình không thích thì đừng làm cho người khác), nền tảng của sự tôn trọng và công bằng trong nghề nghiệp."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Các vi phạm phổ biến và Pháp lý Sở hữu trí tuệ",
        "summary": "Sinh viên và kỹ sư CNTT thường đối mặt với các vấn đề về gian lận, đạo văn, xâm phạm quyền riêng tư và vi phạm bản quyền phần mềm.",
        "bullets": [
          "Gian lận (Cheating): Sao chép mã nguồn của bạn trong giờ thi/kiểm tra, mang tài liệu trái phép vào phòng thi.",
          "Đạo văn (Plagiarism): Lấy ý tưởng, đoạn văn, báo cáo hoặc sản phẩm trí tuệ của người khác làm của mình mà không trích dẫn nguồn (cite sources).",
          "Xâm phạm quyền riêng tư (Privacy) và Trung thực nghề nghiệp: Thu thập/theo dõi dữ liệu người dùng trái phép, hoặc cố tình che giấu lỗi (bug) nguy hiểm để phát hành kịp tiến độ thay vì báo cáo và khắc phục.",
          "Tuân thủ (Compliance) và Luật Sở hữu trí tuệ Việt Nam: Luật Sở hữu trí tuệ được Quốc hội Việt Nam thông qua vào tháng 8/2005. Khi sử dụng sản phẩm có bảo hộ quyền tác giả, người dùng phải có giấy phép chấp thuận của chủ sở hữu hoặc cơ quan đại diện.",
          "Sử dụng phần mềm bẻ khóa (Crack): Hành vi cá nhân bẻ khóa phần mềm để dùng mà không mua bản quyền là vi phạm nguyên tắc Compliance và vi phạm Luật Sở hữu trí tuệ, ngay cả khi không sử dụng cho mục đích kinh doanh."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Thuyết Sử dụng hợp lý (Fair Use) và 4 yếu tố đánh giá",
        "summary": "Fair Use là ngoại lệ của luật bản quyền cho phép sử dụng hạn chế tác phẩm có bản quyền mà không cần xin phép trong một số ngữ cảnh chính đáng, giúp xác định hành động là công bằng (fair) hay không công bằng (unfair).",
        "bullets": [
          "Yếu tố 1 - Mục đích sử dụng (Purpose): Phục vụ cá nhân, giáo dục, nghiên cứu, bình luận (thường là Fair) đối lập với mục đích thương mại, kiếm lời (Unfair).",
          "Yếu tố 2 - Số lượng sử dụng (Quantity): Trích dẫn một phần nhỏ (theo bài giảng: <= 30% là Fair) đối lập với sao chép phần lớn hoặc toàn bộ (> 30% là Unfair).",
          "Yếu tố 3 - Ảnh hưởng đến doanh thu / thị trường (Market Effect): Không làm ảnh hưởng doanh thu hay thay thế tác phẩm gốc (Fair) đối lập với gây thiệt hại doanh thu cho tác giả (Unfair).",
          "Yếu tố 4 - Bản chất công việc / tác phẩm (Nature): Kiến thức phổ thông, thực tế (Fair) đối lập với kiến thức chuyên sâu, sáng tạo nghệ thuật cao (Unfair)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "Khung phân tích tình huống thi cuối kỳ theo Thuyết Vị lợi (Trang 28)",
        "summary": "Theo ghi chép viết tay Trang 28, câu tự luận tình huống đạo đức cuối kỳ được chấm dựa trên bản chất Đúng/Sai dưới quan điểm người học và làm công nghệ, sử dụng khung phân tích của Học thuyết Vị lợi (Utilitarianism). Phần khung phân tích 4 bước này chiếm 1/2 số điểm.",
        "bullets": [
          "Bước 1 - Xác định mặt LỢI: Phân tích các lợi ích thiết thực mà hành động, sản phẩm hoặc quyết định công nghệ mang lại cho cá nhân, doanh nghiệp và số đông xã hội.",
          "Bước 2 - Xác định mặt HẠI: Chỉ ra các rủi ro, tác hại, hệ lụy tiêu cực về quyền riêng tư, bảo mật, đạo đức, pháp lý hoặc an toàn xã hội.",
          "Bước 3 - Đánh giá khả năng hạn chế / khắc phục phần HẠI: Trả lời câu hỏi 'Có hạn chế hoặc khắc phục được tác hại không?' thông qua 3 nhóm giải pháp bắt buộc: (1) Giải pháp Pháp luật (luật, quy định, chế tài, giấy phép, phán quyết tòa án); (2) Giải pháp Tuyên truyền / Tẩy chay (giáo dục nhận thức, dư luận xã hội, quy chuẩn đạo đức, tẩy chay sản phẩm/hành vi sai); (3) Giải pháp Công nghệ (mã hóa, cảnh báo tự động, kiểm soát truy cập, công cụ phát hiện vi phạm).",
          "Bước 4 - Kết luận ĐÚNG / SAI: Nếu phần Hại có thể hạn chế/khắc phục hiệu quả bằng 3 nhóm giải pháp trên sao cho tổng Lợi lớn hơn Hại thì hành động/công nghệ đó là ĐÚNG (chấp nhận được khi có kiểm soát). Ngược lại, nếu phần Hại không thể hạn chế hoặc tác hại vượt trội lợi ích thì kết luận là SAI.",
          "Lưu ý trình bày bài thi (Trang 28): Viết ngắn gọn, súc tích, đi thẳng vào đủ 4 ý Lợi, Hại, 3 Giải pháp khắc phục và Kết luận Đúng/Sai."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch10",
    "order": 10,
    "title": "Chương 10: Tổng hợp Đề ôn Studocu & Bổ sung Syllabus",
    "shortTitle": "Studocu & Bổ sung",
    "badge": "Chương 10",
    "overview": "Chương riêng gom toàn bộ 300 câu trắc nghiệm đã lọc nhiễu và hiệu đính từ 3 tài liệu ôn tập Studocu cùng 30 câu bổ sung sát các mảng khuyết trong Syllabus CSC00004 (tổng cộng 330 câu khi chọn riêng Chương 10), kèm mẹo nhớ nhanh, bảng lỗi đã sửa, chứng chỉ CNTT, 6 chuyên ngành FIT và 4 tình huống đạo đức mẫu.",
    "handwrittenHighlights": [
      "Đối chiếu lịch sử CNTT Việt Nam trước 1975: Đề Studocu 2022 ghi ngược hai miền; đáp án đúng theo slide và vở viết tay là Miền Nam dùng IBM 360 (Mỹ), Miền Bắc dùng Minsk-22 (Liên Xô).",
      "Cấu trúc đề theo ghi chú trang 28 bản viết tay: 45 câu trắc nghiệm (lý thuyết, đổi nhị phân cẩn thận, chạy vết lệnh máy Vole xem thanh ghi R0, R1) và câu tự luận tình huống phân tích theo Học thuyết Vị lợi 5 bước (Lợi, Hại, 3 giải pháp Pháp luật, Tuyên truyền/Tẩy chay, Công nghệ, Kết luận Đúng/Sai).",
      "Đối chiếu Luật Sở hữu trí tuệ Việt Nam: Một số đề Studocu cũ ghi nhầm Tháng 8/2005; mốc chuẩn Quốc hội thông qua là 29/11/2005 (Luật số 50/2005/QH11, hiệu lực từ 01/07/2006)."
    ],
    "sections": [
      {
        "heading": "1. Tổng quan 3 nguồn đề Studocu & Phân bổ 300 câu",
        "summary": "Khi chọn riêng Chương 10 để làm trắc nghiệm, hệ thống lấy trọn 330 câu (300 câu nguồn Đề ôn Studocu cộng 30 câu Bổ sung Syllabus). Khi bro chọn ôn cả 10 chương cùng lúc, hệ thống tự loại trùng để chỉ giữ đúng số câu duy nhất.",
        "bullets": [
          "File 1 (Trắc nghiệm Chương 1 & 2, 44 trang, ~126 câu): Bám sát slide khoảng 95%. Dù tên file chỉ ghi Chương 1 và 2 nhưng thực tế phủ đủ cả 10 chương theo giáo trình FIT-HCMUS.",
          "File 2 (Ôn tập cuối kỳ năm học 2022, 137 trang, sinh viên 22CLC10): Bám sát slide khoảng 90%, đặc biệt mạnh ở Chương 1 đến Chương 6 và 4 tình huống Đạo đức mẫu; phần HTTT và CNPM hơi mỏng nên web đã bù thêm từ slide và vở viết tay.",
          "File 3 (Các câu hỏi trắc nghiệm về Máy tính và CNTT, 23 trang, 124 câu): Chỉ lấy các câu đúng chương trình (lịch sử, phần cứng, cơ số, HĐH, mạng, virus, SHTT); đã loại bỏ sạch câu Excel/Word/PowerPoint 2003 lạc đề (câu 86 đến 106 và 119 đến 124)."
        ],
        "tables": [
          {
            "title": "Phân bổ 300 câu Đề ôn Studocu theo chương",
            "headers": [
              "Chương gốc",
              "Nội dung",
              "Số câu Studocu"
            ],
            "rows": [
              [
                "Chương 1",
                "Tổng quan về Máy tính & CNTT",
                "60"
              ],
              [
                "Chương 2",
                "Hệ đếm, Lưu trữ dữ liệu & Số chấm động",
                "52"
              ],
              [
                "Chương 3",
                "Thao tác dữ liệu & Kiến trúc máy tính",
                "38"
              ],
              [
                "Chương 4",
                "Hệ thống thông tin & Cơ sở dữ liệu",
                "25"
              ],
              [
                "Chương 5",
                "Hệ điều hành",
                "44"
              ],
              [
                "Chương 6",
                "Mạng máy tính & Internet",
                "43"
              ],
              [
                "Chương 7",
                "Công nghệ phần mềm",
                "15"
              ],
              [
                "Chương 8",
                "Khoa học máy tính & Trí tuệ nhân tạo",
                "10"
              ],
              [
                "Chương 9",
                "Đạo đức nghề nghiệp & Pháp lý CNTT",
                "13"
              ],
              [
                "Tổng cộng",
                "Toàn bộ ngân hàng Studocu đã hiệu đính",
                "300"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "2. Các câu học thuộc kinh điển (Lịch sử, Phần cứng, Hệ đếm & Vole)",
        "summary": "Gom nhanh những câu tần suất lặp lại cao nhất trong 3 file Studocu để bro rà lại trước giờ thi.",
        "bullets": [
          "Lịch sử & nhân vật: Blaise Pascal (máy cộng cơ học Pascaline), Gottfried Leibniz (1671, cộng trừ nhân chia), Charles Babbage (1833, thẻ đục lỗ), John Von Neumann (1945, nguyên lý chương trình lưu trữ trong bộ nhớ).",
          "Các thế hệ máy tính: 4 thế hệ thực tế (Thế hệ 1 bóng đèn chân không như ENIAC/UNIVAC; Thế hệ 2 đèn bán dẫn Transistor; Thế hệ 3 mạch tích hợp IC như IBM 360; Thế hệ 4 LSI/VLSI và máy tính cá nhân PC). Thế hệ 5 hướng tới AI trong tương lai.",
          "FIT-HCMUS & đơn vị đo: Khoa CNTT thành lập năm 1995 (tiền thân là Bộ môn KHMT thuộc Khoa Toán), có 6 bộ môn, Cử nhân Tài năng từ 2002. Quy ước Studocu: 1 byte = 8 bit, 1 KB = 1024 byte, 1 word = 16 bit (số nguyên không dấu lớn nhất 65535; 1 byte max 255).",
          "Mã ký tự & phần cứng: ASCII chuẩn 7-bit có 128 ký tự (công bố lần đầu 1963); Unicode chia 17 miền (planes); UTF-16 dùng tối thiểu 2 byte cho ký tự cơ bản. USB 2.0 tối đa 480 Mbps và hỗ trợ tối đa 127 thiết bị qua hub. Core 2 Duo có 2 nhân.",
          "Các câu tính nhẩm & HDD hay gặp: 31_10 = 11111_2; 65_10 = 1000001_2; 10101_2 = 21; 1EA_16 = 490; 2BC_16 = 700; 1010.11_2 = 10.75; 21.125_10 = 10101.001_2; 101101_2 + 10001_2 = 62 (hệ 10). Ổ HDD 5400 RPM có thời gian trễ quay trung bình (Average Latency) là 5.56 ms.",
          "Các lệnh Vole tủ trong Studocu: 30AB ghi R0 vào ô nhớ AB; 2A00 nạp 00 vào RA; 9555 (R5 XOR R5) luôn xóa R5 về 00; A508 xoay phải 8 bit nên giữ nguyên thanh ghi 8-bit; AA05 tương đương xoay trái RA 3 bit; B033 nhảy vô điều kiện tới địa chỉ 33; A502 và A50A cho kết quả giống hệt nhau vì 10 mod 8 = 2."
        ],
        "tables": [],
        "formulas": [
          "1 word = 16 bit -> Max không dấu = 2^16 - 1 = 65535; 1 byte = 8 bit -> Max không dấu = 255.",
          "HDD 5400 RPM = 90 vòng/giây -> 1 vòng = 1000 / 90 ≈ 11.11 ms -> Average Latency = nửa vòng ≈ 5.56 ms.",
          "Lệnh Vole AR0X (thanh ghi 8-bit): xoay trái k bit = xoay phải (8 - k) bit; X1 và X2 cùng dư khi chia cho 8 cho kết quả giống nhau."
        ],
        "notes": []
      },
      {
        "heading": "3. Trọng tâm HĐH, Mạng, HTTT, CNPM & AI trong ngân hàng Studocu",
        "summary": "Tóm gọn các mốc và cặp khái niệm hay bị hỏi phân biệt trong nhóm chương 4 đến chương 8 của đề Studocu.",
        "bullets": [
          "Hệ điều hành (44 câu): Thế hệ 2 dùng Batch system (xử lý theo lô); Thế hệ 3 bùng nổ Multiprogramming (đa chương). Kernel thường trú trong RAM, Shell là lớp giao tiếp. Đơn vị lưu trữ là Tập tin; tên thư mục Windows tối đa 255 ký tự, không trùng cùng cấp, không chứa (/ \\ : * ? \" < > |). Câu cũ hỏi RAM tối thiểu Windows Vista: 512 MB.",
          "Mạng máy tính & Internet (43 câu): Mô hình phổ biến là Client-Server; MAN phạm vi thành phố; Router kết nối khác mạng, Switch giảm va chạm trong LAN, Modem đổi tín hiệu cho Dial-up. Tiền thân Internet là ARPANET; Việt Nam kết nối Internet năm 1997; Ray Tomlinson đề xuất dấu @ trong Email; Tim Berners-Lee tạo WWW năm 1990.",
          "Giao thức & bảo mật: TCP/IP gồm 4 tầng (gửi: Application, Transport, Network, Link), OSI gồm 7 tầng. IPv4 dài 32 bit, IPv6 dài 128 bit. SMTP gửi mail, POP3/IMAP nhận mail, FTP truyền file, SSH điều khiển từ xa an toàn. Phân biệt Virus, Worm, Trojan, Spyware, Adware, DoS/DDoS, Firewall và mã hóa khóa công khai.",
          "HTTT & CNPM (40 câu): Phân biệt TPS (giao dịch hàng ngày), MIS (báo cáo định kỳ), DSS (hỗ trợ quyết định kịch bản what-if), ERP (tích hợp CSDL toàn doanh nghiệp), ESS (lãnh đạo cấp cao). Thiết kế mô-đun tốt là Coupling thấp và Cohesion cao. Waterfall không quay lại, Incremental chia nhiều story, Agile/Scrum linh hoạt theo sprint.",
          "Trí tuệ nhân tạo (10 câu): Phép thử Turing (1950) đánh giá hành vi thông minh của máy giống người; Heuristic là luật kinh nghiệm giúp tìm lời giải nhanh; phân biệt Học có giám sát (có nhãn), Học không giám sát (gom cụm không nhãn) và Học tăng cường (thưởng/phạt)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "4. Bốn tình huống Đạo đức mẫu trong Studocu 2022 & Fair Use",
        "summary": "File Studocu 2022 có 4 case study kinh điển cực hợp để tập áp dụng khung Thuyết Vị lợi 5 bước của thầy.",
        "bullets": [
          "Tình huống 1 (Apple và FBI): Xung đột giữa hỗ trợ điều tra tội phạm bạo lực với bảo vệ quyền riêng tư của hàng trăm triệu người dùng iPhone. Kết luận chuẩn: từ chối tạo cửa hậu (backdoor) đại trà là Đúng, vẫn phối hợp cung cấp dữ liệu hợp pháp khi có lệnh tòa.",
          "Tình huống 2 (Elon Musk vs Mark Zuckerberg về AI): Lợi ích lớn của AI trong y tế, giao thông, năng suất so với rủi ro thất nghiệp, tin giả, vũ khí tự hành, mất kiểm soát. Kết luận: phát triển AI là Đúng nhưng bắt buộc kèm kiểm soát Pháp luật, chuẩn đạo đức và công nghệ an toàn.",
          "Tình huống 3 (Apple AirTag bị lợi dụng theo dõi): Phân tích trên 3 góc độ (Nhà sản xuất tích hợp cảnh báo chống rình mò; Người dùng đúng mục đích; Người bị hại được bảo vệ đời tư). Công nghệ chỉ Đúng khi hạn chế được hành vi lạm dụng.",
          "Tình huống 4 (TikTok & thuật toán gợi ý): Phân tích 3 khía cạnh kỹ thuật (giao diện video ngắn, hạ tầng CDN và thu thập hành vi, hệ thống gợi ý ML) rồi xét Lợi (giải trí, sáng tạo, thương mại) và Hại (gây nghiện, tin giả, lộ dữ liệu).",
          "4 tiêu chí Fair Use (Sử dụng hợp lý): Số lượng trích dẫn (tối ưu nhỏ hơn hoặc bằng 30%), Bản chất tác phẩm (kiến thức phổ thông dễ chấp nhận hơn nghiên cứu chuyên sâu), Mục đích sử dụng (học tập/giảng dạy phi thương mại), và Ảnh hưởng doanh thu tác giả gốc."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "5. Bảng các lỗi trong đề Studocu cũ đã được hiệu đính sẵn",
        "summary": "Những điểm từng bị ghi sai hoặc lỗi thời trong file Studocu gốc, web đã sửa lại cho chuẩn để bro không học nhầm.",
        "bullets": [],
        "tables": [
          {
            "title": "Các lỗi Studocu gốc đã xử lý",
            "headers": [
              "Chủ đề",
              "Lỗi trong file Studocu gốc",
              "Đáp án chuẩn đã sửa trên web"
            ],
            "rows": [
              [
                "CNTT VN trước 1975 (Studocu 2022)",
                "Ghi ngược Miền Nam dùng Minsk-22, Miền Bắc dùng IBM 360",
                "Miền Nam dùng IBM 360 (Mỹ), Miền Bắc dùng Minsk-22 (Liên Xô)"
              ],
              [
                "Luật SHTT Việt Nam (File 124 câu)",
                "Đáp án in đậm ghi Tháng 8/2005",
                "Thông qua ngày 29/11/2005 (Luật số 50/2005/QH11), hiệu lực 01/07/2006"
              ],
              [
                "Cú pháp xoay bit Vole (Studocu ch3)",
                "Câu gốc chỉ có 3 đáp án A, B, C",
                "Bổ sung đủ 4 lựa chọn hợp lệ theo đúng khuôn AR0X (A502 và A50A tương đương)"
              ],
              [
                "Đáp án phụ thuộc thứ tự",
                "Dùng nhiều kiểu 'Cả A và B đều đúng' dễ sai khi đảo đáp án",
                "Chuyển hết sang nội dung tường minh để trộn A/B/C/D an toàn 100%"
              ],
              [
                "Nội dung ngoài đề cương (File 124 câu)",
                "Lẫn 27 câu PowerPoint, Word và hàm Excel 2003 (Vlookup, Dcount...)",
                "Đã lọc bỏ hoàn toàn khỏi ngân hàng trắc nghiệm"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "6. Bổ sung trọng tâm theo Syllabus (Chứng chỉ CNTT, 6 chuyên ngành FIT, Compiler/Interpreter, Bảo mật & Quy chế)",
        "summary": "30 câu bổ sung lấp kín các ý có ghi thi Final Exam hoặc Quy định chung trong Syllabus CSC00004 (FIT-HCMUS) mà tài liệu Studocu và slide cũ còn thiếu hoặc mỏng.",
        "bullets": [
          "CDIO: Chuẩn khung đào tạo quốc tế FIT-HCMUS áp dụng gồm 4 bước Conceive (Hình thành ý tưởng), Design (Thiết kế), Implement (Triển khai), Operate (Vận hành).",
          "Ngôn ngữ bậc thấp và bậc cao: Phân cấp từ thấp lên cao gồm Ngôn ngữ máy (0/1) -> Hợp ngữ (Assembly, dịch bởi Assembler) -> Ngôn ngữ bậc cao. Compiler dịch toàn bộ mã nguồn sang mã máy trước khi chạy; Interpreter dịch và thực thi từng câu lệnh trực tiếp.",
          "Kiến trúc & cổng kết nối: Von Neumann Bottleneck là nghẽn băng thông khi lệnh và dữ liệu dùng chung bus CPU-RAM. Ba loại System Bus gồm Data Bus (dữ liệu), Address Bus (địa chỉ), Control Bus (điều khiển). Cổng RJ45 (cáp Ethernet), HDMI (hình + tiếng số), VGA (hình analog cũ).",
          "HĐH & An toàn mạng: Race Condition xảy ra khi nhiều luồng ghi tài nguyên chung thiếu đồng bộ (ví dụ 2 giao dịch rút tiền cùng lúc). Interrupt để thiết bị chủ động báo CPU thay vì Polling kiểm tra liên tục. HTTPS = HTTP + SSL/TLS. DHCP cấp phát IP động. 127.0.0.1 là Loopback (localhost). Phân biệt Phishing (giả mạo lừa lấy thông tin) và DDoS (làm nghẽn dịch vụ).",
          "Quy chế Đại học & Doanh nghiệp: Đạo văn (Plagiarism) là sao chép bài viết/mã nguồn không trích dẫn. Theo Syllabus CSC00004 trang 8, gian lận hoặc đạo văn bị 0 điểm toàn môn và chuyển Khoa/Trường xử lý. Tại doanh nghiệp, NDA ràng buộc bảo mật thông tin nội bộ; cấm cài phần mềm lậu hoặc mang dữ liệu nội bộ ra ngoài."
        ],
        "tables": [
          {
            "title": "Bảng chứng chỉ CNTT phổ biến (Syllabus Bài 11)",
            "headers": [
              "Chứng chỉ",
              "Đơn vị cấp",
              "Lĩnh vực trọng tâm"
            ],
            "rows": [
              [
                "CompTIA A+",
                "CompTIA",
                "Phần cứng, lắp ráp, cài đặt HĐH và hỗ trợ kỹ thuật IT"
              ],
              [
                "Cisco CCNA",
                "Cisco",
                "Mạng doanh nghiệp, định tuyến (routing) và chuyển mạch (switching)"
              ],
              [
                "CompTIA Security+",
                "CompTIA",
                "Nền tảng an ninh mạng độc lập nhà cung cấp (vendor-neutral)"
              ],
              [
                "CEH",
                "EC-Council",
                "Kiểm thử xâm nhập, đánh giá lỗ hổng (hacker mũ trắng)"
              ],
              [
                "AWS / Azure / Google Cloud",
                "Amazon / Microsoft / Google",
                "Điện toán đám mây từ cơ bản đến kiến trúc sư"
              ],
              [
                "PMP",
                "PMI",
                "Quản trị dự án (phạm vi, tiến độ, chi phí, rủi ro)"
              ],
              [
                "MOS / IC3",
                "Microsoft / Certiport",
                "Tin học văn phòng và kỹ năng máy tính căn bản"
              ],
              [
                "Oracle OCP (Database)",
                "Oracle",
                "Quản trị, tối ưu hiệu năng và phát triển CSDL Oracle"
              ]
            ]
          },
          {
            "title": "6 mảng chuyên ngành FIT-HCMUS theo Project 1 & 2 trong Syllabus",
            "headers": [
              "Nhóm đồ án",
              "Mã mảng",
              "Tên chuyên ngành / Trọng tâm"
            ],
            "rows": [
              [
                "Project 1",
                "IS",
                "Hệ thống thông tin: dữ liệu, CSDL và quy trình nghiệp vụ tổ chức"
              ],
              [
                "Project 1",
                "SE",
                "Công nghệ phần mềm: quy trình, kỹ thuật xây dựng và bảo trì phần mềm"
              ],
              [
                "Project 1",
                "N",
                "Mạng máy tính: truyền dẫn, giao thức, thiết bị mạng và an toàn mạng"
              ],
              [
                "Project 2",
                "CS",
                "Khoa học máy tính: thuật toán, tính toán và trí tuệ nhân tạo"
              ],
              [
                "Project 2",
                "KT",
                "Công nghệ tri thức: biểu diễn tri thức, khai phá dữ liệu, NLP"
              ],
              [
                "Project 2",
                "IP",
                "Xử lý ảnh / Thị giác máy tính: nhận dạng ảnh, video, ảnh y tế"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      }
    ]
  },
  {
    "id": "ch11",
    "order": 11,
    "title": "Chương 11: Studocu & Bổ sung (Bản gốc chưa cân bằng)",
    "shortTitle": "Studocu (Bản gốc)",
    "badge": "Chương 11",
    "overview": "Bản sao nguyên trạng 330 câu của Chương 10 trước khi cân bằng độ dài đáp án (300 câu Đề ôn Studocu + 30 câu Bổ sung Syllabus giữ nguyên câu chữ dài ban đầu để bro dễ học vẹt vòng đầu hoặc đối chiếu). Khi muốn luyện sát đề thi thật không bị lộ đáp án theo độ dài, bro chuyển sang Chương 10.",
    "handwrittenHighlights": [
      "Khác biệt giữa Chương 11 và Chương 10: Chương 11 giữ nguyên bộ đáp án gốc trước khi cân bằng (50.3% câu dài nhất trên 330 câu, riêng 30 câu Bổ sung Syllabus là 93.3%). Chương 10 là bản đã cân bằng độ dài (chỉ 19.1% dài nhất) để bro test phản xạ thật.",
      "Chống trùng lặp: Chương 11 được bỏ chọn mặc định khi bro bấm Ôn toàn bộ môn, Đề thi thử 45 câu, Chỉ nội dung Bản viết tay hoặc Tổng hợp Đề ôn Studocu. Bro chỉ cần tick chọn riêng Chương 11 hoặc bấm làm trắc nghiệm ngay trong tab học của Chương 11."
    ],
    "sections": [
      {
        "heading": "1. Tổng quan 3 nguồn đề Studocu & Phân bổ 300 câu",
        "summary": "Khi chọn riêng Chương 11 để làm trắc nghiệm, hệ thống lấy đúng 330 câu bản gốc chưa cân bằng độ dài (300 câu nguồn Đề ôn Studocu cộng 30 câu Bổ sung Syllabus). Mặc định hệ thống không gộp Chương 11 vào chế độ Ôn toàn bộ môn hay Đề thi thử 45 câu để tránh lặp câu hỏi với Chương 10.",
        "bullets": [
          "File 1 (Trắc nghiệm Chương 1 & 2, 44 trang, ~126 câu): Bám sát slide khoảng 95%. Dù tên file chỉ ghi Chương 1 và 2 nhưng thực tế phủ đủ cả 10 chương theo giáo trình FIT-HCMUS.",
          "File 2 (Ôn tập cuối kỳ năm học 2022, 137 trang, sinh viên 22CLC10): Bám sát slide khoảng 90%, đặc biệt mạnh ở Chương 1 đến Chương 6 và 4 tình huống Đạo đức mẫu; phần HTTT và CNPM hơi mỏng nên web đã bù thêm từ slide và vở viết tay.",
          "File 3 (Các câu hỏi trắc nghiệm về Máy tính và CNTT, 23 trang, 124 câu): Chỉ lấy các câu đúng chương trình (lịch sử, phần cứng, cơ số, HĐH, mạng, virus, SHTT); đã loại bỏ sạch câu Excel/Word/PowerPoint 2003 lạc đề (câu 86 đến 106 và 119 đến 124)."
        ],
        "tables": [
          {
            "title": "Phân bổ 300 câu Đề ôn Studocu theo chương",
            "headers": [
              "Chương gốc",
              "Nội dung",
              "Số câu Studocu"
            ],
            "rows": [
              [
                "Chương 1",
                "Tổng quan về Máy tính & CNTT",
                "60"
              ],
              [
                "Chương 2",
                "Hệ đếm, Lưu trữ dữ liệu & Số chấm động",
                "52"
              ],
              [
                "Chương 3",
                "Thao tác dữ liệu & Kiến trúc máy tính",
                "38"
              ],
              [
                "Chương 4",
                "Hệ thống thông tin & Cơ sở dữ liệu",
                "25"
              ],
              [
                "Chương 5",
                "Hệ điều hành",
                "44"
              ],
              [
                "Chương 6",
                "Mạng máy tính & Internet",
                "43"
              ],
              [
                "Chương 7",
                "Công nghệ phần mềm",
                "15"
              ],
              [
                "Chương 8",
                "Khoa học máy tính & Trí tuệ nhân tạo",
                "10"
              ],
              [
                "Chương 9",
                "Đạo đức nghề nghiệp & Pháp lý CNTT",
                "13"
              ],
              [
                "Tổng cộng",
                "Toàn bộ ngân hàng Studocu đã hiệu đính",
                "300"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "2. Các câu học thuộc kinh điển (Lịch sử, Phần cứng, Hệ đếm & Vole)",
        "summary": "Gom nhanh những câu tần suất lặp lại cao nhất trong 3 file Studocu để bro rà lại trước giờ thi.",
        "bullets": [
          "Lịch sử & nhân vật: Blaise Pascal (máy cộng cơ học Pascaline), Gottfried Leibniz (1671, cộng trừ nhân chia), Charles Babbage (1833, thẻ đục lỗ), John Von Neumann (1945, nguyên lý chương trình lưu trữ trong bộ nhớ).",
          "Các thế hệ máy tính: 4 thế hệ thực tế (Thế hệ 1 bóng đèn chân không như ENIAC/UNIVAC; Thế hệ 2 đèn bán dẫn Transistor; Thế hệ 3 mạch tích hợp IC như IBM 360; Thế hệ 4 LSI/VLSI và máy tính cá nhân PC). Thế hệ 5 hướng tới AI trong tương lai.",
          "FIT-HCMUS & đơn vị đo: Khoa CNTT thành lập năm 1995 (tiền thân là Bộ môn KHMT thuộc Khoa Toán), có 6 bộ môn, Cử nhân Tài năng từ 2002. Quy ước Studocu: 1 byte = 8 bit, 1 KB = 1024 byte, 1 word = 16 bit (số nguyên không dấu lớn nhất 65535; 1 byte max 255).",
          "Mã ký tự & phần cứng: ASCII chuẩn 7-bit có 128 ký tự (công bố lần đầu 1963); Unicode chia 17 miền (planes); UTF-16 dùng tối thiểu 2 byte cho ký tự cơ bản. USB 2.0 tối đa 480 Mbps và hỗ trợ tối đa 127 thiết bị qua hub. Core 2 Duo có 2 nhân.",
          "Các câu tính nhẩm & HDD hay gặp: 31_10 = 11111_2; 65_10 = 1000001_2; 10101_2 = 21; 1EA_16 = 490; 2BC_16 = 700; 1010.11_2 = 10.75; 21.125_10 = 10101.001_2; 101101_2 + 10001_2 = 62 (hệ 10). Ổ HDD 5400 RPM có thời gian trễ quay trung bình (Average Latency) là 5.56 ms.",
          "Các lệnh Vole tủ trong Studocu: 30AB ghi R0 vào ô nhớ AB; 2A00 nạp 00 vào RA; 9555 (R5 XOR R5) luôn xóa R5 về 00; A508 xoay phải 8 bit nên giữ nguyên thanh ghi 8-bit; AA05 tương đương xoay trái RA 3 bit; B033 nhảy vô điều kiện tới địa chỉ 33; A502 và A50A cho kết quả giống hệt nhau vì 10 mod 8 = 2."
        ],
        "tables": [],
        "formulas": [
          "1 word = 16 bit -> Max không dấu = 2^16 - 1 = 65535; 1 byte = 8 bit -> Max không dấu = 255.",
          "HDD 5400 RPM = 90 vòng/giây -> 1 vòng = 1000 / 90 ≈ 11.11 ms -> Average Latency = nửa vòng ≈ 5.56 ms.",
          "Lệnh Vole AR0X (thanh ghi 8-bit): xoay trái k bit = xoay phải (8 - k) bit; X1 và X2 cùng dư khi chia cho 8 cho kết quả giống nhau."
        ],
        "notes": []
      },
      {
        "heading": "3. Trọng tâm HĐH, Mạng, HTTT, CNPM & AI trong ngân hàng Studocu",
        "summary": "Tóm gọn các mốc và cặp khái niệm hay bị hỏi phân biệt trong nhóm chương 4 đến chương 8 của đề Studocu.",
        "bullets": [
          "Hệ điều hành (44 câu): Thế hệ 2 dùng Batch system (xử lý theo lô); Thế hệ 3 bùng nổ Multiprogramming (đa chương). Kernel thường trú trong RAM, Shell là lớp giao tiếp. Đơn vị lưu trữ là Tập tin; tên thư mục Windows tối đa 255 ký tự, không trùng cùng cấp, không chứa (/ \\ : * ? \" < > |). Câu cũ hỏi RAM tối thiểu Windows Vista: 512 MB.",
          "Mạng máy tính & Internet (43 câu): Mô hình phổ biến là Client-Server; MAN phạm vi thành phố; Router kết nối khác mạng, Switch giảm va chạm trong LAN, Modem đổi tín hiệu cho Dial-up. Tiền thân Internet là ARPANET; Việt Nam kết nối Internet năm 1997; Ray Tomlinson đề xuất dấu @ trong Email; Tim Berners-Lee tạo WWW năm 1990.",
          "Giao thức & bảo mật: TCP/IP gồm 4 tầng (gửi: Application, Transport, Network, Link), OSI gồm 7 tầng. IPv4 dài 32 bit, IPv6 dài 128 bit. SMTP gửi mail, POP3/IMAP nhận mail, FTP truyền file, SSH điều khiển từ xa an toàn. Phân biệt Virus, Worm, Trojan, Spyware, Adware, DoS/DDoS, Firewall và mã hóa khóa công khai.",
          "HTTT & CNPM (40 câu): Phân biệt TPS (giao dịch hàng ngày), MIS (báo cáo định kỳ), DSS (hỗ trợ quyết định kịch bản what-if), ERP (tích hợp CSDL toàn doanh nghiệp), ESS (lãnh đạo cấp cao). Thiết kế mô-đun tốt là Coupling thấp và Cohesion cao. Waterfall không quay lại, Incremental chia nhiều story, Agile/Scrum linh hoạt theo sprint.",
          "Trí tuệ nhân tạo (10 câu): Phép thử Turing (1950) đánh giá hành vi thông minh của máy giống người; Heuristic là luật kinh nghiệm giúp tìm lời giải nhanh; phân biệt Học có giám sát (có nhãn), Học không giám sát (gom cụm không nhãn) và Học tăng cường (thưởng/phạt)."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "4. Bốn tình huống Đạo đức mẫu trong Studocu 2022 & Fair Use",
        "summary": "File Studocu 2022 có 4 case study kinh điển cực hợp để tập áp dụng khung Thuyết Vị lợi 5 bước của thầy.",
        "bullets": [
          "Tình huống 1 (Apple và FBI): Xung đột giữa hỗ trợ điều tra tội phạm bạo lực với bảo vệ quyền riêng tư của hàng trăm triệu người dùng iPhone. Kết luận chuẩn: từ chối tạo cửa hậu (backdoor) đại trà là Đúng, vẫn phối hợp cung cấp dữ liệu hợp pháp khi có lệnh tòa.",
          "Tình huống 2 (Elon Musk vs Mark Zuckerberg về AI): Lợi ích lớn của AI trong y tế, giao thông, năng suất so với rủi ro thất nghiệp, tin giả, vũ khí tự hành, mất kiểm soát. Kết luận: phát triển AI là Đúng nhưng bắt buộc kèm kiểm soát Pháp luật, chuẩn đạo đức và công nghệ an toàn.",
          "Tình huống 3 (Apple AirTag bị lợi dụng theo dõi): Phân tích trên 3 góc độ (Nhà sản xuất tích hợp cảnh báo chống rình mò; Người dùng đúng mục đích; Người bị hại được bảo vệ đời tư). Công nghệ chỉ Đúng khi hạn chế được hành vi lạm dụng.",
          "Tình huống 4 (TikTok & thuật toán gợi ý): Phân tích 3 khía cạnh kỹ thuật (giao diện video ngắn, hạ tầng CDN và thu thập hành vi, hệ thống gợi ý ML) rồi xét Lợi (giải trí, sáng tạo, thương mại) và Hại (gây nghiện, tin giả, lộ dữ liệu).",
          "4 tiêu chí Fair Use (Sử dụng hợp lý): Số lượng trích dẫn (tối ưu nhỏ hơn hoặc bằng 30%), Bản chất tác phẩm (kiến thức phổ thông dễ chấp nhận hơn nghiên cứu chuyên sâu), Mục đích sử dụng (học tập/giảng dạy phi thương mại), và Ảnh hưởng doanh thu tác giả gốc."
        ],
        "tables": [],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "5. Bảng các lỗi trong đề Studocu cũ đã được hiệu đính sẵn",
        "summary": "Những điểm từng bị ghi sai hoặc lỗi thời trong file Studocu gốc, web đã sửa lại cho chuẩn để bro không học nhầm.",
        "bullets": [],
        "tables": [
          {
            "title": "Các lỗi Studocu gốc đã xử lý",
            "headers": [
              "Chủ đề",
              "Lỗi trong file Studocu gốc",
              "Đáp án chuẩn đã sửa trên web"
            ],
            "rows": [
              [
                "CNTT VN trước 1975 (Studocu 2022)",
                "Ghi ngược Miền Nam dùng Minsk-22, Miền Bắc dùng IBM 360",
                "Miền Nam dùng IBM 360 (Mỹ), Miền Bắc dùng Minsk-22 (Liên Xô)"
              ],
              [
                "Luật SHTT Việt Nam (File 124 câu)",
                "Đáp án in đậm ghi Tháng 8/2005",
                "Thông qua ngày 29/11/2005 (Luật số 50/2005/QH11), hiệu lực 01/07/2006"
              ],
              [
                "Cú pháp xoay bit Vole (Studocu ch3)",
                "Câu gốc chỉ có 3 đáp án A, B, C",
                "Bổ sung đủ 4 lựa chọn hợp lệ theo đúng khuôn AR0X (A502 và A50A tương đương)"
              ],
              [
                "Đáp án phụ thuộc thứ tự",
                "Dùng nhiều kiểu 'Cả A và B đều đúng' dễ sai khi đảo đáp án",
                "Chuyển hết sang nội dung tường minh để trộn A/B/C/D an toàn 100%"
              ],
              [
                "Nội dung ngoài đề cương (File 124 câu)",
                "Lẫn 27 câu PowerPoint, Word và hàm Excel 2003 (Vlookup, Dcount...)",
                "Đã lọc bỏ hoàn toàn khỏi ngân hàng trắc nghiệm"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      },
      {
        "heading": "6. Bổ sung trọng tâm theo Syllabus (Chứng chỉ CNTT, 6 chuyên ngành FIT, Compiler/Interpreter, Bảo mật & Quy chế)",
        "summary": "30 câu bổ sung lấp kín các ý có ghi thi Final Exam hoặc Quy định chung trong Syllabus CSC00004 (FIT-HCMUS) mà tài liệu Studocu và slide cũ còn thiếu hoặc mỏng.",
        "bullets": [
          "CDIO: Chuẩn khung đào tạo quốc tế FIT-HCMUS áp dụng gồm 4 bước Conceive (Hình thành ý tưởng), Design (Thiết kế), Implement (Triển khai), Operate (Vận hành).",
          "Ngôn ngữ bậc thấp và bậc cao: Phân cấp từ thấp lên cao gồm Ngôn ngữ máy (0/1) -> Hợp ngữ (Assembly, dịch bởi Assembler) -> Ngôn ngữ bậc cao. Compiler dịch toàn bộ mã nguồn sang mã máy trước khi chạy; Interpreter dịch và thực thi từng câu lệnh trực tiếp.",
          "Kiến trúc & cổng kết nối: Von Neumann Bottleneck là nghẽn băng thông khi lệnh và dữ liệu dùng chung bus CPU-RAM. Ba loại System Bus gồm Data Bus (dữ liệu), Address Bus (địa chỉ), Control Bus (điều khiển). Cổng RJ45 (cáp Ethernet), HDMI (hình + tiếng số), VGA (hình analog cũ).",
          "HĐH & An toàn mạng: Race Condition xảy ra khi nhiều luồng ghi tài nguyên chung thiếu đồng bộ (ví dụ 2 giao dịch rút tiền cùng lúc). Interrupt để thiết bị chủ động báo CPU thay vì Polling kiểm tra liên tục. HTTPS = HTTP + SSL/TLS. DHCP cấp phát IP động. 127.0.0.1 là Loopback (localhost). Phân biệt Phishing (giả mạo lừa lấy thông tin) và DDoS (làm nghẽn dịch vụ).",
          "Quy chế Đại học & Doanh nghiệp: Đạo văn (Plagiarism) là sao chép bài viết/mã nguồn không trích dẫn. Theo Syllabus CSC00004 trang 8, gian lận hoặc đạo văn bị 0 điểm toàn môn và chuyển Khoa/Trường xử lý. Tại doanh nghiệp, NDA ràng buộc bảo mật thông tin nội bộ; cấm cài phần mềm lậu hoặc mang dữ liệu nội bộ ra ngoài."
        ],
        "tables": [
          {
            "title": "Bảng chứng chỉ CNTT phổ biến (Syllabus Bài 11)",
            "headers": [
              "Chứng chỉ",
              "Đơn vị cấp",
              "Lĩnh vực trọng tâm"
            ],
            "rows": [
              [
                "CompTIA A+",
                "CompTIA",
                "Phần cứng, lắp ráp, cài đặt HĐH và hỗ trợ kỹ thuật IT"
              ],
              [
                "Cisco CCNA",
                "Cisco",
                "Mạng doanh nghiệp, định tuyến (routing) và chuyển mạch (switching)"
              ],
              [
                "CompTIA Security+",
                "CompTIA",
                "Nền tảng an ninh mạng độc lập nhà cung cấp (vendor-neutral)"
              ],
              [
                "CEH",
                "EC-Council",
                "Kiểm thử xâm nhập, đánh giá lỗ hổng (hacker mũ trắng)"
              ],
              [
                "AWS / Azure / Google Cloud",
                "Amazon / Microsoft / Google",
                "Điện toán đám mây từ cơ bản đến kiến trúc sư"
              ],
              [
                "PMP",
                "PMI",
                "Quản trị dự án (phạm vi, tiến độ, chi phí, rủi ro)"
              ],
              [
                "MOS / IC3",
                "Microsoft / Certiport",
                "Tin học văn phòng và kỹ năng máy tính căn bản"
              ],
              [
                "Oracle OCP (Database)",
                "Oracle",
                "Quản trị, tối ưu hiệu năng và phát triển CSDL Oracle"
              ]
            ]
          },
          {
            "title": "6 mảng chuyên ngành FIT-HCMUS theo Project 1 & 2 trong Syllabus",
            "headers": [
              "Nhóm đồ án",
              "Mã mảng",
              "Tên chuyên ngành / Trọng tâm"
            ],
            "rows": [
              [
                "Project 1",
                "IS",
                "Hệ thống thông tin: dữ liệu, CSDL và quy trình nghiệp vụ tổ chức"
              ],
              [
                "Project 1",
                "SE",
                "Công nghệ phần mềm: quy trình, kỹ thuật xây dựng và bảo trì phần mềm"
              ],
              [
                "Project 1",
                "N",
                "Mạng máy tính: truyền dẫn, giao thức, thiết bị mạng và an toàn mạng"
              ],
              [
                "Project 2",
                "CS",
                "Khoa học máy tính: thuật toán, tính toán và trí tuệ nhân tạo"
              ],
              [
                "Project 2",
                "KT",
                "Công nghệ tri thức: biểu diễn tri thức, khai phá dữ liệu, NLP"
              ],
              [
                "Project 2",
                "IP",
                "Xử lý ảnh / Thị giác máy tính: nhận dạng ảnh, video, ảnh y tế"
              ]
            ]
          }
        ],
        "formulas": [],
        "notes": []
      }
    ],
    "audioId": "ch10"
  }
];
