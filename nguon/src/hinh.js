// Hình minh hoạ màn hình thao tác, vẽ theo Odoo và app HRM POS. Mã trong hình đổi theo chương trình.
// tiền giảm ví dụ trong hình
const MAU={KHACH27:'50.000',Tet_2027:'100.000',Tet_VIP_2027:'150.000',Nhanhang_Tet:'50.000',SALE_DANH_MUC_T1_2027:'350.000'};
MAU['Ưu đãi tiền công TS 24K – tiền công trên 3.000.000đ/sản phẩm chỉ trả 3.000.000đ']='1.500.000';
const maMau=o=>o.ma||(o.ct==='Nhanhang_Tet'?'PRE50•••••••':'BTMH••••••••');
const hl=(h,n,c='')=>`<span class="hl ${c}${n?'':' no'}">${n?`<em>${n}</em>`:''}${h}</span>`;
const hinh=(ten,loai,ruot)=>`<figure class="fig ${loai}" role="img" aria-label="Hình minh hoạ: ${ten}"><div aria-hidden="true">${ruot}</div><figcaption>Hình minh hoạ${/iền giảm/.test(ruot)?', số tiền là ví dụ':''}</figcaption></figure>`;
const B=(t,x='')=>`<span class="ob ${x}">${t}</span>`;
const odBar=(v,n=1,ph='PBH')=>`<div class="ot"><b>POS</b><span>Đơn hàng</span><span>Sản phẩm</span><span>Báo cáo</span></div><div class="oc2"><i>Mới</i><span><u>${ph==='PBH'?'Đơn hàng':'Phiếu cọc vàng tích trữ'}</u>${ph}/MH001_KBAN/…</span></div><div class="or">${B('Quay lại')}${v==='km'?hl(B('Áp dụng CTKM','p'),'2a'):B('Áp dụng CTKM','p')}${v==='vc'?hl(B('Sử dụng Voucher','p'),n):B('Sử dụng Voucher','p')}${B('Xóa CTKM')}${B('Chuyển thanh toán','p')}</div>`;
const odBox=(t,b,f)=>`<div class="om"><div class="ox"><div class="oh">${t}<s>✕</s></div><div class="obd">${b}</div><div class="of">${f}</div></div></div>`;
const odVc=(ct,ma,kt,kq,nut)=>odBox('Sử dụng Voucher',`<h6>VOUCHER HỆ THỐNG NGOÀI</h6><div class="ol1"><b>Mã chương trình</b>${ct}</div><div class="ol1">${ma}${kt}</div>${kq}`,`${nut}${B('Quay lại voucher nội bộ')}${B('Hủy')}`);
const odTab=(o,tt,nut,n)=>{const m=MAU[o.ct];return`${odBar('')}<div class="otb"><span>Sản phẩm</span><span>Thanh toán</span><span class="on">Voucher hệ thống ngoài</span></div>${hl(`<div class="ov"><p><small>Mã voucher</small>${maMau(o)}</p><p><small>Mã chương trình</small>${o.ct}</p><p><small>Tiền giảm</small>${m}</p><p><small>Trạng thái</small>${tt}</p>${nut?`<p>${nut}</p>`:''}</div>`,n,'bl')}`};
const apKhung=(r)=>`<div class="ap"><div class="as"><span>09:41</span><i></i><span>●●●</span></div><div class="ah">←<b>Chọn chương trình khuyến mãi</b></div>${r}</div>`;
const apNen='<b class="al">Ưu đãi đặc biệt</b><div class="au">Ưu đãi theo hạng khách</div><b class="al">Chương trình khuyến mãi khả dụng</b><p class="ak">Không có chương trình khuyến mãi khả dụng</p>';
const apHop=(ma,ct,nut,ds='')=>apKhung(`${apNen}<div class="am"><div class="ax"><b class="at">Sử dụng Voucher</b><small>Mã voucher</small>${ma}<small>Chương trình voucher hệ thống ngoài</small>${ct}${ds}<span class="ab">Áp dụng voucher</span>${nut}<span class="ab v">Hủy</span></div></div>`);
const fld=(t,c='')=>`<span class="af ${c}">${t}</span>`,ABN='<span class="ab">Áp dụng voucher hệ thống ngoài</span>';
const odDau=(u,so,nut)=>`<div class="ot"><b>POS</b><span>Đơn hàng</span><span>Sản phẩm</span><span>Báo cáo</span></div><div class="oc2"><i>Mới</i><span><u>${u}</u>${so}</span></div><div class="or">${nut}</div>`;
const dongT=(t,v)=>`<p><span>${t}</span>${v}</p>`;
// Hình cho đơn cọc tích trữ và đơn chế tác, theo file hướng dẫn CTKM tháng 1/2027
const hinhDon=(o,l)=>{if(l==='ban')return HINH.may(o);const t=l==='tt'?1:7,cu=HINH.may(o,t,'PCVTT');
 const dau=l==='tt'?[hinh('nút Lập phiếu bán trên phiếu cọc vàng tích trữ','od',odDau('Phiếu cọc vàng tích trữ','New',hl(B('Lập phiếu bán','p'),1)+B('Kiểm tra tồn kho','p')+B('Đổi nhân viên bán'))+`<div class="otb"><span class="on">Sản phẩm</span><span>Thanh toán</span></div><div class="ob2"><p>[QTMVV49KD0-612005<b>-001</b>] Ngũ Phúc Vô Sự 1 chỉ</p>${dongT('Số lượng','1')}</div>`)]
 :[hinh('chọn Hàng sẵn mẫu và Giữ đơn giá/chỉ','od',`<div class="ob2 ld"><b class="t">THÔNG TIN ĐƠN HÀNG</b>${hl(dongT('Loại sản phẩm','<b>Hàng sẵn mẫu</b>'),'1a','bl')}${dongT('Ngày trả dự kiến','…')}${dongT('Cửa hàng trả','…')}${hl(dongT('Giữ đơn giá/chỉ','<i class="cb">✓</i>'),'1b','bl')}</div>`),
  hinh('chọn sản phẩm, hàm lượng, khối lượng','od',`<div class="otb"><span class="on">Sản phẩm</span><span>Ảnh mẫu</span><span>Ghi chú</span></div><div class="ob2">${hl(dongT('Sản phẩm','[BTCHV10KD0-612001] Charm Vô Sự'),2,'bl')}${dongT('SL','1 chiếc')}${hl(dongT('Loại vàng','đúng theo mẫu')+dongT('Khối lượng (chỉ)','đúng theo mẫu'),2,'bl')}</div>`),
  hinh('điền tiền công','od',`<div class="ob2 tien">${hl(dongT('Tiền công (Tạm tính)','<b>1.936.034</b>'),3,'bl')}${dongT('Tổng tiền kim loại (Tạm tính)','2.330.936')}${dongT('Tổng tiền đá (Tạm tính)','0')}${dongT('<b>Thành tiền (tạm tính)</b>','<b class="x">4.266.970</b>')}</div>`).replace('Hình minh hoạ</fig','Hình minh hoạ, số tiền là ví dụ</fig'),
  hinh('điền số tiền đặt cọc','od',`<div class="ob2 tien">${dongT('<b>Thành tiền (tạm tính)</b>','<b class="x">4.266.970</b>')}${hl(dongT('<b>Số tiền đặt cọc</b>','<b>4.266.970</b>'),4,'bl')}</div>`).replace('Hình minh hoạ</fig','Hình minh hoạ, số tiền là ví dụ</fig'),
  hinh('nút Phiếu chế tác','od',odDau('Phiếu chế tác','New',hl(B('Phiếu chế tác','p'),5))),
  hinh('nút Tạo đơn Augges','od',odDau('Phiếu chế tác','PCT/MH001_KBAN/…',B('Hủy')+hl(B('Tạo đơn Augges','p'),6))+`<div class="ob2">${dongT('Trạng thái','Chờ đặt cọc')}</div>`),
  hinh('nút Phiếu đặt cọc','od',`<div class="ot"><b>POS</b><span>Đơn hàng</span><span>Sản phẩm</span></div><div class="or">${hl(B('Phiếu đặt cọc','v'),7)}</div><div class="ob2">${dongT('Trạng thái','Chờ đặt cọc')}${dongT('Loại sản phẩm','Hàng sẵn mẫu')}</div>`)];
 const n=dau.length+6;
 return[...dau,...cu.slice(0,5),hinh('dòng sản phẩm đã có khuyến mãi và Tổng CK','od',`<div class="ob2">${o.kq?hl(dongT('Khuyến mãi áp dụng',o.kq),n,'bl'):''}${hl(dongT('Tổng CK',`<b>${o.tien} đ</b>`),n,'bl')}</div>`)]};
