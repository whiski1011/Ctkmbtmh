// Dữ liệu CTKM. Sang tháng mới chỉ cần sửa file này. Ngày viết dạng YYYY-MM-DD.
const GROUPS={ngay:'Mua ngay',pre:'Pre-order',voucher:'Voucher',qua:'Quà tặng'};
const WHO={moi:'Khách Mới',quen:'Khách Quen',than:'Khách Thân',vip:'Khách VIP',all:'Mọi khách'};
const WHERE={mb:'Cửa hàng miền Bắc',mn:'Cửa hàng miền Nam',web:'Website',so:'Socom'};
// Chương trình và mã nhập trên máy: ct = tên chọn, ten = tên đầy đủ trong danh sách, ma = mã chung, rieng = mã riêng của khách
const KH27={ct:'KHACH27',ten:'KHACH27 – Khuyến mãi theo nhóm khách T1-T2/2027',ma:'KHACH27'};
const OP={
 may:o=>['Tạo đơn bán, chọn khách, kiểm tra <b>đúng SĐT</b> của khách (cả ô Di động trên hồ sơ), thêm đủ sản phẩm. Đơn ở trạng thái <b>Đơn hàng</b>, bấm <b>Sử dụng Voucher</b>','Bấm <b>Sử dụng voucher hệ thống ngoài</b>. Các ô voucher nội bộ phía trên không dùng cho chương trình này',`Ô <b>Mã chương trình</b>: gõ <b>${o.go||o.ct}</b>, chọn <b>${o.ct}</b>`,`Ô mã voucher: nhập <b>${o.ma||o.rieng}</b>, bấm <b>Kiểm tra voucher/quà</b>. Bước này chưa trừ lượt của khách`,'Khung xanh <b>Voucher có thể áp dụng</b> ghi số tiền giảm. Đúng thì bấm <b>Áp dụng voucher/quà ngoài</b>','Mở tab <b>Voucher hệ thống ngoài</b>, thấy dòng'+(o.dong?` <b>${o.dong}</b>,`:'')+' trạng thái <b>Đã áp dụng</b> là xong'],
 app:o=>['Tạo đơn bán, chọn khách, kiểm tra <b>đúng SĐT</b> của khách, thêm đủ sản phẩm, tiếp tục tới màn <b>Chọn chương trình khuyến mãi</b>','Bấm <b>Sử dụng Voucher</b>. Không bấm <b>Tự động áp dụng CTKM phù hợp</b>, nút đó không áp chương trình này',`Ô <b>Mã voucher</b>: nhập <b>${o.ma||o.rieng}</b>. Viết hoa hay thường đều được`,`Ô <b>Chương trình voucher hệ thống ngoài</b>: chọn <b>${o.ten}</b>`,'Bấm <b>Áp dụng voucher hệ thống ngoài</b>. Không bấm <b>Áp dụng voucher</b> phía trên, nút đó dành cho voucher Odoo','Báo xanh <b>Áp dụng voucher thành công</b>: bấm <b>Tiếp tục</b> để thanh toán. Báo đỏ: đọc lý do và tra lỗi ở mục Odoo']};
// Loại đơn khi lên Odoo cho CT5, CT12: tt = đơn cọc tích trữ, ts = đơn chế tác trang sức, ban = mua trực tiếp
const LDON={tt:['Vàng tích trữ','đơn cọc'],ts:['Trang sức','đơn chế tác'],ban:['Mua trực tiếp','đơn bán']};
const XONG=o=>`Dòng sản phẩm hiện chương trình ở cột <b>Khuyến mãi áp dụng</b>, <b>Tổng CK</b> là <b>${o.tien}đ</b> là xong`;
const DAU={
 tt:['Lập <b>Phiếu cọc vàng tích trữ</b>: chọn khách, kiểm tra <b>đúng SĐT</b>, thêm sản phẩm bằng <b>mã đuôi -001</b> và số lượng. Bấm <b>Lập phiếu bán</b>'],
 ts:['Lập <b>đơn chế tác</b> riêng cho trang sức: Loại sản phẩm chọn <b>Hàng sẵn mẫu</b>, <b>bắt buộc tích Giữ đơn giá/chỉ</b>. Không tích thì phiếu cọc không áp được CT5','Thêm dòng, chọn sản phẩm <b>trong danh sách</b> bằng <b>mã mẫu</b> (không có đuôi -001), không gõ vào ô Mô tả. Chọn loại vàng, nhập khối lượng','Điền <b>Tiền công</b> = giá bán trọn gói trừ Thành tiền (tạm tính). Ví dụ 4.266.970 − 2.330.936 = <b>1.936.034</b>. Cửa hàng trưởng quyết định mức điền','Điền <b>Số tiền đặt cọc</b> bằng <b>Thành tiền (tạm tính)</b> sau khi đã có tiền công','Bấm <b>Phiếu chế tác</b>, đơn chuyển sang Chờ đặt cọc','Bấm <b>Tạo đơn Augges</b>','Bấm <b>Phiếu đặt cọc</b> ở đầu trang để vào phiếu']};
const buocDon=(o,l)=>l==='ban'?OP.may(o):[...DAU[l],'Trên phiếu đặt cọc, bấm <b>Sử dụng Voucher</b>',...OP.may(o).slice(1,5),XONG(o)];
const KL='Mức theo chỉ tính từ cột Khối lượng (chỉ) của dòng hàng. Dòng trống khối lượng thì không được tính.';
const KHONGTL='Nhẫn tròn trơn 24K, vàng miếng SJC (không tính là vàng tích luỹ)';
const CHOCAI='Chưa cài xong trên hệ thống. Cách thao tác sẽ cập nhật khi có thông báo, chưa hứa với khách.';
const VIPX='Khách VIP có mã riêng (dùng CT12)';
const ALONE='Không cộng với CTKM khác. Mỗi bill lấy một mức cao nhất, tính cả ưu đãi hạng thẻ.';
const P=[
{id:'ct1',no:1,g:'ngay',n:'Khách Mới miền Bắc, website',amt:'50K',per:'mỗi bill',who:['moi'],at:['mb','web','so'],win:[['2027-01-01','2027-02-28']],
 sum:'Có 0 hoặc 1 bill, mua ngay hoặc đặt cọc trên 100K',
 ai:'Khách có 0 hoặc 1 bill trên toàn hệ thống, tính từ 01/01/2026 đến ngày mua.',
 gi:'Tất cả nhóm hàng, bán ngay hoặc phiếu cọc tích trữ, giá trị trên 100.000đ.',
 dau:'Cửa hàng miền Bắc và toàn bộ đơn Socom, kể cả giao toàn quốc.',
 muc:'50.000đ mỗi bill.',gh:'1 bill mỗi khách mỗi ngày. Chỉ dùng một trong hai chương trình CT1 và CT2.',
 no_:[VIPX,'Hoá đơn của đơn đã được giảm lúc đặt cọc'],cong:ALONE,warn:'Đơn cọc cũng được giảm. Đã giảm ở đơn cọc thì không giảm lại khi ra hoá đơn.',vd:[['Mua lần đầu tại Hà Nội, 2 chỉ','50.000đ'],['Đặt cọc lần đầu, đã giảm lúc cọc','ra hoá đơn không giảm nữa']],op:KH27},
{id:'ct2',no:2,g:'ngay',n:'Khách Mới TP.HCM',amt:'50K',per:'mỗi bill hoặc mỗi chỉ',who:['moi'],at:['mn'],win:[['2027-01-01','2027-02-28']],
 sum:'Có 0 hoặc 1 bill, lấy mức cao hơn trong hai mức',
 ai:'Khách có 0 hoặc 1 bill trên toàn hệ thống, tính từ 01/01/2026 đến ngày mua.',
 gi:'Đơn bán ngay hoặc phiếu cọc tích trữ, giá trị trên 100.000đ.',
 dau:'Cửa hàng miền Nam.',
 muc:'Lấy mức cao hơn: 50.000đ mỗi bill (tất cả nhóm hàng) hoặc 50.000đ mỗi chỉ (vàng tích luỹ, KGBG), không giới hạn số chỉ.',
 gh:'1 bill mỗi khách mỗi ngày. Chỉ dùng một trong hai chương trình CT1 và CT2.',
 no_:[VIPX,'Hoá đơn của đơn đã được giảm lúc đặt cọc'],kt:'Nhẫn tròn trơn 24K và vàng miếng SJC không tính theo chỉ, chỉ được 50.000đ mỗi bill.',cong:ALONE,
 kl:KL,warn:'Bill có cả vàng tích luỹ và trang sức chỉ lấy một mức cao hơn, không cộng thêm 50K/bill. Đơn cọc cũng được giảm. Đã giảm ở đơn cọc thì không giảm lại khi ra hoá đơn.',
 vd:[['Mua 3 chỉ','150.000đ'],['Mua 0,5 chỉ, hoặc mua trang sức 24K hay vàng tây','50.000đ']],op:KH27},
{id:'ct3',no:3,g:'ngay',n:'Khách Quen mua ngay',amt:'50K',per:'mỗi chỉ',who:['quen'],at:['mb','mn','so'],win:[['2027-01-01','2027-02-28']],
 sum:'Có 2, 3 hoặc 4 bill, mua vàng tích luỹ hoặc KGBG',
 ai:'Khách có 2, 3 hoặc 4 bill trên toàn hệ thống, tính từ 01/01/2026 đến ngày mua.',
 gi:'Vàng tích luỹ và KGBG, từ 0,1 chỉ. Đơn bán ngay hoặc đặt trước.',
 dau:'Tất cả cửa hàng và kênh Socom.',
 muc:'50.000đ mỗi chỉ, tức 5.000đ cho 0,1 chỉ. Không giới hạn số chỉ.',gh:'1 bill mỗi khách mỗi ngày.',
 kl:KL,no_:[VIPX,KHONGTL,'Trang sức 24K và trang sức vàng tây'],cong:ALONE,vd:[['Có 3 bill, mua 0,5 chỉ','25.000đ'],['Có 3 bill, mua 5 chỉ','250.000đ']],op:KH27},
{id:'ct4',no:4,g:'ngay',n:'Khách Thân mua ngay',amt:'100K',per:'mỗi chỉ',who:['than'],at:['mb','mn','so'],win:[['2027-01-01','2027-02-28']],
 sum:'Có từ 5 bill, mua vàng tích luỹ hoặc KGBG',
 ai:'Khách có từ 5 bill trên toàn hệ thống, tính từ 01/01/2026 đến ngày mua.',
 gi:'Vàng tích luỹ và KGBG, từ 0,1 chỉ. Đơn bán ngay hoặc đặt trước.',
 dau:'Tất cả cửa hàng và kênh Socom.',
 muc:'100.000đ mỗi chỉ, tức 10.000đ cho 0,1 chỉ. Không giới hạn số chỉ.',gh:'1 bill mỗi khách mỗi ngày.',
 kl:KL,no_:[VIPX,KHONGTL,'Trang sức 24K và trang sức vàng tây'],cong:ALONE,vd:[['Có 6 bill, mua 3 chỉ','300.000đ']],op:KH27},
{id:'ct5',no:5,g:'pre',n:'Pre-order Tết Thần Tài',amt:'100K',per:'mỗi bill',who:['all'],at:['mb','mn','web','so'],win:[['2026-12-31','2027-01-18'],['2027-02-06','2027-02-10']],
 sum:'Chỉ áp dụng cho đơn cọc các mẫu Tết Thần Tài',
 ai:'Mọi khách. Khách VIP có mã riêng dùng CT12 (150.000đ) vì mức cao hơn.',gi:'Đơn cọc các sản phẩm trong danh sách pre-order Tết Thần Tài 2027, khách thanh toán đủ.',
 dau:'Cửa hàng, website và Socom, theo từng đợt (đợt tại cửa hàng đóng 18/01). 06–10/02: chỉ mở trên website, cửa hàng khoá.',
 muc:'100.000đ mỗi bill, đặt 1 chỉ hay 5 chỉ đều như nhau. Giữ giá lúc khách trả tiền.',gh:'Không giới hạn số lần.',
 han:'Khung chung của CT5: 01–28/01 và 06–10/02 (chỉ website). Trong khung đó, nhận đặt theo từng đợt của Marketing: Ngũ Phúc Vô Sự 31/12–18/01. Dương Dương Cát Lộc và Tứ Phương Tụ Lộc nhận đặt 08–18/01. Đợt Tết 06–10/02 chỉ có Tứ Phương Tụ Lộc, trên website.',
 no_:['Tứ Phương Tụ Lộc KGB Collection','Đơn mua ngay'],cong:'Không cộng KHACH27. Phiếu cọc pre-order máy vẫn nhận KHACH27, mỗi bill chỉ lấy một mức cao nhất: bấm Kiểm tra cả hai mã để so. Quy tắc này đang chờ Marketing chốt chính thức. Vẫn nhận thêm thếp lì xì (CT10) và hộp đựng (CT11).',
 warn:'Khách đặt cả vàng và trang sức thì tách hai đơn: một đơn cọc tích trữ và một đơn chế tác cho trang sức. Trang sức ngoài danh sách pre-order tách thêm đơn riêng để dễ kiểm kê. Giá trang sức pre-order trên phiếu chế tác đang theo công thức cũ, phần giá và mã do Phòng Cung ứng phụ trách.',
 vd:[['Pre-order 1 chỉ','100.000đ'],['Pre-order 5 chỉ','100.000đ'],['Khách Thân mua ngay 2 chỉ có sẵn, để so sánh','200.000đ (CT4)']],
 op:{ct:'Tet_2027',ten:'Tet_2027 – Đặt trước Tết Thần Tài T1-T2/2027',ma:'TET2027',tien:'100.000',kq:'CT5 - Đặt trước Tết Thần Tài'},don:['tt','ts']},
{id:'ct6',no:6,g:'ngay',n:'KGBG cá nhân hoá',amt:'150K',per:'mỗi sản phẩm',who:['all'],at:['mb','mn','web','so'],win:[['2027-01-01','2027-02-28']],
 sum:'2 mẫu 1 chỉ: Long Phụng và Khai Sinh',
 ai:'Mọi khách.',gi:'Hai mẫu loại 1 chỉ dưới đây. Có hàng khác trong đơn thì tách bill.',
 sku:[['Vàng Một Đời Chung Đôi - Long Phụng (CN)','QTMVV49KD0-608001-001'],['Vàng Phúc Bảo Đầu Đời - Khai Sinh (CN)','QTMVV49KD0-608008-001']],
 dau:'Tất cả cửa hàng, website và Socom.',muc:'150.000đ mỗi sản phẩm, tính theo số sản phẩm.',gh:'Không giới hạn số lần.',
 no_:['Sản phẩm khác trong cùng bill'],cong:'Không áp dụng cùng CTKM khác.',
 vd:[['2 Long Phụng','300.000đ'],['1 Long Phụng và 1 Khai Sinh','300.000đ']],
 copy:[['Chọn CTKM','KGBG_canhan_hoa']],ghi:'Khuyến mãi cài sẵn trên Odoo, <b>không nhập mã</b> ở voucher hệ thống ngoài.',
 hd:[{h:'Các bước',s:['Lập đơn chỉ có 2 mẫu này. Có hàng khác thì tách bill','Ở màn chọn chương trình khuyến mãi, chọn <b>KGBG_canhan_hoa</b> rồi xác nhận','Đối chiếu tiền giảm: 150.000đ mỗi sản phẩm']}]},
{id:'ct7',no:7,g:'voucher',n:'Voucher bán thêm tại cửa hàng',amt:'50K',per:'cho bill mua thêm',who:['all'],at:['mb','mn'],win:[['2027-01-10','2027-02-28']],
 sum:'Khách ra nhận hàng pre-order, mua thêm từ 1,5 triệu',
 ai:'Khách pre-order Tết Thần Tài ra cửa hàng nhận hàng.',gi:'Tổng các món mua thêm trên đơn từ 1.500.000đ, dùng ngay lúc nhận hàng hoặc từ ngày hôm sau.',
 dau:'Toàn hệ thống cửa hàng.',muc:'50.000đ.',gh:'Mỗi khách được 1 voucher, dùng 1 lần.',
 han:'Phát từ 10/01 đến khi hết đơn pre-order chờ nhận. Dùng đến hết 28/02/2027.',
 no_:['Bill mua thêm dưới 1.500.000đ','Đơn giao tận nhà, khách không ra cửa hàng nhận'],cong:'Không cộng với KHACH27. Khách có cả hai thì trên Odoo bấm Kiểm tra từng mã để so tiền giảm, rồi chọn mức cao hơn. Mã chưa dùng vẫn giữ cho lần sau.',
 warn:'Mã gửi qua Zalo ZNS vài phút sau khi cửa hàng ấn Xuất kho/Xuất HDDT ở phiếu trả hàng. Chưa ấn thì khách chưa có mã.',
 vd:[['Khách Thân nhận hàng, mua thêm 0,3 chỉ','50.000đ thay vì 30.000đ']],
 op:{ct:'Nhanhang_Tet',ten:'Nhanhang_Tet',go:'Nhanhang',dong:'CT7 - Voucher khi nhận hàng',rieng:'mã PRE50… của khách'},vcNote:'Mã voucher: khách mở Zalo đọc mã <b>PRE50</b> và 7 ký tự. Mã gắn với SĐT của khách, đơn phải đúng SĐT đó.'},
{id:'ct8',no:8,g:'voucher',n:'Voucher App Sổ Vàng',amt:'100K',per:'cho bill lần sau',who:['all'],at:['mb','mn','web'],win:[['2027-01-20','2027-03-31']],
 sum:'Khách đăng ký App lần đầu, 20/01–28/02',
 ai:'Khách đăng ký App Sổ Vàng lần đầu, từ 20/01 đến 28/02/2027.',gi:'Bill của lần mua sau.',dau:'Đăng ký trên App, dùng ở cửa hàng và website.',
 muc:'100.000đ, kèm mã The Coffee House ngẫu nhiên.',gh:'Mỗi khách 1 lần.',han:'Dùng đến 31/03/2027 (dự kiến).',
 no_:['Khách đã từng đăng ký App'],cong:ALONE,cho:1,pend:CHOCAI,
 vd:[['Đăng ký 25/01, bill kế tiếp','100.000đ nếu là mức cao nhất']]},
{id:'ct9',no:9,g:'voucher',n:'Voucher tháng 3',amt:'80K',per:'mỗi chỉ',who:['all'],at:['mb','mn','web'],win:[['2027-03-01','2027-03-31']],
 sum:'Khách có bill tháng 1 hoặc tháng 2/2027, mua Kim Gia Bảo tích luỹ',
 ai:'Khách có bill trong khoảng 01/01–28/02/2027.',gi:'Một bill trong tháng 3, chỉ tính sản phẩm Kim Gia Bảo tích luỹ.',dau:'Toàn hệ thống cửa hàng và website.',
 muc:'80.000đ mỗi chỉ, không giới hạn số chỉ.',gh:'Dùng một lần duy nhất.',han:'Đến 31/03/2027.',
 no_:['Kim Gia Bảo Gift (KGBG)','Trang sức 24K và trang sức vàng tây'],cong:ALONE,cho:1,pend:CHOCAI,vd:[['Tháng 3 mua 2 chỉ Kim Gia Bảo tích luỹ','160.000đ']]},
{id:'ct10',no:10,g:'qua',n:'01 thếp lì xì',amt:'Lì xì',per:'mỗi bill',who:['all'],at:['mb','mn'],win:[['2027-01-10','2027-02-10']],
 sum:'Tặng khi khách nhận hàng pre-order Tết Thần Tài',
 ai:'Khách pre-order Tết Thần Tài, ra cửa hàng nhận hàng.',
 gi:'Mỗi bill pre-order nhận 1 thếp lì xì, không phân biệt món lẻ hay đủ bộ.',
 dau:'Tại cửa hàng, lúc khách nhận hàng.',muc:'1 thếp lì xì mỗi bill, giá 0đ.',gh:'Dừng khi hết quà.',no_:[],
 cong:'Cộng được với CT5, CT12 và hộp đựng (CT11).',vd:[['Khách nhận hàng một bill','1 thếp lì xì']],
 cho:1,pend:CHOCAI},
{id:'ct11',no:11,g:'qua',n:'Hộp đựng bộ tứ phương',amt:'Hộp',per:'mỗi bộ đủ 4 món',who:['all'],at:['mb','mn','web'],win:[['2027-01-08','']],
 sum:'Đủ 4 món Tứ Phương Tụ Lộc trong một đơn',
 ai:'Mọi khách.',gi:'Đủ bốn món Tứ Phương Tụ Lộc trong một đơn: Thanh Long, Bạch Hổ, Chu Tước, Huyền Vũ. Áp dụng cho đơn đặt trước.',
 sku:[['Hộp đựng bộ tứ phương','BBH8K0KKD0-612030']],dau:'Toàn hệ thống cửa hàng, website.',muc:'1 hộp mỗi bộ, giá 0đ.',gh:'Dừng khi hết quà.',
 han:'Từ 08/01/2027 đến khi có thông báo mới.',no_:['Tứ Phương Tụ Lộc KGB Collection'],cong:'Cộng được với CT5, CT12 và thếp lì xì (CT10).',
 vd:[['Đặt đủ Thanh Long, Bạch Hổ, Chu Tước, Huyền Vũ','thêm 1 hộp']],
 cho:1,pend:CHOCAI},
{id:'ct12',no:12,g:'pre',n:'Tết Thần Tài cho khách VIP',amt:'150K',per:'mỗi bill',who:['vip'],at:['mb','mn','web','so'],win:[['2026-12-31','2027-02-28']],
 sum:'Khách VIP pre-order hoặc mua trực tiếp mẫu Tết Thần Tài',
 ai:'Khách VIP được Marketing gửi mã riêng qua Zalo. Đơn phải đúng SĐT của khách.',gi:'Đơn có ít nhất 1 món thuộc Bộ sưu tập Tết Thần Tài 2027 (dòng hàng có giá), bán ngay hoặc đặt trước đều được. Không cần mua đủ bộ mini charm.',
 dau:'Tất cả cửa hàng, website và Socom. Pre-order 06–10/02 chỉ mở trên website.',muc:'150.000đ mỗi bill. Giữ giá lúc khách trả tiền.',gh:'Một mã dùng được cho nhiều bill.',
 han:'Pre-order: 31/12–18/01 và 06–10/02, theo từng đợt. Mua trực tiếp: đến hết 28/02/2027.',
 no_:['Tứ Phương Tụ Lộc KGB Collection'],cong:'Thay cho mức mua ngay, không cộng với CTKM khác. Vẫn nhận thêm thếp lì xì (CT10) và hộp đựng (CT11).',
 warn:'Khách VIP không dùng KHACH27 (CT1 đến CT4). Trang sức vẫn tách đơn: một đơn cọc tích trữ và một đơn chế tác riêng.',
 vcNote:'Mã voucher: khách mở Zalo đọc <b>mã riêng</b> (dạng BTMH…). Mã gắn với SĐT, sai SĐT sẽ bị từ chối.',
 vd:[['Khách VIP pre-order','150.000đ'],['Khách VIP mua trực tiếp mẫu Tết có sẵn','150.000đ']],
 op:{ct:'Tet_VIP_2027',ten:'Tet_VIP_2027 – Voucher khách VIP T1-T2/2027',rieng:'mã riêng BTMH… của khách',tien:'150.000'},don:['tt','ts','ban']},
{id:'ct13',no:13,g:'ngay',n:'Sale trang sức theo danh mục',amt:'Sale',per:'mức riêng từng món',mx:['Sale','theo món'],who:['all'],at:['mb','mn','web','so'],win:[['2027-01-01','2027-02-15']],
 sum:'Món có trong danh mục của Marketing, nhập SALET1',
 ai:'Mọi khách. Thể lệ không giới hạn nhóm khách.',gi:'Đơn có món thuộc danh mục sale. Xét theo từng sản phẩm (serial), không phải cả mẫu.',
 dau:'Thể lệ không ghi riêng cửa hàng hay kênh. Đơn website, Socom: hỏi Marketing trước khi báo khách.',
 muc:'Mỗi món có mức riêng: giảm % trên tổng giá trị hoặc % trên tiền công. Đơn nhiều món thì cộng số tiền giảm của từng dòng.',gh:'Thể lệ không ghi giới hạn số lần.',
 han:'Gia hạn từ tháng 12, đến hết 15/02/2027.',
 no_:['Món ngoài danh mục','Mã cũ SALET12, không dùng nữa'],cong:ALONE,
 warn:'Nhập mã mới <b>SALET1</b>. Mã cũ SALET12 không dùng nữa.',
 kt:'Danh sách và mức giảm theo thông báo của Marketing trên 1Office. Cửa hàng trưởng không vào được link thì hỏi ASM.',
 vd:[['Đơn 2 món đều trong danh mục','cộng số giảm của 2 dòng'],['Đơn không có món nào trong danh mục','máy báo chưa có sản phẩm thuộc chương trình']],
 op:{ct:'SALE_DANH_MUC_T1_2027',ten:'SALE_DANH_MUC_T1_2027',ma:'SALET1'}},
{id:'ct14',no:14,g:'ngay',n:'Đồng giá 3 triệu tiền công trang sức 24K',amt:'Công 3tr',per:'tối đa mỗi sản phẩm',mx:['Công','tối đa 3 triệu'],who:['all'],at:['mb','mn','web','so'],win:[['2027-01-01','2027-02-15']],
 sum:'Trang sức 24K có tiền công trên 3 triệu, khách chỉ trả 3 triệu tiền công',
 ai:'Mọi khách. Thể lệ không giới hạn nhóm khách.',gi:'Trang sức vàng 24K có tiền công bán niêm yết trên 3.000.000đ mỗi sản phẩm, kể cả sản phẩm gắn đá.',
 dau:'Thể lệ không ghi riêng cửa hàng hay kênh. Đơn website, Socom: hỏi Marketing trước khi báo khách.',
 muc:'Số tiền giảm = tiền công bán niêm yết − 3.000.000đ, tính theo từng sản phẩm.',gh:'Thể lệ không ghi giới hạn số lần.',
 han:'Gia hạn, đến hết 15/02/2027.',
 no_:['Sản phẩm có tiền công từ 3.000.000đ trở xuống','Trang sức vàng tây'],cong:ALONE,
 vd:[['Tiền công niêm yết 4.500.000đ','1.500.000đ'],['Tiền công niêm yết 2.800.000đ','không giảm']],
 op:{ct:'Ưu đãi tiền công TS 24K – tiền công trên 3.000.000đ/sản phẩm chỉ trả 3.000.000đ',ten:'Ưu đãi tiền công TS 24K – tiền công trên 3.000.000đ/sản phẩm chỉ trả 3.000.000đ',go:'Ưu đãi tiền công',ma:'TC24K3TR'}},
{id:'ct15',no:15,g:'voucher',n:'Đối tác The Coffee House',amt:'TCH',per:'chờ thể lệ',who:['all'],at:[],win:[],sum:'Mới có tên chương trình, chờ thể lệ',ai:'',gi:'',dau:'',muc:'',no_:[],vd:[],cho:1,trong:1,pend:'Marketing mới đưa tên chương trình, chưa có mức ưu đãi, điều kiện và thời gian. Chưa tư vấn cho khách.'}];
// Đợt pre-order
const BST=[
{id:'vs',n:'Ngũ Phúc Vô Sự',open:'2026-12-31',close:'2027-01-18',at:'Cửa hàng và website',hen:'Từ 10/01. Trang sức từ 24/01',ve:'10/01, 17/01, 24/01, 31/01',q:'Khi đợt đã quá 200 sản phẩm: hẹn khách 17/01'},
{id:'dd',n:'Dương Dương Cát Lộc',open:'2027-01-08',close:'2027-01-18',at:'Cửa hàng và website',hen:'Từ 15/01. Trang sức từ 23/01',ve:'về dần 12–22/01',q:'Khi đợt đã quá 200 sản phẩm: hẹn khách 22/01'},
{id:'tp',n:'Tứ Phương Tụ Lộc',open:'2027-01-08',close:'2027-01-18',at:'Cửa hàng và website',hen:'Miếng 0,1 chỉ từ 18/01. Charm từ 23/01',ve:'18/01 và 23/01, bán tại cửa hàng từ 25/01',q:'Đợt Tết 06–10/02: chỉ website, nhận hàng từ 15/02'}];
// [bst, tên, quy cách, [[nhãn,mã]], hẹn nhận, hàng dự kiến về, ghi chú]
const SP=[
['vs','Vô Sự Bài','Miếng vàng 24K, 1 chỉ',[['','QTMVV49KD0-612005-001']],'2027-01-10','2027-01-10','Có thể muộn tới 17/01'],
['vs','Vô Sự Khánh','Móc treo xe, 0,1 chỉ',[['','QTMVV49KD0-611011-001']],'2027-01-10','2027-01-05',''],
['vs','Charm Vô Sự và Mặt dây Vô Sự','Vàng 10K. Charm 0,4 chỉ, mặt dây 0,7 chỉ',[['Charm','BTCHV10KD0-612001'],['Mặt dây','BTMAV10KD0-612001']],'2027-01-24','2027-01-24','',1],
['vs','Mini charm Vô Sự','Vàng 10K, 0,4 chỉ, 5 mẫu',[['Khang Ninh','BTCHV10KD0-612002'],['Bảo Bối','BTCHV10KD0-612003'],['Duyên Viên','BTCHV10KD0-612004'],['Hưng Nghiệp','BTCHV10KD0-612005'],['Gia An','BTCHV10KD0-612006']],'2027-01-24','2027-01-24','',1],
['dd','Kim Môn Đón Lộc','Đồng vàng 1 chỉ, Thần Tài',[['','QTDVV49KD0-611002-001']],'2027-01-15','2027-01-10','Có thể muộn tới 22/01'],
['dd','Kim Dương Bảo Lộc','Đồng vàng 1 chỉ, Dê',[['','QTDVV49KD0-611001-001']],'2027-01-15','2027-01-10','Có thể muộn tới 22/01'],
['dd','Kim Tài Phát Lộc','Thẻ vàng 0,3 chỉ, Thần Tài',[['','QTMVV49KD0-611004-001']],'2027-01-15','2027-01-21',''],
['dd','Kiến Lộc Trường Tồn','Thẻ vàng 0,3 chỉ, ba con dê',[['','QTMVV49KD0-611003-001']],'2027-01-15','2027-01-21',''],
['dd','Vạn Lộc Khai Hoa','Thẻ vàng 0,3 chỉ, túi tiền',[['','QTMVV49KD0-611005-001']],'2027-01-15','2027-01-21',''],
['dd','Lì xì Thần Tài Chiêu Lộc','0,1 chỉ',[['','QTMVV49KD0-611007-001']],'2027-01-15','2027-01-12',''],
['dd','Lì xì Kim Dương Khai Lộc','0,1 chỉ',[['','QTMVV49KD0-611006-001']],'2027-01-15','2027-01-12',''],
['dd','Lì xì Tiểu Dương Khai Xuân','0,05 chỉ',[['','QTMVV49KD0-611008-001']],'2027-01-15','2027-01-17',''],
['dd','Thần Tài Khai Vận','Móc túi 0,01 gram',[['','QTMVV49KD0-611010-001']],'2027-01-15','2027-01-16','Giá cố định, không mua lại'],
['dd','Hồng Dương Phú Quý','Móc túi 0,01 gram',[['','QTMVV49KD0-611009-001']],'2027-01-15','2027-01-16','Giá cố định, không mua lại'],
['dd','Dương Dương Đại Cát','Dán điện thoại 0,05 chỉ',[['','QTMVV49KD0-611002-001']],'2027-01-15','2027-01-17',''],
['dd','Charm 24K Dê, Thần Tài','Khoảng 0,3 chỉ',[['Dê Xỏ','24CHV49KD0-612007'],['Dê Treo','24CHV49KD0-612010'],['Thần Tài','24CHV49KD0-612008']],'2027-01-23','2027-01-23','',1],
['tp','Tứ Phương Tụ Lộc, bộ 4 miếng','4 miếng 0,1 chỉ',[['Thanh Long','QTMVV49KD0-612007'],['Bạch Hổ','QTMVV49KD0-612008'],['Chu Tước','QTMVV49KD0-612006'],['Huyền Vũ','QTMVV49KD0-612009']],'2027-01-18','2027-01-18',''],
['tp','Charm 24K tứ tượng','Khoảng 0,3 chỉ, 4 mẫu',[['Thanh Long','24CHV49KD0-612003'],['Bạch Hổ','24CHV49KD0-612006'],['Chu Tước','24CHV49KD0-612004'],['Huyền Vũ','24CHV49KD0-612005']],'2027-01-23','2027-01-23','',1]];
// Tình trạng mã trên Odoo theo bảng ngày 01/01/2027: 0 = chưa dùng được, 1 = có tồn, 2 = chưa nhập kho
const KHO={'QTMVV49KD0-611002-001':0,'QTMVV49KD0-611005-001':0,'QTMVV49KD0-611009-001':0,'QTMVV49KD0-611010-001':0,'QTMVV49KD0-611011-001':1,'QTMVV49KD0-611003-001':1,'QTMVV49KD0-611004-001':1,'QTMVV49KD0-611006-001':1,'QTMVV49KD0-611007-001':1,'QTMVV49KD0-611008-001':1,'QTMVV49KD0-612005-001':2,'QTDVV49KD0-611001-001':2,'QTDVV49KD0-611002-001':2};
const NOPRE=[['Tứ Phương Tụ Lộc KGB Collection','Không giảm pre-order, không tặng hộp. Có sẵn hàng thì mua ngay vẫn được giảm.'],['Trang sức Thần Tài 24K','Hàng dự kiến về 02/02'],['Tượng 24K, nhẫn kim tiền 24K và 10K, set kim tiền 10K','Hàng dự kiến về 09/01']];
const RULES=['Mỗi bill chỉ nhận <b>một mức giảm cao nhất</b>, không cộng chương trình, voucher hay ưu đãi hạng thẻ. Thếp lì xì và hộp đựng được tặng thêm.','<b>Hệ thống tự xếp nhóm khách</b> theo SĐT, đếm bill từ 01/01/2026 đến lúc mua, không tính bill năm 2025. Chỉ nhập KHACH27, không phải chọn mức, nên đơn phải có <b>đúng SĐT</b>.','Mua nhiều loại hàng thì <b>tách bill</b>: pre-order lấy CT5 (khách VIP lấy CT12), KGBG cá nhân hoá lấy CT6, món sale lấy CT13, trang sức 24K tiền công trên 3 triệu lấy CT14, còn lại theo nhóm khách.','CT1 đến CT4: <b>1 bill mỗi khách mỗi ngày</b>. Khách Mới chỉ được CT1 hoặc CT2, theo cửa hàng bán. Đơn đã giảm lúc đặt cọc thì <b>không giảm lại khi ra hoá đơn</b>.','Vàng tích luỹ, KGBG tính theo chỉ, từ 0,1 chỉ. <b>Nhẫn tròn trơn 24K và vàng miếng SJC không tính là vàng tích luỹ.</b>','Đơn đã áp một chương trình thì hệ thống chặn chương trình thứ hai. Muốn đổi, hoặc sửa đơn sau khi áp, thì <b>huỷ voucher rồi áp lại</b>.','Mã riêng (VIP, PRE50…) gắn với SĐT của khách. Mã chưa dùng <b>vẫn còn cho lần sau</b>, miễn còn hạn.','Huỷ đơn, hoàn tiền pre-order: theo quy định công ty.'];
const LOI=[
['KHACH27','Vui lòng nhập mã KHACH27','Để trống ô mã khi chọn KHACH27.','Nhập KHACH27. Khách VIP thì chọn Tet_VIP_2027 và nhập mã riêng.'],
['KHACH27','Mã voucher không đúng hoặc không phải của số điện thoại này. Khách không có mã riêng thì nhập KHACH27','Gõ sai mã, hoặc mã VIP không phải của SĐT trên đơn.','Kiểm tra lại mã và SĐT trên đơn. Khách không có mã riêng thì nhập KHACH27.'],
['KHACH27','Khách đã dùng ưu đãi này cho 1 bill trong hôm nay','Khách đã có 1 bill được giảm CT1 đến CT4 trong ngày.','Bill này không giảm. Nếu bill trước đã bỏ hoặc làm lại thì huỷ voucher ở bill cũ trước để trả lượt.'],
['KHACH27','Khách Quen, Thân cần từ 0,1 chỉ vàng tích luỹ hoặc KGBG','Đơn của khách Quen, Thân không có vàng tích luỹ hay KGBG (nhẫn tròn trơn 24K, SJC không tính), hoặc dòng hàng thiếu khối lượng (chỉ).','Kiểm tra mã hàng và cột Khối lượng (chỉ). Hàng khác không có ưu đãi này cho khách Quen, Thân.'],
['PRE50','Vui lòng nhập mã voucher của khách','Để trống mã khi chọn Nhanhang_Tet.','Hỏi khách mã PRE50… trong tin nhắn.'],
['PRE50','Mã voucher không đúng, không phải của số điện thoại này hoặc đã bị thu hồi','Sai mã PRE50…, SĐT trên đơn khác SĐT nhận mã, hoặc mã đã bị thu hồi.','Kiểm tra mã và SĐT. Vẫn lỗi thì chụp màn hình gửi nhóm hỗ trợ.'],
['PRE50','Voucher nhận hàng cần có món mua thêm từ 1.500.000đ','Tổng các món mua thêm dưới 1.500.000đ.','Thêm món để tổng từ 1.500.000đ, hoặc để khách giữ mã dùng lần sau. Mã chưa bị dùng.'],
['PRE50','Khách đã dùng ưu đãi này rồi','Mã PRE50… đã dùng (mã dùng 1 lần), hoặc đang áp ở đơn khác.','Đơn cũ bỏ hoặc làm lại thì huỷ voucher ở đơn cũ, rồi áp lại.'],
['Mọi mã','Đơn đã áp chương trình khuyến mãi …, mỗi đơn chỉ được giảm giá bởi một CTKM nên không áp thêm mã này','Đơn đã có một chương trình khác.','Chọn 1 mức cao hơn. Muốn đổi thì huỷ voucher đang áp trước.'],
['Pre-order','API không trả về dữ liệu cho SKU','Thêm mã mẫu trang sức vào phiếu cọc tích trữ.','Trang sức (charm, mặt dây, Dê Xỏ, Dê Treo, Thần Tài) phải làm đơn chế tác riêng bằng mã mẫu.'],
['Pre-order','Không tìm thấy mã mẫu','Để mã đuôi -001 trong phiếu chế tác.','Hàng mã -001 làm phiếu cọc tích trữ. Trang sức thì dùng mã mẫu, bỏ đuôi -001.'],
['Pre-order','Đơn chưa có sản phẩm nào thuộc Bộ sưu tập Tết Thần Tài 2027','Đơn chế tác không tích Giữ đơn giá/chỉ nên phiếu cọc chỉ có dòng [SPCTDC], hoặc đơn không có mẫu Tết.','Làm lại đơn chế tác, tích Giữ đơn giá/chỉ, chọn sản phẩm trong danh sách.'],
['SALET1','Đơn chưa có sản phẩm thuộc chương trình','Không món nào trên đơn nằm trong danh mục sale.','Kiểm tra lại serial trên đơn với danh mục của Marketing. Món ngoài danh mục không giảm theo CT13, xét chương trình khác cho bill này.']];
const HUY=['Trên Odoo máy tính, mở tab <b>Voucher hệ thống ngoài</b>, bấm <b>Hủy voucher</b>','Odoo hỏi có hoàn voucher và gỡ tiền giảm khỏi phiếu không: bấm <b>Ok</b>','Dòng voucher chuyển sang <b>Đã hoàn</b>, tiền giảm được gỡ, lượt của khách được trả lại','Sửa đơn xong thì áp mã lại từ đầu'];
const FAQ=[
['Hệ thống không áp được mã thì làm gì?','Không hứa với khách. Tra câu báo lỗi ở mục Odoo. Chưa xử lý được thì chụp màn hình lỗi, ghi SĐT khách, gửi nhóm hỗ trợ để hỏi Marketing. Mọi ngoại lệ do Marketing quyết định.'],
['Nhẫn tròn trơn và vàng miếng SJC có được giảm không?','Hai loại này không tính là vàng tích luỹ. Khách mua lần đầu, lần hai vẫn được 50.000đ mỗi bill. Khách Quen, khách Thân không được mức giảm theo chỉ.'],
['Báo giá trang sức 24K và vàng tây khác nhau thế nào?','Trang sức 24K: tiền vàng (số chỉ × giá vàng thời điểm mua) cộng tiền công. Khuyến mãi trang sức 24K thường giảm vào tiền công. Trang sức vàng tây: giá trọn gói cả sản phẩm, không tách tiền vàng và tiền công.'],
['Trang sức đang được giảm gì?','Có ba mức, mỗi bill chỉ lấy một mức cao nhất. Món trong danh mục sale: giảm theo từng món (CT13, mã SALET1). Trang sức 24K có tiền công trên 3.000.000đ: khách chỉ trả 3.000.000đ tiền công (CT14, mã TC24K3TR). Khách Mới: 50.000đ mỗi bill (CT1, CT2). CT13 và CT14 đến hết 15/02.'],
['Khách đặt cọc đã được giảm, lúc lấy hàng có giảm nữa không?','Không. Đơn đã giảm lúc đặt cọc thì không giảm tiếp khi ra hoá đơn. Báo rõ với khách ngay lúc nhận cọc.'],
['Làm sao biết khách là Mới, Quen hay Thân?','Nhập số điện thoại khách, hệ thống tự nhận nhóm theo số bill từ 01/01/2026: 0–1 bill là Mới, 2–4 bill là Quen, từ 5 bill là Thân.'],
['Khách vừa mua xong thì bao lâu lên nhóm mới?','Số bill cập nhật sau khi hoàn thành đơn, khoảng 10–15 phút.'],
['Khách mới mua bill 1, bill 2, bill 3 thì hưởng gì?','Bill 1 và bill 2 vẫn hưởng mức Khách Mới (CT1 hoặc CT2). Đến bill 3, khách đã có 2 bill nên chuyển sang Khách Quen (CT3). Đến bill 6, khách đã có 5 bill nên chuyển sang Khách Thân (CT4).'],
['Khách mua bill 1 online, bill 2 ra cửa hàng có nhận ra không?','Có. Online và cửa hàng dùng chung hệ thống, đếm bill theo số điện thoại.'],
['Khách pre-order có được cộng mức Mới, Quen, Thân không?','Không cộng. Mỗi bill chỉ lấy một mức cao nhất: 100.000đ của CT5 (khách VIP 150.000đ của CT12), hoặc KHACH27 nếu cao hơn. Trên phiếu cọc, bấm Kiểm tra từng mã để so trước khi áp. Quy tắc này đang chờ Marketing chốt chính thức. Khách vẫn nhận thếp lì xì khi ra cửa hàng nhận hàng.'],
['Khách VIP được hưởng gì?','Mẫu Tết Thần Tài: 150.000đ mỗi bill (CT12) từ 31/12 đến 28/02, cả pre-order lẫn mua trực tiếp. KGBG cá nhân hoá vẫn được 150.000đ mỗi sản phẩm (CT6). Khách VIP có mã riêng không dùng KHACH27 (CT1 đến CT4).'],
['Khách có nhiều đơn pre-order thì được mấy voucher 50K?','1 voucher. Mỗi khách chỉ được 1 lần dù có nhiều đơn pre-order, dùng cho bill mua thêm từ 1.500.000đ.'],
['Khách nên đặt trước hay mua ngay?','Đặt trước giảm 100.000đ mỗi bill, không tính theo chỉ. Nếu mẫu có sẵn, mua ngay lợi hơn khi khách Thân lấy trên 1 chỉ, khách Quen lấy trên 2 chỉ, hoặc khách mua lần đầu, lần hai tại TP.HCM lấy trên 2 chỉ. Đặt trước và mua ngay là hai bill riêng.'],
['Khách chỉ mua trong năm 2025 thì tính nhóm nào?','Hệ thống vẫn hiện nhóm Khách Mới và giảm theo mức đó, nhưng chào như khách cũ. Không gọi khách là “khách mới”.'],
['Khách trả bằng tiền mặt được không?','Từ 20 triệu đồng một ngày, khách phải trả qua ngân hàng. Chỉ nhận vào tài khoản công ty, không nhận qua tài khoản cá nhân.'],
['Đặt trước có kịp trước Tết không?','Hàng đợt Vô Sự dự kiến về từ 10 đến 31/01, Mùng 1 Tết là 06/02. Ngày nhận của khách ghi trong tin xác nhận, không hứa sớm hơn lịch.'],
['Pre-order trên website bao lâu nhận được hàng?','Khoảng 10–15 ngày từ khi đặt hàng thành công. Hà Nội và TP.HCM ra cửa hàng nhận, tỉnh khác giao tận nhà.'],
['Sau ngày 18/01 khách còn pre-order được không?','Không, trừ khi Marketing mở thêm đợt. 01–28/01 là khung chung của CT5, còn nhận đặt theo từng đợt: theo bảng hiện tại, cả ba bộ sưu tập đóng hết ngày 18/01. Từ 19/01, mẫu nào có sẵn thì bán theo mức mua ngay. Riêng Tứ Phương Tụ Lộc mở thêm 06–10/02, chỉ trên website, nhận hàng từ 15/02.']];
// Lịch chạy: [nhóm, [[tên, chương trình mở khi chạm, màu, [[từ, đến, chữ trên thanh, nhạt?]]]]]
const CAL=[
['Mua ngay',[['CT1. Khách Mới miền Bắc, website','ct1','ngay',[['2027-01-01','2027-02-28','01/01–28/02']]],['CT2. Khách Mới TP.HCM','ct2','ngay',[['2027-01-01','2027-02-28','01/01–28/02']]],['CT3. Khách Quen','ct3','ngay',[['2027-01-01','2027-02-28','01/01–28/02']]],['CT4. Khách Thân','ct4','ngay',[['2027-01-01','2027-02-28','01/01–28/02']]],['CT6. KGBG cá nhân hoá','ct6','ngay',[['2027-01-01','2027-02-28','01/01–28/02']]],['CT13. Sale theo danh mục','ct13','ngay',[['2027-01-01','2027-02-15','01/01–15/02']]],['CT14. Tiền công 24K','ct14','ngay',[['2027-01-01','2027-02-15','01/01–15/02']]]]],
['Pre-order Tết Thần Tài',[['CT5. Khung chung','ct5','pre',[['2027-01-01','2027-01-28','Khung chung 01–28/01',1],['2027-02-06','2027-02-10','06–10/02, chỉ website',1]]],['Đợt Ngũ Phúc Vô Sự','ct5','pre',[['2026-12-31','2027-01-18','31/12–18/01']]],['Đợt Dương Dương Cát Lộc','ct5','pre',[['2027-01-08','2027-01-18','08–18/01']]],['Đợt Tứ Phương Tụ Lộc','ct5','pre',[['2027-01-08','2027-01-18','08–18/01'],['2027-02-06','2027-02-10','06–10/02, chỉ website']]],['CT12. Khách VIP, mẫu Tết','ct12','pre',[['2026-12-31','2027-02-28','31/12–28/02, gồm cả mua trực tiếp']]]]],
['Nhận hàng pre-order',[['Ngũ Phúc Vô Sự','pre-order','nhan',[['2027-01-10','2027-01-31','10–31/01']]],['Dương Dương Cát Lộc','pre-order','nhan',[['2027-01-15','2027-01-22','15–22/01, charm 23/01']]],['Tứ Phương Tụ Lộc','pre-order','nhan',[['2027-01-18','2027-01-23','18–23/01'],['2027-02-15','2027-02-15','15/02, đợt Tết']]]]],
['Voucher và quà',[['CT7. Voucher bán thêm','ct7','voucher',[['2027-01-10','2027-02-28','10/01–28/02']]],['CT8. Voucher App Sổ Vàng','ct8','voucher',[['2027-01-20','2027-02-28','Đăng ký 20/01–28/02'],['2027-03-01','2027-03-31','Chỉ dùng mã, đến 31/03',1]]],['CT9. Voucher tháng 3','ct9','voucher',[['2027-03-01','2027-03-31','01–31/03']]],['CT10. Thếp lì xì','ct10','qua',[['2027-01-10','2027-02-10','10/01–10/02']]],['CT11. Hộp tứ phương','ct11','qua',[['2027-01-08','2027-03-31','Từ 08/01, đến khi có thông báo mới']]]]],
['Mốc Tết',[['Cửa hàng nghỉ Tết','','moc',[['2027-02-05','2027-02-09','05–09/02']]],['Mùng 1 Tết','','moc',[['2027-02-06','2027-02-06','06/02']]],['Vía Thần Tài','','moc',[['2027-02-15','2027-02-15','15/02']]]]]];
// Tư vấn và chốt đơn pre-order. Mục có dấu [..] là chỗ tư vấn viên tự điền.
const TV={
 goi:[['1. Chào','Em gọi từ Bảo Tín Mạnh Hải, cửa hàng [tên]. Mình vừa quan tâm [sản phẩm], mình tiện nghe vài phút không ạ?'],['2. Nhận ra khách','Mình từng mua bên em bằng số khác không ạ?','Chỉ hỏi khi máy chưa có số. Có số rồi thì chào theo nhóm khách.'],['3. Hỏi nhu cầu','Mình mua để biếu, tặng hay giữ? Cần trước ngày nào ạ?','Sau đó mời một mẫu hợp nhất.'],['4. Báo ưu đãi','Đặt trước bộ này mình được giảm 100.000đ và tặng lì xì. Trả đủ hôm nay thì giữ giá hôm nay ạ.'],['5. Chốt','Em lên đơn [mẫu], [số lượng], nhận từ [ngày] tại [nơi]. Em gửi link qua Zalo mình đặt luôn nhé?']],
 chao:[['Chưa mua lần nào','Em giới thiệu mẫu hợp nhất, rồi gửi hình qua Zalo cho mình nhé.'],['Đã mua 1 bill','Cảm ơn mình đã mua vàng bên em. Món lần trước mình có ưng không ạ?'],['Khách Quen, 2–4 bill','Cảm ơn mình đã quay lại. Lần này mình mua giữ hay làm quà Tết ạ?'],['Khách Thân, từ 5 bill','Cảm ơn mình đã gắn bó. Em xem ngay mức tốt nhất cho mình ạ.']],
 dap:[['Ưng mẫu rồi','Em lên đơn cho mình, em gửi link qua Zalo. Mình thanh toán là giữ được giá hôm nay ạ.'],['Để tôi nghĩ thêm','Em gửi mẫu và ngày nhận qua Zalo. Ngày [ngày] em gọi lại được không ạ?'],['Muốn xem tận mắt','Em hẹn mình ở [cửa hàng], [giờ] ngày [ngày] nhé.'],['Chưa có hàng sao trả đủ?','Trả đủ thì bên em giữ giá và giữ món cho mình. Tin xác nhận ghi rõ mẫu, tiền, ngày nhận ạ.'],['Giá lên hay xuống?','Em không dự báo giá được ạ. Đơn đặt trước giữ giá lúc mình thanh toán.'],['Sao chỉ giảm 100.000đ?','Đặt trước giảm theo bill. Mua nhiều chỉ, em xem thêm mẫu có sẵn, có thể lợi hơn ạ.'],['Kịp trước Tết không?','Hàng dự kiến về từ 10 đến 31/01, Tết là 06/02. Ngày của mình ghi trong tin xác nhận ạ.']],
 goiy:[['Biếu cha mẹ hoặc tích trữ','Vô Sự Bài, miếng vàng 1 chỉ'],['Người có xe','Vô Sự Khánh, móc treo xe 0,1 chỉ'],['Đeo hằng ngày','Mặt dây, charm Vô Sự 10K'],['Tích trữ đều hoặc mua một lần','Kim Gia Bảo từ 0,5 chỉ, mời thêm móc treo xe Vô Sự'],['Trang sức dịp Tết','Nhẫn kim tiền từ 09/01, trang sức Thần Tài 24K từ 02/02']],
 chot:['Mẫu và số lượng','Mức giảm, quà, tổng tiền','Ngày và nơi nhận','Tiền vào tài khoản công ty','Khách có tin xác nhận'],
 dung:['Dự báo giá, hứa lời','Hứa ngày nhận sớm hơn lịch','Tạo khan hiếm giả','Nhận tiền qua tài khoản cá nhân','Gọi khách là “khách mới”','Hỏi mật khẩu hay mã OTP của khách'],
 phieu:[['Nhận phiếu, trong 10 phút','Mở bảng chung, ghi tên người phụ trách.'],['Đọc phiếu','Xem sản phẩm, ghi chú. Tra số điện thoại để biết khách đã mua mấy bill. Không hỏi lại điều khách đã nhắn.'],['Gọi khách, trong 30 phút','Nếu khách có hẹn giờ thì gọi đúng giờ hẹn.'],['Ghi kết quả','Đã đặt (kèm mã đơn), hẹn ghé, gọi lại, chưa nghe máy hoặc không mua (ghi lý do).']],
 xuly:[['Khách chưa nghe máy','Nhắn Zalo ngay, gọi lại sau 2 giờ và sáng hôm sau. Tối đa 3 lần.'],['Phiếu đến sau giờ đóng cửa','Gọi trước 10h sáng hôm sau.'],['Khách ghé thẳng cửa hàng','Hỏi số điện thoại, mở phiếu, tư vấn tiếp.'],['Cửa hàng quá tải, hoặc quá 60 phút chưa ai gọi','Báo trưởng ca online chuyển phiếu sang cửa hàng khác.'],['Khách ở tỉnh chưa có cửa hàng','Cửa hàng Hà Nội hoặc TP.HCM gọi từ xa, giao tận nhà. Mức giảm như nhau, xin tên và địa chỉ người nhận.']]};
if(typeof module!=='undefined')module.exports={P,SP,BST};