const HINH={
 may:(o,t=0,ph='PBH')=>{const ma=maMau(o),F=t=>`<span class="oi">${t}</span>`,KT=B('Kiểm tra voucher/quà'),AD=B('Áp dụng voucher/quà ngoài','p');return[
  hinh('nút Sử dụng Voucher trên đầu phiếu','od',odBar('vc',1+t,ph)+`<div class="ob2"><b>${ph}/MH001_KBAN/…</b><p><span>Khách hàng</span>Tên khách</p><p><span>Số điện thoại</span>${hl('Đúng SĐT của khách','✓')}</p></div>`),
  hinh('nút Sử dụng voucher hệ thống ngoài','od',odBox('Áp dụng Voucher',`<div class="ol1"><b>Mã Voucher</b>${F('<q>Nhập mã voucher mua hàng</q>')}</div><div class="ol1"><b>Mã promotion</b>${F('<q>Nhập mã khuyến mại</q>')}</div>${hl(B('Sử dụng voucher hệ thống ngoài'),2+t)}`,B('Xác nhận','p')+B('Hủy'))),
  hinh('chọn Mã chương trình '+o.ct,'od',odVc(`<span class="oi dd">${o.go||o.ct}<span class="od2">${hl(o.ct,3+t)}</span></span>`,F('<q>Nhập mã voucher</q>'),KT,'<div style="height:22px"></div>',AD)),
  hinh('nhập mã và bấm Kiểm tra voucher/quà','od',odVc(F(o.ct),hl(F(ma),4+t+'a','gr'),hl(KT,4+t+'b'),'',AD)),
  hinh('khung xanh và nút Áp dụng voucher/quà ngoài','od',odVc(F(o.ct),F(ma),KT,`<div class="ok2">Voucher có thể áp dụng. Tổng tiền giảm: ${MAU[o.ct]}</div>`,hl(AD,5+t))),
  hinh('tab Voucher hệ thống ngoài, trạng thái Đã áp dụng','od',odTab(o,'<mark>Đã áp dụng</mark>',`<u>Hủy voucher</u>`,6))]},
 app:o=>{const ma=maMau(o);return[
  hinh('màn Chọn chương trình khuyến mãi','apw',apKhung(apNen+`<div class="ad"><span class="ab w">Sử dụng Voucher</span><span class="ab">Tự động áp dụng CTKM phù hợp</span></div>`)),
  hinh('nút Sử dụng Voucher','apw',apKhung(apNen+`<div class="ad">${hl('<span class="ab w">Sử dụng Voucher</span>',2,'bl')}<span class="ab mo">Tự động áp dụng CTKM phù hợp</span></div>`)),
  hinh('ô Mã voucher','apw',apHop(hl(fld(ma),3,'bl'),fld('Chọn chương trình','ph'),ABN)),
  hinh('chọn chương trình '+o.ct,'apw',apHop(fld(ma),hl(fld(o.ten+' ▾'),4,'bl'),ABN)),
  hinh('nút Áp dụng voucher hệ thống ngoài','apw',apHop(fld(ma),fld(o.ten+' ▾'),hl(ABN,5,'bl')).replace('<span class="ab">Áp dụng voucher</span>','<span class="ab mo">Áp dụng voucher</span>')),
  hinh('báo Áp dụng voucher thành công','apw',apKhung(`<div class="ag">Áp dụng voucher thành công</div>${apNen}<div class="ad">${hl('<span class="ab">Tiếp tục</span>',6,'bl')}<span class="ab w">Sử dụng Voucher</span></div>`))]},
 huy:o=>[
  hinh('nút Hủy voucher ở tab Voucher hệ thống ngoài','od',odTab(o,'<mark>Đã áp dụng</mark>',hl('<u>Hủy voucher</u>',1),'')),
  hinh('hộp xác nhận hoàn voucher','od',odBox('Xác nhận','<p>Hoàn voucher này trên hệ thống ngoài và gỡ tiền giảm khỏi phiếu?</p>',hl(B('Ok','p'),2)+B('Hủy'))),
  hinh('dòng voucher chuyển sang Đã hoàn','od',odTab(o,'<mark class="g">Đã hoàn</mark>','',3)),''],
 kgbg:()=>['',
  hinh('chọn KGBG_canhan_hoa rồi xác nhận','od',odBar('km')+odBox('Chọn chương trình khuyến mãi',`<h6>CHƯƠNG TRÌNH KHUYẾN MÃI</h6>${hl('<div class="ol1"><span class="cb">✓</span><b>KGBG_canhan_hoa</b><mark>Đang hoạt động</mark></div>',"2b",'bl')}`,hl(B('Xác nhận','p'),'2c')+B('Hủy'))),
  hinh('dòng Tổng CK trên phiếu','od',`<div class="ob2"><p><span>Khuyến mãi áp dụng</span>KGBG_canhan_hoa</p><p><span>Số sản phẩm</span>1</p><p><span>Tổng CK</span>${hl('<b>150.000 đ</b>','✓')}</p></div>`)]};
