{
const $=(s,r=document)=>r.querySelector(s),I=p=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC={find:I('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),x:I('<path d="M6 6l12 12M18 6 6 18"/>'),copy:I('<rect x="9" y="9" width="11" height="11"/><path d="M5 15H4V4h11v1"/>'),ok:I('<path d="m5 12 5 5L20 7"/>'),back:I('<path d="m14 6-6 6 6 6"/>')};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),fold=s=>s.replace(/<[^>]+>/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
const now=new Date(),pad=n=>String(n).padStart(2,'0'),TODAY=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
const dm=d=>d.slice(8)+'/'+d.slice(5,7),vnd=n=>Math.round(n).toLocaleString('vi-VN')+'đ';
const range=w=>w.map(([a,b])=>b?`${dm(a)}–${dm(b)}`:`Từ ${dm(a)}`).join(', ');
const status=p=>{for(const[a,b]of p.win){if(TODAY<a)return['soon','Bắt đầu '+dm(a)];if(!b||TODAY<=b)return['run','Đang áp dụng']}return p.win.length?['end','Đã kết thúc']:['soon','Chờ thể lệ']};
const F={q:''};
const by=Object.fromEntries(P.map(p=>[p.id,p]));
P.forEach(p=>p.key=fold([`ct${p.no} ctkm ${p.no}`,p.n,p.sum,p.g==='ngay'&&p.no<5?'kim gia bao kgb':'',p.no<3?'nhan tron tron vang mieng sjc':'',p.id==='ct13'?'giam gia trang suc 24k vang tay salet12 danh muc serial':'',p.id==='ct14'?'trang suc 24k tien cong gan da':'',p.id==='ct6'?'giay ket hon qua cuoi giay khai sinh mung sinh con':'',p.no<3?'trang suc 24k vang tay 10k 14k 18k tien cong day chuyen nhan bong tai lac':'',p.ai,p.gi,p.dau,p.muc,p.warn||'',GROUPS[p.g],p.who.map(w=>WHO[w]).join(' '),JSON.stringify(p.sku||''),JSON.stringify([p.op||'',p.copy||''])].join(' ')));
const spKey=s=>fold([s[7]?(/^24/.test(s[3][0][1])?'trang suc 24k':'trang suc vang tay 10k'):'',s[1],s[2],JSON.stringify(s[3]),BST.find(b=>b.id===s[0]).n].join(' '));
const hit=(k,q)=>fold(q).split(/\s+/).filter(Boolean).every(w=>k.includes(w));
const skuRow=(l,c,big)=>`<button class="sku${big?' big':''}${c.length>30?' lg':''}" data-copy="${esc(c)}" aria-label="Sao chép ${esc(c)}">${l?`<i>${l}</i>`:''}<b>${c}</b>${IC.copy}</button>`;
const kho=s=>{const k=KHO[s[3][0][1]];return k===undefined?'':k?`<p class="m mut">${k===1?'Hệ thống đã có tồn':'Chưa nhập kho'} (01/01).</p>`:'<p class="m chua">Mã chưa dùng được trên Odoo (01/01). Hỏi Phòng Cung ứng trước khi nhận cọc.</p>'};
const spCard=s=>{const late=s[5]>s[4];return`<article class="sp"><h3>${s[1]}</h3><p>${s[2]}</p><div class="t"><span>Hẹn nhận từ<b>${dm(s[4])}</b></span><span>Hàng dự kiến về<b class="${late?'late':''}">${dm(s[5])}</b></span></div>${s[3].map(m=>skuRow(m[0]||'Mã',m[1])).join('')}${late?`<p class="m late">Hàng về sau ngày hẹn. Nên hẹn khách từ ${dm(s[5])}.</p>`:''}${s[6]?`<p class="m">${s[6]}</p>`:''}${s[7]?'<p class="m mut">'+(/^24/.test(s[3][0][1])?'Trang sức 24K':'Trang sức vàng tây (10K)')+': lập đơn chế tác riêng, dùng mã mẫu như trên, không thêm -001.</p>':/-001$/.test(s[3][0][1])&&KHO[s[3][0][1]]!==0?'<p class="m mut">Lập phiếu cọc tích trữ, dùng đúng mã -001.</p>':''}${kho(s)}</article>`};

const S={date:TODAY<'2027-01-01'?'2027-01-01':TODAY>'2027-03-31'?'2027-03-31':TODAY,k:'mb',b:0,vip:false,g:1,cn:0,pre:false,other:false,nt:false,ts24:false,tsvt:false,cong:[0],sale:false,salev:0,po:false,pj:false,tn:false,v7:false,big:false,v8:false,v9:false};

try{const k=localStorage.getItem('ctkm-noi');if(/^(mb|mn|on)$/.test(k))S.k=k}catch{}
// Bảng tra một chạm: hàng = món khách mua, cột = nhóm khách
const COL=[['moi','Mới','0–1 bill',0],['quen','Quen','2–4 bill',2],['than','Thân','từ 5 bill',5],['vip','VIP','&nbsp;',0]];
const ROW=[['gold','Vàng tích luỹ, KGBG','mua ngay',{g:1}],['dat','Vàng tích luỹ, KGBG','đặt trước',{g:1,pre:true}],['nt','Nhẫn tròn trơn, SJC','không tính vàng tích luỹ',{nt:true}],['ts24','Trang sức 24K','tiền vàng + tiền công',{ts24:true}],['tsvt','Trang sức vàng tây','giá trọn gói',{tsvt:true}],['cn','KGBG cá nhân hoá','Long Phụng, Khai Sinh',{cn:1}],['tet','Mẫu Tết Thần Tài','đặt cọc pre-order',{po:true}],['tetn','Mẫu Tết Thần Tài','mua hàng có sẵn',{g:1}]];
const rowOf=Object.fromEntries(ROW.map(r=>[r[0],r])),colOf=Object.fromEntries(COL.map(c=>[c[0],c]));
const isTS=r=>r==='ts24'||r==='tsvt',noChi=r=>isTS(r)||r==='nt';
const ask=(r,w,q)=>{const m={...rowOf[r][3]};if(q!==undefined){if('g'in m)m.g=q;if('cn'in m)m.cn=q}if(r==='tetn'&&w==='vip'){m.g=0;m.tn=true}
 const res=calc({date:S.date,k:S.k,b:colOf[w][3],vip:w==='vip',g:0,cn:0,...m}),t=res.bills[0]?.c[0];
 if(!t&&isTS(r)&&SL())return{t:{id:r==='ts24'?'ct14':'ct13',v:0,f:''},off:[]};return{t,off:res.off}};
// CT13, CT14 chạy 01/01–15/02
const SL=()=>S.date>='2027-01-01'&&S.date<='2027-02-15',oMx=(r,t)=>by[t.id].mx?by[t.id].mx:[by[t.id].amt,unit(r,t.id).replace('mỗi ','/')];
const unit=(r,id)=>id==='ct2'?(noChi(r)?'mỗi bill':'mỗi chỉ'):id==='ct6'?'mỗi món':by[id].per;
const matrix=()=>`<table class="mx"><thead><tr><th scope="col">Khách mua</th>${COL.map(c=>`<th scope="col">${c[1]}<small>${c[2]}</small></th>`).join('')}</tr></thead><tbody>${ROW.map(r=>`<tr><th scope="row">${r[1]}<small>${r[2]}</small></th>${COL.map(c=>{const{t}=ask(r[0],c[0]);return`<td><a href="#${r[0]}-${c[0]}" class="${t?'g-'+by[t.id].g:'no0'}" aria-label="${r[1]} ${r[2]}, khách ${c[1]}: ${t?oMx(r[0],t).join(' '):'không giảm'}">${t?`<b${by[t.id].mx?' class="ch"':''}>${oMx(r[0],t)[0]}</b><small>${oMx(r[0],t)[1]}</small>`:'<b>–</b>'}</a></td>`}).join('')}</tr>`).join('')}</tbody></table>`;

// Thao tác: cùng một mã, khác nhau giữa Odoo và app HRM POS
let MAY='may';try{if(localStorage.getItem('ctkm-may')==='app')MAY='app'}catch{}
const ol=(a,h,gon)=>`<ol class="steps">${a.map((x,i)=>`<li>${x}${h&&h[i]?(gon?`<details class="xh"><summary>Xem hình</summary>${h[i]}</details>`:h[i]):''}</li>`).join('')}</ol>`;
// Các bước lên đơn. CT5 và CT12 trên Odoo chia theo loại đơn
let LD='tt';
const buoc=(p,gon)=>{const o=p.op;if(!p.don)return ol(OP[MAY](o),HINH[MAY](o),gon);
 if(MAY==='app')return`<p class="note w8 lo">Hàng mã đuôi -001: trên App vào <b>Chọn nhanh sản phẩm</b>, chọn <b>Pre-order Tết 2027</b>. Chưa thấy thì đăng xuất rồi đăng nhập lại. Trang sức làm đơn chế tác trên Odoo máy tính. <a href="#odoo" data-go="may">Xem bước trên Odoo</a></p><p class="lot">Trên App, màn chọn khuyến mãi làm như sau:</p>${ol(OP.app(o),HINH.app(o),gon)}`;
 const l=p.don.includes(LD)?LD:'tt';
 return`<div class="lo" role="group" aria-label="Loại đơn">${p.don.map(k=>`<button data-lo="${k}" class="${l===k?'on':''}" aria-pressed="${l===k}"><b>${LDON[k][0]}</b><small>${LDON[k][1]}</small></button>`).join('')}</div>${l==='ban'?'':`<p class="lot">${l==='tt'?'Hàng theo số lượng: miếng vàng, thẻ, lì xì, móc treo. Dùng <b>mã đuôi -001</b>.':'Trang sức theo serial: charm, mini charm, mặt dây, Dê Xỏ, Dê Treo, Thần Tài. Dùng <b>mã mẫu, không có -001</b>.'} Khách đặt cả hai loại thì tách hai đơn.</p>`}${ol(buocDon(o,l),hinhDon(o,l),gon)}`};
function ops(p){const o=p.op;
 if(o)return`${skuRow('Chọn chương trình',o.ct,1)}${o.ma?skuRow('Nhập mã',o.ma,1):''}${p.vcNote?`<p class="mut" style="margin-top:8px">${p.vcNote}</p>`:''}
 <div class="may" role="group" aria-label="Thiết bị lên đơn">${[['may','Odoo máy tính'],['app','App HRM POS']].map(x=>`<button class="ch${MAY===x[0]?' on':''}" data-may="${x[0]}" aria-pressed="${MAY===x[0]}">${x[1]}</button>`).join('')}</div>${buoc(p,1)}
 <a class="cta r" href="#${MAY==='may'?'odoo':'app'}">Máy báo lỗi, huỷ voucher</a>`;
 return(p.copy||[]).map(c=>skuRow(c[0],c[1],1)).join('')+(p.ghi?`<p style="margin:10px 0 14px">${p.ghi}</p>`:'')+(p.hd||[]).map(h=>ol(h.s,HINH.kgbg(),1)).join('')}
// Thông tin đầy đủ của một chương trình, dùng chung cho mọi lối vào
function info(p,top){
 if(p.trong)return top+`<p class="note w8" style="margin-top:16px">${p.pend}</p>`;
 const s=status(p),li=(ic,c,x)=>`<li class="${c}">${ic}<span>${x}</span></li>`,row=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'';
 return`${top}${p.pend?`<p class="note w8">${p.pend}</p>`:''}${p.warn?`<p class="note">${p.warn}</p>`:''}
 ${p.op||p.hd?`<section class="blk"><h2>Nhập trên hệ thống</h2>${ops(p)}</section>`:''}
 <section class="blk"><h2>Kiểm tra điều kiện</h2><ul class="ck">${li(IC.ok,'y',p.ai)}${li(IC.ok,'y',p.gi)}${li(IC.ok,'y',p.dau)}${p.no_.map(x=>li(IC.x,'n','Không áp dụng: '+x)).join('')}</ul>${p.kt||p.kl?`<p class="mut" style="margin-top:8px">${[p.kt,p.kl].filter(Boolean).join(' ')}</p>`:''}
 ${p.sku?`<h3>Mã sản phẩm</h3>${p.sku.map(x=>skuRow(x[0],x[1])).join('')}`:''}${/ct5|ct10|ct11|ct12/.test(p.id)?'<a class="cta r" href="#pre-order">Tra mẫu và ngày nhận hàng</a>':''}</section>
 <section class="blk"><h2>Thông tin đầy đủ</h2><dl class="fa">${row('Chương trình',`CT${p.no}. ${p.n}`)}${row('Mức ưu đãi',p.muc)}${row('Thời gian',range(p.win)+' ('+s[1].toLowerCase()+')')}${row('Thời hạn',p.han)}${row('Giới hạn',p.gh)}${row('Cộng với CTKM khác',p.cong)}</dl>
 <h3>Ví dụ</h3><ul class="vd">${p.vd.map(v=>`<li><span>${v[0]}</span><b>${v[1]}</b></li>`).join('')}</ul></section>`}
let Q=1,open='';
const WHY={moi:'có 0–1 hoá đơn từ đầu năm 2026',quen:'đã có 2–4 hoá đơn từ đầu năm 2026',than:'đã có từ 5 hoá đơn từ đầu năm 2026'};
function say(r,w,t,p){const q=Q.toLocaleString('vi-VN'),v=vnd(t.v);
 if(p.id==='ct1'||(p.id==='ct2'&&noChi(r)))return`Dạ, hoá đơn này của anh/chị được giảm ${v} ạ.`;
 if(p.id==='ct2')return`Dạ, anh/chị mua ${q} chỉ được giảm ${v} ạ.`;
 if(p.id==='ct3'||p.id==='ct4')return`Dạ, anh/chị ${WHY[w]} nên được giảm ${p.id==='ct3'?'50.000đ':'100.000đ'} mỗi chỉ. ${q} chỉ được giảm ${v} ạ.`;
 if(p.id==='ct6')return`Dạ, mẫu này giảm 150.000đ mỗi món. Anh/chị mua ${q} món được giảm ${v} ạ.`;
 if(p.id==='ct12')return`Dạ, anh/chị là khách VIP nên được giảm ${v} cho hoá đơn mẫu Tết Thần Tài này. Anh/chị mở Zalo cho em xin mã riêng bên em đã gửi ạ.`;
 return`Dạ, anh/chị đặt trước được giảm ${v}. Thanh toán đủ hôm nay thì giữ giá hôm nay, ra cửa hàng nhận hàng có thêm lì xì ạ.`}
function vouchers(v,r){ // so voucher khách đang cầm với mức hiện tại
 const d=S.date,l=[];if(S.k!=='on'&&d>='2027-01-10'&&d<='2027-02-28')l.push(['ct7',5e4,'Mã PRE50, bill từ 1.500.000đ']);
 if(d>='2027-01-20'&&d<='2027-03-31')l.push(['ct8',1e5,'Voucher App Sổ Vàng']);if(/^(gold|dat)$/.test(r)&&d>='2027-03-01'&&d<='2027-03-31')l.push(['ct9',0,'Voucher tháng 3, chỉ Kim Gia Bảo tích luỹ','80.000đ mỗi chỉ, từ 2 chỉ thì lợi hơn voucher App']);
 return l.length?`<div class="cmp"><h3>Khách có voucher? Chỉ dùng mức cao hơn</h3>${l.map(x=>`<a href="#${x[0]}"><span>${x[2]}</span><b class="${x[1]>v||x[3]?'hi':''}">${x[3]?x[3]:vnd(x[1])+(x[1]>v?(l.some(y=>y[3])?', lợi hơn khi mua 1 chỉ':', nên dùng'):x[1]===v?', bằng nhau':', thấp hơn')}</b></a>`).join('')}</div>`:''}
// Tính giá trang sức: 24K = tiền vàng + tiền công, vàng tây = trọn gói
const G={chi:'',gia:'',cong:'',vt:''};
const num0=x=>parseFloat(String(x).replace(/\./g,'').replace(',','.'))||0,dots=x=>{const n=String(x).replace(/\D/g,'').replace(/^0+(?=\d)/,'');return n.replace(/\B(?=(\d{3})+$)/g,'.')};
function priceOut(r,v){const a=num0(G.chi)*num0(G.gia),c=num0(G.cong),sum=r==='ts24'?a+c:num0(G.vt),ready=r==='ts24'?a>0:sum>0;
 if(!ready)return`<p class="mut">${r==='ts24'?'Nhập số chỉ và giá vàng':'Nhập giá sản phẩm'} để ra số tiền khách trả.</p>`;
 const d1=sum>1e5?v:0,d14=r==='ts24'&&SL()?Math.max(0,c-3e6):0,d=Math.max(d1,d14),l=(t,x,k)=>`<p${k?' class="sum"':''}><span>${t}</span><b>${x}</b></p>`;
 return(r==='ts24'?l('Tiền vàng',vnd(a))+l('Tiền công',vnd(c)):l('Giá trọn gói',vnd(sum)))+l(d14>d1?'Giảm tiền công (CT14)':'Giảm trên bill',d?'−'+vnd(d):'0đ')+l('Khách trả',vnd(sum-d),1)+(d14>d1&&d1?'<small>CT14 cao hơn mức 50.000đ, dùng mã TC24K3TR.</small>':'')}
const price=(r,v)=>{const f=(k,t,p,m)=>`<label>${t}<input id="g-${k}" data-g="${k}" inputmode="${m||'numeric'}" value="${esc(G[k])}" placeholder="${p}" autocomplete="off"></label>`;
 return`<div class="pri" data-r="${r}" data-v="${v}"><h3>Tính giá cho khách</h3><p class="mut">${r==='ts24'?'Tiền vàng theo giá thời điểm mua, cộng tiền công.':'Giá trọn gói cả sản phẩm, không tách tiền công.'}</p><div class="gi">${r==='ts24'?f('chi','Số chỉ','ví dụ 1,5','decimal')+f('gia','Giá vàng mỗi chỉ (đ)','giá hôm nay')+f('cong','Tiền công niêm yết (đ)','1 sản phẩm'):f('vt','Giá sản phẩm (đ)','giá trên tem')}</div><div id="gout">${priceOut(r,v)}</div>${r==='ts24'?`<p class="mut">${SL()?'Tính cho 1 sản phẩm. Tiền công trên 3.000.000đ thì khách chỉ trả 3.000.000đ (CT14), đến hết 15/02.':'Ngày này không có mức giảm riêng cho tiền công.'}</p>`:''}</div>`};
// Mẫu có sẵn: khi nào mua ngay lợi hơn đặt trước
function better(r,w){if(r!=='tet'||S.date<'2027-01-01'||S.date>'2027-02-28')return'';const n=w==='than'?1:w==='quen'||(w==='moi'&&S.k==='mn')?2:0;
 return n?`<div class="cmp"><h3>So với mua ngay trước khi báo khách</h3><a href="#tetn-${w}"><span>Mẫu có sẵn, lấy trên ${n} chỉ</span><b class="hi">mua ngay lợi hơn, ${n===1?'100.000đ':'50.000đ'} mỗi chỉ</b></a></div>`:''}
function answer(r,w){
 const R=rowOf[r],C=colOf[w],{t,off}=ask(r,w,Q),un=r==='cn'?'món':'chỉ',head=`<p class="ctx">Khách ${C[1]}, ${R[1]} <span>${R[2]}</span></p>`,vc=/^(gold|dat|nt|ts24|tsvt|tetn)$/.test(r);
 if(!t){const alt=noChi(r)&&/quen|than/.test(w)?`Mức Khách ${C[1]} chỉ tính cho vàng tích luỹ và KGBG. Khách lấy thêm từ 0,1 chỉ thì được ${w==='than'?100:50}.000đ mỗi chỉ.`:off[0]||'Ngày này không có chương trình phù hợp.';
  return`<div class="ans">${head}<p class="tot sm0">Không có mức giảm</p><p>${alt}</p>${w==='vip'?'<a class="cta r" href="#tet-vip">Xem ưu đãi VIP</a>':noChi(r)&&/quen|than/.test(w)?`<a class="cta r" href="#gold-${w}">Xem mức giảm vàng</a>`:w==='moi'&&r==='dat'?'<a class="cta r" href="#gold-moi">Xem mức mua ngay</a>':''}${isTS(r)?price(r,0):''}${vc?vouchers(0,r):''}</div>`}
 const p=by[t.id];if(p.mx)return info(p,`<div class="ans">${head}<p class="tot sm0">${p.id==='ct14'?'Tiền công tối đa 3.000.000đ':'Giảm nếu có trong danh mục'}</p><p>${p.id==='ct14'?'Chỉ cho món có tiền công niêm yết trên 3.000.000đ. Món tiền công thấp hơn thì không giảm.':'Món ngoài danh mục thì không có mức giảm cho khách này.'}</p>${p.id==='ct14'?'<div class="say"><p>Dạ, mẫu 24K này tiền công trên 3 triệu, anh/chị chỉ trả 3.000.000đ tiền công ạ.</p></div>':''}${price(r,0)}${saleBox(r,p.id)}</div>`);
 const step=/ct2|ct3|ct4|ct6/.test(p.id)&&!noChi(r),sp=say(r,w,t,p);
 return info(p,`<div class="ans">${head}<p class="tot">${step?vnd(t.v):vnd(t.v)}</p><p class="mut">${step?t.f:'mỗi bill'}</p>
 ${step?`<div class="qq"><span class="nb"><button data-q="-1" aria-label="Bớt 1">−</button><input id="qty" inputmode="decimal" value="${String(Q).replace('.',',')}" aria-label="Số ${un}"><button data-q="1" aria-label="Thêm 1">+</button></span><span>${un}</span>${r==='cn'?'':[2,5,10].map(x=>`<button class="ch" data-qs="${x}">${String(x).replace('.',',')}</button>`).join('')}</div>`:''}
 <div class="say"><p>${sp}</p><button data-copy="${esc(sp)}" data-m="Đã sao chép câu tư vấn">${IC.copy} Sao chép</button></div>${isTS(r)?price(r,t.v):''}${saleBox(r,p.id)}${vc?vouchers(t.v,r):''}${r==='tet'&&w!=='vip'&&S.date>='2027-01-01'?`<div class="cmp"><h3>So với KHACH27 trên phiếu cọc</h3><a href="#gold-${w}"><span>Máy vẫn nhận KHACH27, mỗi bill một mức cao nhất</span><b>Kiểm tra cả hai mã, chờ Marketing chốt</b></a></div>`:''}${better(r,w)}</div>`)}
// Trang sức: nhắc thêm sale theo danh mục và đồng giá tiền công
const saleBox=(r,id)=>!isTS(r)||!SL()?'':`<div class="cmp"><h3>Mức khác cho trang sức, chỉ lấy một mức cao nhất</h3>${r==='ts24'&&id!=='ct14'?'<a href="#ct14"><span>Tiền công trên 3.000.000đ</span><b class="hi">khách chỉ trả 3.000.000đ tiền công</b></a>':''}${id!=='ct13'?'<a href="#ct13"><span>Món trong danh mục sale</span><b class="hi">giảm theo từng món, mã SALET1</b></a>':''}<a href="#tra-ma"><span>Hàng giảm giá còn tồn</span><b>tra mã hoặc quét tem</b></a></div>`;
const headP=p=>`<div class="ans"><p class="ctx">CT${p.no}. ${p.n}</p><p class="tot">${p.amt}</p><p class="mut">${p.per}</p><p style="margin-top:8px">${p.sum}.</p></div>`;
const HINT=`<div class="ans hint"><h2>Chọn một ô trong bảng</h2><p>Mức giảm, câu nói với khách, mã nhập máy và điều kiện sẽ hiện ở đây.</p><ol class="rl">${RULES.slice(0,3).map(x=>`<li><span>${x}</span></li>`).join('')}</ol></div>`;
const wide=()=>innerWidth>=900;
function panel(keep){
 const el=$('#pn');if(!el)return;const m=/^(gold|dat|nt|ts24|tsvt|cn|tet|tetn)-(moi|quen|than|vip)$/.exec(open),y=el.scrollTop,ty=!!open&&!wide();
 el.innerHTML=(open?`<button class="pc" data-close aria-label="Đóng">${IC.x}</button>`:'')+(m?answer(m[1],m[2]):by[open]?info(by[open],headP(by[open])):HINT);
 el.scrollTop=keep?y:0;el.classList.toggle('on',!!open);$('#sd').classList.toggle('on',!!open);document.body.style.overflow=ty?'hidden':'';
 document.querySelectorAll('#view a[href^="#"]').forEach(a=>{if(a.closest('#pn'))return;const on=!!open&&a.hash==='#'+open;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
// Đổi số lượng: chỉ thay phần kết quả, giữ nguyên nút đang nhấn
function qty(v,typing){const cn=open.startsWith('cn');Q=cn?Math.max(1,Math.round(v)):Math.max(.1,Math.round(v*100)/100);
 const m=open.split('-'),d=document.createElement('div');d.innerHTML=answer(m[0],m[1]);
 for(const k of['.ans>.tot','.ans>.mut','.ans>.say','.ans>.cmp']){const a=$('#pn '+k),b=$(k,d);if(a&&b)a.replaceWith(b)}
 if(!typing)$('#qty').value=String(Q).replace('.',',')}
const bump=b=>{const d=b.dataset;
 if(d.q){const n=+d.q,st=!open.startsWith('cn')&&(Q<1||(Q===1&&n<0))?.1:1;qty(Q+n*st)}
 else{S[d.n]=Math.max(0,Math.round((S[d.n]+ +d.d)*100)/100);$('#n-'+d.n).value=String(S[d.n]).replace('.',',');out()}};
const rowP=p=>{const s=status(p);return`<a class="pr g-${p.g}" href="#${p.id}"><b>${p.amt}</b><span><strong>CT${p.no}. ${p.n}</strong><small>${p.sum}</small></span><span class="st ${p.cho?'cho':s[0]}">${p.trong?s[1]:p.cho?(s[0]==='soon'?s[1]+', chờ cài hệ thống':'Chờ cài hệ thống'):s[1]}</span></a>`};
function results(){
 $('#clr').hidden=!F.q;const L=$('#list');
 if(F.q){const l=P.filter(p=>hit(p.key,F.q)),sp=SP.filter(s=>hit(spKey(s),F.q));
  L.innerHTML=(l.length?`<div class="hd"><h2>Chương trình</h2><span>${l.length} kết quả</span></div><div class="prs">${l.map(rowP).join('')}</div>`:'')+(sp.length?`<div class="hd"><h2>Mẫu pre-order</h2><span>${sp.length} mẫu</span></div><div class="grid g2">${sp.map(spCard).join('')}</div>`:'')||'<div class="none" style="margin-top:22px">Không tìm thấy chương trình hoặc mã sản phẩm phù hợp.</div>'}
 else L.innerHTML=`<div class="mh"><h1>Khách nào, mua gì?</h1><label>Ngày <input class="date" id="d" type="date" value="${S.date}" min="2026-12-31" max="2027-03-31"></label></div>${matrix()}
 <div class="go"><a href="#odoo" data-go="may"><b>Odoo máy tính</b><small>thao tác lên đơn</small></a><a href="#app" data-go="app"><b>Odoo điện thoại</b><small>App HRM POS</small></a></div>
 <div class="hd"><h2>Voucher, khách VIP và quà tặng</h2></div><div class="tiles">${[['ct7','Mã PRE50','nhận hàng, mua thêm'],['ct8','App Sổ Vàng','đăng ký lần đầu'],['ct9','Voucher tháng 3','Kim Gia Bảo tích luỹ'],['ct12','Khách VIP','mẫu Tết Thần Tài'],['ct10','Thếp lì xì','nhận hàng pre-order'],['ct11','Hộp tứ phương','đủ bộ 4 món']].map(x=>`<a class="ti g-${by[x[0]].g}" href="#${x[0]}"><b>${by[x[0]].amt}</b><strong>${x[1]}</strong><small>${x[2]}</small></a>`).join('')}</div>
 ${[['Đang áp dụng',p=>!p.cho&&status(p)[0]==='run'],['Sắp áp dụng',p=>p.cho?status(p)[0]!=='end':status(p)[0]==='soon'],['Đã kết thúc',p=>status(p)[0]==='end']].map(([t,f])=>{const l=P.filter(f);return l.length?`<div class="hd"><h2>${t}</h2><span>${l.length} chương trình</span></div><div class="prs">${l.map(rowP).join('')}</div>`:''}).join('')}`;
 panel(1)}
function home(){
 $('#view').innerHTML=`<section class="hero s"><div class="w"><label class="find">${IC.find}<input id="q" type="search" placeholder="Tìm tên, sản phẩm, mã SKU" aria-label="Tìm kiếm" value="${esc(F.q)}" autocomplete="off"><button id="clr" aria-label="Xoá tìm kiếm">${IC.x}</button></label>
 <div class="noi" role="group" aria-label="Nơi bán">${[['mb','Miền Bắc'],['mn','Miền Nam'],['on','Online']].map(([v,t])=>`<button data-k="${v}" class="${S.k===v?'on':''}" aria-pressed="${S.k===v}">${t}</button>`).join('')}</div></div></section>
 <div class="w two"><div id="list"></div><div id="sd" data-close></div><aside id="pn" aria-label="Chi tiết ưu đãi" tabindex="-1"></aside></div>`;
 $('#q').addEventListener('input',e=>{F.q=e.target.value.trim();results()});$('#q').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});results()}

let LT='',LQ='',OC='ct1';
const tabs=k=>`<div class="tm2" role="group" aria-label="Loại thao tác">${[['may','odoo','Máy tính','Odoo'],['app','app','Điện thoại','HRM POS'],['demo','demo','Demo','bấm thử']].map(x=>`<a href="#${x[1]}" class="${k===x[0]?'on':''}"${k===x[0]?' aria-current="true"':''}><b>${x[2]}</b><small>${x[3]}</small></a>`).join('')}</div>`;
// Khung thao tác: chọn thiết bị, chọn chương trình, ra đúng mã và các bước
function thaotac(){const p=by[OC],o=p.op;
 $('#tt').innerHTML=`<div class="w"><h1>Thao tác Odoo</h1>${tabs(MAY)}
 <div class="tp" role="group" aria-label="Chương trình">${[['ct1','Khách Mới, Quen, Thân','KHACH27'],['ct5','Pre-order Tết','Tet_2027'],['ct12','Khách VIP','Tet_VIP_2027'],['ct7','Nhận hàng, mua thêm','PRE50'],['ct6','KGBG cá nhân hoá','không nhập mã'],['ct13','Sale theo danh mục','SALET1'],['ct14','Tiền công 24K','TC24K3TR']].map(x=>`<button data-oc="${x[0]}" class="${OC===x[0]?'on':''}" aria-pressed="${OC===x[0]}"><b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>
 <div class="tb"><div class="tc">${o?skuRow('Chọn chương trình',o.ct,1)+(o.ma?skuRow('Nhập mã',o.ma,1):`<p>${p.vcNote}</p>`):skuRow('Chọn CTKM',p.copy[0][1],1)+`<p>${p.ghi}${MAY==='app'?' Hình dưới là màn Odoo.':''}</p>`}</div><div>${o?buoc(p):ol(p.hd[0].s,HINH.kgbg())}</div></div></div>`}
function loi(){const l=LOI.filter(x=>(!LT||x[0]===LT||x[0]==='Mọi mã')&&(!LQ||hit(fold(x[1]),LQ)));
 $('#loi').innerHTML=l.map(x=>`<details><summary><span class="k">${x[0]}</span>${x[1]}</summary><p><b>Lý do:</b> ${x[2]}</p><p class="xl"><b>Cách xử lý:</b> ${x[3]}</p></details>`).join('')||'<div class="none">Không có lỗi này trong bảng. Chụp màn hình, ghi SĐT khách và gửi nhóm hỗ trợ.</div>';
 document.querySelectorAll('[data-lt]').forEach(b=>{const on=b.dataset.lt===LT;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function maloi(keep){const y=scrollY;
 const M=[['CT1–CT4','Khách Mới, Quen, Thân','ct1',KH27],['CT5','Pre-order Tết','ct5',by.ct5.op],['CT12','Khách VIP, mẫu Tết','ct12',by.ct12.op],['CT7','Nhận hàng, mua thêm','ct7',by.ct7.op],['CT6','KGBG cá nhân hoá','ct6',{ct:'KGBG_canhan_hoa',ko:1}],['CT13','Sale theo danh mục','ct13',by.ct13.op],['CT14','Tiền công 24K','ct14',by.ct14.op]];
 const B1=`<div class="hd"><h2>Bảng mã</h2><span>chạm để sao chép</span></div><div class="grid ma">${M.map(m=>`<div class="mc"><a href="#${m[2]}"><b>${m[0]}</b><span>${m[1]}</span></a>${skuRow('Chọn',m[3].ct,1)}${m[3].ma?skuRow('Nhập mã',m[3].ma,1):`<p>${m[3].ko?'Không nhập mã, chọn trong danh sách CTKM trên Odoo.':'Nhập '+m[3].rieng+', đúng SĐT.'}</p>`}</div>`).join('')}</div>`;
 const H1=`<div class="huy" id="huy"><div><div class="hd"><h2>Huỷ voucher đã áp</h2></div><p style="margin-bottom:14px">Dùng khi áp nhầm, sửa đơn, đổi khách hoặc bỏ đơn để làm đơn mới.</p><p class="note w8">Huỷ đơn hoặc bỏ dở đơn <b>không tự trả lượt</b>. Phải bấm Hủy voucher ở đơn đang giữ voucher trước, nếu không đơn mới sẽ báo khách đã dùng ưu đãi. App chưa có nút huỷ: làm trên Odoo máy tính hoặc nhờ quản lý cửa hàng.</p></div>${ol(HUY,HINH.huy(KH27))}</div>`;
 $('#view').innerHTML=`<section class="tt" id="tt"></section><div class="w pg" style="padding-top:0">${H1}
 <div class="cam"><div><div class="hd"><h2>Tra lỗi</h2></div><label class="find ln">${IC.find}<input id="lq" type="search" placeholder="Gõ vài chữ trong câu báo lỗi" aria-label="Tìm câu báo lỗi" value="${esc(LQ)}" autocomplete="off"></label><div class="bar" style="padding-top:12px">${[['','Tất cả'],['KHACH27','KHACH27'],['PRE50','PRE50'],['Pre-order','Pre-order'],['SALET1','SALET1']].map(x=>`<button class="ch" data-lt="${x[0]}">${x[1]}</button>`).join('')}</div><div id="loi"></div></div>
 <div><div class="hd"><h2>Khi không áp được</h2></div><p class="note"><b>Không hứa với khách.</b> Chụp màn hình lỗi, ghi SĐT khách, gửi nhóm hỗ trợ để hỏi Marketing. Mọi ngoại lệ về ngày dùng, số bill, nhóm khách, nhóm hàng do Marketing quyết định. Chiết khấu tay chỉ dùng khi cửa hàng trưởng quyết định và xác nhận.</p>
</div></div>${B1}</div>`;
 $('#lq').addEventListener('input',e=>{LQ=e.target.value.trim();loi()});loi();thaotac();if(keep===1)scrollTo(0,y)}
function tinh(){
 const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>`<button class="ch${String(S[k])===String(v)?' on':''}" data-s="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${t}</button>`).join('')}</div>`,
 num=(k,t,d,st)=>`<div class="num"><label for="n-${k}">${t}<small>${d}</small></label><span class="nb"><button data-n="${k}" data-d="-${st}" aria-label="Giảm">−</button><input id="n-${k}" inputmode="decimal" value="${String(S[k]).replace('.',',')}"><button data-n="${k}" data-d="${st}" aria-label="Tăng">+</button></span></div>`,
 tg=(k,t,d)=>`<label class="tg"><input type="checkbox" id="c-${k}" data-c="${k}"${S[k]?' checked':''}><span>${t}${d?`<small>${d}</small>`:''}</span></label>`;
 $('#view').innerHTML=`<div class="w pg"><h1>Tính khi mua nhiều món</h1><p>Khách mua nhiều loại hàng một lúc: trang báo cách tách bill để được giảm nhiều nhất.</p><div class="cal"><div>
 <fieldset class="fs"><legend>Ngày mua</legend><input class="date" id="d" type="date" aria-label="Ngày mua" value="${S.date}" min="2026-12-31" max="2027-03-31"></fieldset>
 <fieldset class="fs"><legend>Khách mua ở đâu?</legend>${seg('k',[['mb','Cửa hàng miền Bắc'],['mn','Cửa hàng miền Nam'],['on','Website, Socom']])}</fieldset>
 <fieldset class="fs"><legend>Số bill từ 01/01/2026, chưa tính bill này</legend>${seg('b',[[0,'0–1 bill<br>Khách Mới'],[2,'2–4 bill<br>Khách Quen'],[5,'Từ 5 bill<br>Khách Thân']])}${tg('vip','Khách trong danh sách VIP','Có mã riêng trong Zalo, dùng CT12')}</fieldset>
 <fieldset class="fs"><legend>Khách mua gì?</legend>${num('g','Vàng tích luỹ, KGBG','Số chỉ, không gồm mẫu cá nhân hoá',.1)}${num('cn','KGBG cá nhân hoá','Long Phụng, Khai Sinh, số sản phẩm',1)}${tg('nt','Nhẫn tròn trơn 24K, vàng SJC','Không tính là vàng tích luỹ')}${tg('ts24','Trang sức 24K','Tiền vàng cộng tiền công')}${S.ts24?`<div class="tcs"><p>Tiền công niêm yết từng món, phần trên 3 triệu được giảm (CT14)</p>${S.cong.map((x,i)=>`<label>Món ${i+1}<input data-tc="${i}" inputmode="numeric" value="${x?dots(x):''}" placeholder="đồng" autocomplete="off"></label>`).join('')}<button type="button" class="ch" id="tcadd">Thêm món 24K</button></div>`:''}${tg('tsvt','Trang sức vàng tây','Giá trọn gói')}${tg('sale','Món trong danh mục sale','Mức riêng từng món, mã SALET1 (CT13)')}${S.sale?`<div class="tcs"><label>Số tiền giảm máy báo<input data-sv inputmode="numeric" value="${S.salev?dots(S.salev):''}" placeholder="đồng" autocomplete="off"></label></div>`:''}${tg('other','Nhóm hàng khác')}${tg('pre','Đây là đơn đặt trước','Không phải pre-order Tết Thần Tài')}</fieldset>
 <fieldset class="fs"><legend>Khách lấy mẫu Tết Thần Tài?</legend>${tg('po','Pre-order mẫu tích trữ, KGBG','Vô Sự Bài, Kim Môn, Tứ Phương...')}${tg('pj','Pre-order mẫu trang sức','Charm 24K, hoặc charm và mặt dây vàng tây 10K')}${S.vip?tg('tn','Mẫu Tết có sẵn, mua trực tiếp','Mức riêng cho khách VIP'):''}</fieldset>
 <fieldset class="fs"><legend>Khách có voucher?</legend>${tg('v7','Voucher nhận hàng PRE50')}${S.v7?tg('big','Bill mua thêm từ 1.500.000đ'):''}${tg('v8','Voucher App Sổ Vàng')}${tg('v9','Voucher tháng 3','Chỉ cho Kim Gia Bảo tích luỹ, không tính KGBG')}</fieldset></div>
 <div class="res"><div class="fr"><div id="out" aria-live="polite"></div></div></div></div></div>`;out()}
function out(){
 const r=calc(S),n=r.bills.length;
 $('#out').innerHTML=`<h2>Khách được giảm</h2><p class="tot">${vnd(r.sum)}</p><p class="mut" style="margin:6px 0 14px">${n>1?`Tách thành ${n} bill như dưới đây.`:n?'Lập 1 bill.':'Chọn món hàng để bắt đầu tính.'}</p>
 ${r.bills.map((b,i)=>{const t=b.c[0];return`<div class="bill"><div class="l"><b>${n>1?`Bill ${i+1}: `:''}${b.t}</b><b>${vnd(t?t.v:0)}</b></div>${t?`<p>${t.f}</p><a href="#${t.id}">Xem CT${by[t.id].no}. ${by[t.id].n}</a>`:'<p>Không có mức giảm phù hợp.</p>'}${b.c.slice(1).map(x=>`<p>Không lấy CT${by[x.id].no}: ${vnd(x.v)}${x.v===t.v?', bằng mức đang áp':', thấp hơn'}</p>`).join('')}${b.gift?'<p>Kèm thếp lì xì khi nhận hàng.</p>':''}</div>`}).join('')}
 ${r.off.length?`<ul class="off">${r.off.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<p class="mut" style="font-size:14px;margin-top:12px">Tính cho bill trên 100.000đ và khách chưa dùng CT1 đến CT4 trong ngày.</p>`}

let B='';
const ptab=c=>`<div class="ptab">${[['pre-order','Mẫu và ngày nhận'],['tu-van','Tư vấn, chốt đơn']].map(x=>`<a class="ch${x[0]===c?' on':''}" href="#${x[0]}"${x[0]===c?' aria-current="page"':''}>${x[1]}</a>`).join('')}</div>`;
function tuvan(){
 const line=(t,q,n)=>`<li><div><b>${t}</b><p>“${q}”</p>${n?`<small>${n}</small>`:''}</div><button data-copy="${esc(q)}" data-m="Đã sao chép câu tư vấn" aria-label="Sao chép câu: ${esc(t)}">${IC.copy}</button></li>`,say=a=>`<ul class="tv">${a.map(x=>line(...x)).join('')}</ul>`,
 dl=a=>`<dl class="fa">${a.map(x=>`<div><dd><b>${x[0]}</b></dd><dt>${x[1]}</dt></div>`).join('')}</dl>`,h=(t,n)=>`<div class="hd"><h2>${t}</h2>${n?`<span>${n}</span>`:''}</div>`;
 $('#view').innerHTML=`<div class="w pg">${ptab('tu-van')}<h1>Tư vấn và chốt đơn</h1><p>Câu nói mẫu khi tư vấn pre-order. Chạm biểu tượng bên phải để sao chép, rồi điền phần trong ngoặc vuông.</p>
 <div class="chot"><div><h2>Đủ 5 điều mới là chốt</h2><ol>${TV.chot.map(x=>`<li>${x}</li>`).join('')}</ol></div><div class="kg"><h2>Không làm</h2><ul class="no">${TV.dung.map(x=>`<li>${IC.x}<span>${x}</span></li>`).join('')}</ul></div></div>
 <div class="cam"><div>${h('Khi khách còn phân vân')}${say(TV.dap)}</div><div>${h('5 bước cuộc gọi')}${say(TV.goi)}</div><div>${h('Câu chào theo khách')}${say(TV.chao)}</div><div>${h('Gợi ý mẫu theo nhu cầu')}${dl(TV.goiy)}</div><div>${h('Phiếu khách từ online','mốc giờ là đề xuất')}${dl(TV.phieu)}</div><div>${h('Khi gặp tình huống')}${dl(TV.xuly)}</div></div></div>`}
function pre(){
 $('#view').innerHTML=`<div class="w pg">${ptab('pre-order')}<h1>Pre-order Tết Thần Tài</h1><p>Giảm 100.000đ mỗi đơn cọc, khách VIP 150.000đ. Tra mã, ngày hẹn nhận và ngày hàng dự kiến về của từng mẫu.</p>
 <p class="note w8" style="margin-top:16px">Nhận đặt theo từng đợt dưới đây, theo bảng của Marketing. Mốc 01–28/01 là khung chung của CT5, không phải hạn nhận đặt của từng bộ. Đợt Tết 06–10/02 chỉ có Tứ Phương Tụ Lộc, trên website.</p><div class="dot">${BST.map(b=>`<div><h2>${b.n}</h2><dl><dt>Nhận đặt</dt><dd>${dm(b.open)}–${dm(b.close)}, ${b.at.toLowerCase()}</dd><dt>Hẹn nhận</dt><dd>${b.hen}</dd><dt>Hàng về</dt><dd>${b.ve}</dd><dt>Lưu ý</dt><dd>${b.q}</dd></dl></div>`).join('')}</div>
 <div class="bar">${[['','Tất cả mẫu'],...BST.map(b=>[b.id,b.n])].map(b=>`<button class="ch${B===b[0]?' on':''}" data-b="${b[0]}" aria-pressed="${B===b[0]}">${b[1]}</button>`).join('')}</div>
 ${BST.filter(b=>!B||b.id===B).map(b=>{const x=SP.filter(s=>s[0]===b.id);return`<div class="hd"><h2>${b.n}</h2><span>${x.length} dòng sản phẩm</span></div><div class="grid" style="align-items:start">${x.map(spCard).join('')}</div>`}).join('')}
 <div class="hd"><h2>Không nhận pre-order</h2></div><dl class="fa">${NOPRE.map(x=>`<div><dd><b>${x[0]}</b></dd><dt>${x[1]}</dt></div>`).join('')}</dl><a class="cta r" href="#ct5" style="margin-top:22px">Xem thao tác lập đơn cọc</a></div>`}
const D0=Date.UTC(2026,11,31),ND=91,DW=34,dn=d=>Math.round((Date.parse(d)-D0)/864e5),iso=n=>new Date(D0+n*864e5).toISOString().slice(0,10),thu=d=>['CN','T2','T3','T4','T5','T6','T7'][new Date(Date.parse(d)).getUTCDay()];
let TH=TODAY>='2027-03-01'?'03':TODAY>='2027-02-01'?'02':'01';
function events(){ // gom mốc bắt đầu, ngày cuối, hàng về theo từng ngày
 const E={},add=(d,k,t,h)=>{(E[d]=E[d]||[]).push([k,t,h])};
 for(const[g,rows]of CAL)for(const[n,h,c,seg]of rows){if(/Khung chung/.test(n))continue;
  if(c==='moc'){const[a,b]=seg[0];add(a,'moc',n+(a!==b?` đến hết ${dm(b)}`:''),'');continue}
  seg.forEach((x,i)=>{const nh=c==='nhan',web=/website/.test(x[2])&&c==='pre'?', chỉ trên website':'',pre=c==='pre'&&h==='ct5'?' (pre-order)':'';
   if(x[3])add(x[1],'cuoi',`${n}, hạn dùng mã`,h);
   else{add(x[0],nh?'nhan':'dau',nh?`${n}${i?', đợt Tết':''}`:`${n}${pre}${web}`,h);
    if(!nh&&h!=='ct11')add(x[1],'cuoi',`${n}${h==='ct8'?', hạn đăng ký':pre}${web}`,h)}})}
 SP.forEach(s=>{const e=(E[s[5]]=E[s[5]]||[]),o=e.find(x=>x[0]==='ve');o?o[1]+=', '+s[1]:e.push(['ve',s[1],'pre-order'])});
 return Object.entries(E).sort((a,b)=>a[0]<b[0]?-1:1)}
const KN={dau:'Bắt đầu',cuoi:'Ngày cuối',nhan:'Bắt đầu trả hàng',ve:'Hàng dự kiến về',moc:'Mốc Tết'};
function moc(){
 const l=events().filter(([d])=>TH==='01'?d<'2027-02-01':d.slice(5,7)===TH);
 $('#moc').innerHTML=l.map(([d,x])=>`<li class="${d<TODAY?'qua':d===TODAY?'nay':''}"><div class="md"><b>${dm(d)}</b><span>${thu(d)}${d===TODAY?', hôm nay':''}</span></div><ul>${Object.keys(KN).filter(k=>x.some(e=>e[0]===k)).map(k=>`<li><span class="k k-${k}">${KN[k]}</span>${x.filter(e=>e[0]===k).map(e=>e[2]?`<a href="#${e[2]}">${e[1]}</a>`:`<span>${e[1]}</span>`).join('')}</li>`).join('')}</ul></li>`).join('');
 document.querySelectorAll('[data-th]').forEach(b=>{const on=b.dataset.th===TH;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function cam(){
 const t=dn(TODAY),days=[...Array(ND).keys()].map(iso),wk=d=>/CN|T7/.test(thu(d));
 $('#view').innerHTML=`<div class="w pg"><h1>Cẩm nang</h1><p>Lịch chạy, quy tắc chung và các câu hỏi thường gặp khi tư vấn.</p>
 <div class="hd"><h2>Lịch chạy</h2><span>31/12/2026–31/03/2027</span></div>
 <div class="bar" style="padding-top:0">${[['01','Tháng 1'],['02','Tháng 2'],['03','Tháng 3']].map(m=>`<button class="ch" data-th="${m[0]}">${m[1]}</button>`).join('')}</div>
 <div class="cal2" id="cal" tabindex="0" aria-label="Lịch từng ngày, kéo ngang để xem"><div class="ci" style="width:calc(var(--lb) + ${ND*DW}px)">
 <div class="cr ch0"><span class="cl">Kéo ngang xem từng ngày</span><div class="cx">${days.map((d,i)=>`<span class="cd${wk(d)?' wk':''}${i===t?' td':''}">${d.slice(8)==='01'||!i?`<em>${d.slice(5,7)==='12'?'T12':'Tháng '+ +d.slice(5,7)}</em>`:''}<small>${thu(d)}</small><b>${+d.slice(8)}</b></span>`).join('')}</div></div>
 ${CAL.map(([g,rows])=>`<div class="cr cg"><span class="cl">${g}</span><div class="cx"></div></div>${rows.map(([n,h,c,seg])=>`<${h?`a href="#${h}"`:'div'} class="cr"><span class="cl">${n}</span><div class="cx">${seg.map(x=>{const a=dn(x[0]),k=dn(x[1])-a+1,long=k*DW>x[2].length*8+16;return`<i class="c-${c}${x[3]?' nh':''}" style="left:${a*DW}px;width:${k*DW}px">${long?`<span>${x[2]}</span>`:''}</i>${long?'':`<u style="left:${(a+k)*DW+6}px">${x[2]}</u>`}`}).join('')}</div></${h?'a':'div'}>`).join('')}`).join('')}
 ${t>=0&&t<ND?`<div class="cn" style="left:calc(var(--lb) + ${t*DW}px)"></div>`:''}</div></div>
 <h3 class="mh3">Mốc từng ngày</h3><ol class="moc" id="moc"></ol>
 <div class="cam"><div><div class="hd"><h2>Quy tắc chung</h2></div><ol class="rl">${RULES.map(r=>`<li><span>${r}</span></li>`).join('')}</ol></div><div><div class="hd"><h2>Hỏi nhanh</h2></div>${FAQ.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></div></div>`;
 moc();$('#cal').scrollLeft=Math.max(0,(t>=0&&t<ND&&(TODAY.slice(5,7)===TH||t===0)?t-1:dn(`2027-${TH}-01`))*DW)}

// Demo: màn hình giả lập Odoo và HRM POS để tập thao tác. Không nối với hệ thống thật, khách và mã riêng là giả.
const BAI=[
 {id:'ct1',n:'Khách Quen',de:'Khách có 3 bill, mua ngay 2 chỉ vàng tích luỹ.',sp:'Kim Gia Bảo tích luỹ, 2 chỉ',ct:'KHACH27',ma:'KHACH27',tien:'100.000'},
 {id:'ct5',coc:1,n:'Pre-order vàng',de:'Khách đặt trước 1 miếng Vô Sự Bài.',sp:'Vô Sự Bài, 1 chỉ (pre-order)',ct:'Tet_2027',ma:'TET2027',tien:'100.000'},
 {id:'ct5t',che:1,may:1,n:'Pre-order trang sức',de:'Khách đặt 1 Charm Vô Sự, giá bán trọn gói <b>4.266.970đ</b>.',sp:'Charm Vô Sự (pre-order)',ct:'Tet_2027',ma:'TET2027',tien:'100.000'},
 {id:'ct12',n:'Khách VIP',de:'Khách VIP mua mẫu Tết, đọc mã riêng <b>BTMHDEMO</b>.',sp:'Vô Sự Khánh, 0,1 chỉ',ct:'Tet_VIP_2027',ma:'BTMHDEMO',tien:'150.000'},
 {id:'ct7',n:'Nhận hàng, mua thêm',de:'Khách ra nhận hàng pre-order, mua thêm 1.800.000đ, đọc mã <b>PRE50DEMO123</b>.',sp:'Món mua thêm, 1.800.000đ',ct:'Nhanhang_Tet',ma:'PRE50DEMO123',tien:'50.000'},
 {id:'ct6',n:'KGBG cá nhân hoá',de:'Khách mua 1 miếng Long Phụng (CN).',sp:'Vàng Một Đời Chung Đôi, Long Phụng (CN)',tien:'150.000',may:1},
 {id:'ct14',n:'Tiền công 24K',de:'Khách mua 1 vòng 24K, tiền công niêm yết 4.500.000đ.',sp:'Vòng vàng 24K, tiền công 4.500.000đ',ct:by.ct14.op.ct,ma:'TC24K3TR',tien:'1.500.000'},
 {id:'loi',n:'Máy báo lỗi',de:'Khách Quen đã có 1 bill được giảm trong hôm nay, giờ mua thêm 1 chỉ vàng tích luỹ.',sp:'Kim Gia Bảo tích luỹ, 1 chỉ',ct:'KHACH27',ma:'KHACH27',tien:'50.000',loi:'Khách đã dùng ưu đãi này cho 1 bill trong hôm nay'},
 {id:'huy',n:'Huỷ voucher',de:'Đơn đã áp KHACH27 nhưng khách đổi ý. Huỷ voucher để trả lượt cho khách.',sp:'Kim Gia Bảo tích luỹ, 2 chỉ',ct:'KHACH27',ma:'KHACH27',tien:'100.000',may:1}];
const CHE={gia:4266970,kl:2330936,cong:1936034};
const DS=()=>[KH27,by.ct5.op,by.ct12.op,by.ct7.op,by.ct13.op,by.ct14.op];
let D={m:'',b:'ct1',goi:true};
const bai=()=>BAI.find(x=>x.id===D.b),bais=()=>BAI.filter(x=>D.m==='may'||!x.may);
function moi(o={}){D={m:D.m||MAY,b:D.b,goi:D.goi,...o};if(!bais().some(x=>x.id===D.b))D.b='ct1';const b=bai(),od=D.m==='may';Object.assign(D,{loai:'',giu:false,aug:false,cong:0,coc:0,s:od&&b.che?'che':od&&b.coc?'coc':'phieu',tab:'sp',ct:'',go:'',mo:false,ma:'',ok:false,chon:false,row:D.b==='huy'?'ap':'',e:0,msg:'',xong:''})}
// Nút cần bấm tiếp theo và lời nhắc
function ke(){const b=bai();if(D.xong)return['',''];
 const maOk=D.ma.trim().toUpperCase()===b.ma,
  CT=['ct',D.m==='app'?`Ô Chương trình: chọn <b>${b.ct}</b>`:D.mo&&D.go?`Chọn <b>${b.ct}</b> trong danh sách vừa hiện`:`Ô Mã chương trình: gõ hoặc chạm để chọn <b>${b.ct}</b>`],MA=['ma',`Ô mã voucher: nhập <b>${b.ma}</b>`];
 if(D.m==='app'){if(D.s==='phieu')return D.row?['tt','Áp xong rồi. Bấm <b>Tiếp tục</b> để thanh toán']:['vc','Bấm <b>Sử dụng Voucher</b>'];
  return!maOk?MA:D.ct!==b.ct?CT:['ap','Bấm <b>Áp dụng voucher hệ thống ngoài</b>']}
 if(D.s==='coc')return['lpb','Phiếu cọc đã có khách và sản phẩm. Bấm <b>Lập phiếu bán</b>'];
 if(D.s==='che')return D.loai!=='Hàng sẵn mẫu'?['loai','Loại sản phẩm: chọn <b>Hàng sẵn mẫu</b>']:!D.giu?['giu','Tích <b>Giữ đơn giá/chỉ</b>']:D.cong!==CHE.cong?['cong',`Tiền công = ${dots(CHE.gia)} − ${dots(CHE.kl)} = <b>${dots(CHE.cong)}</b>`]:D.coc!==CHE.gia?['coc',`Số tiền đặt cọc bằng Thành tiền: <b>${dots(CHE.gia)}</b>`]:['pct','Bấm <b>Phiếu chế tác</b>'];
 if(D.s==='che2'&&!D.aug)return['aug','Bấm <b>Tạo đơn Augges</b>'];
 if(D.s==='che2')return['pdc','Bấm <b>Phiếu đặt cọc</b> để vào phiếu'];
 if(D.s==='loi')return['dong','Đọc kỹ câu báo lỗi, rồi bấm <b>Đóng</b>'];
 if(b.id==='ct6')return D.s==='km'?(D.chon?['kmok','Bấm <b>Xác nhận</b>']:['chon','Tích chọn <b>KGBG_canhan_hoa</b>']):D.s==='phieu'?['km','Bấm <b>Áp dụng CTKM</b>. Chương trình này không nhập mã']:['dong','Đóng hộp này. KGBG cá nhân hoá dùng nút Áp dụng CTKM'];
 if(D.s==='km')return['dong','Đóng hộp này, chương trình này dùng nút Sử dụng Voucher'];
 if(D.s==='hoi')return['ok','Bấm <b>Ok</b> để hoàn voucher'];
 if(b.id==='huy'&&D.s==='phieu')return D.tab==='v'?['hv','Bấm <b>Hủy voucher</b> ở cuối dòng']:['tabv','Mở tab <b>Voucher hệ thống ngoài</b>'];
 if(D.s==='phieu')return D.row?['tabv','Mở tab <b>Voucher hệ thống ngoài</b> để kiểm tra']:['vc','Bấm <b>Sử dụng Voucher</b>'];
 if(D.s==='d1')return['ngoai','Bấm <b>Sử dụng voucher hệ thống ngoài</b>'];
 return D.ct!==b.ct?CT:!maOk?MA:!D.ok?['kt','Bấm <b>Kiểm tra voucher/quà</b>']:['ap','Khung xanh đúng số tiền thì bấm <b>Áp dụng voucher/quà ngoài</b>']}
const nut=(k,t,c='')=>`<button type="button" class="ob ${c}" data-dm="${k}">${t}</button>`;
const nap=(k,t,c='')=>`<button type="button" class="ab ${c}" data-dm="${k}">${t}</button>`;
const hop=(t,b,f)=>`<div class="om"><div class="ox" role="group" aria-label="${t}"><div class="oh">${t}<button type="button" class="dx" data-dm="dong" aria-label="Đóng">✕</button></div><div class="obd">${b}</div><div class="of">${f}</div></div></div>`;
const goiY=()=>{const l=DS().filter(o=>fold(o.ct).includes(fold(D.go)));return`<div class="ds" ${D.mo?'':'hidden'}>${l.map(o=>`<button type="button" data-dct="${o.ct}">${o.ct}</button>`).join('')||'<span>Không có chương trình này</span>'}</div>`};
function may(){const b=bai();
 const bar=`<div class="ot"><b>POS</b><span>Đơn hàng</span><span>Sản phẩm</span><span>Báo cáo</span></div>`;
 if(D.s==='coc')return odDau('Phiếu cọc vàng tích trữ','PCVTT/DEMO/00001',nut('lpb','Lập phiếu bán','p')+nut('ktt','Kiểm tra tồn kho','p'))+`<div class="ob2"><p><span>Khách hàng</span>Khách Demo</p><p><span>Số điện thoại</span>0900 000 000</p></div><div class="otb"><button type="button" class="on">Sản phẩm</button></div><div class="dp"><p>${b.sp}</p></div>`;
 if(D.s==='che')return odDau('Phiếu chế tác','New',nut('pct','Phiếu chế tác','p'))+`<div class="dche"><label class="dl"><b>Loại sản phẩm</b><select data-dm="loai" data-di="loai">${['','Hàng đặt mẫu mới','Hàng sẵn mẫu'].map(x=>`<option${D.loai===x?' selected':''}>${x}</option>`).join('')}</select></label><label class="dgiu"><input type="checkbox" data-dm="giu" data-di="giu"${D.giu?' checked':''}> <b>Giữ đơn giá/chỉ</b></label><p class="dsp">${b.sp}<small>Hàm lượng 41,7. Khối lượng đúng theo mẫu</small></p><label class="dl"><b>Tiền công (Tạm tính)</b><input data-dm="cong" data-di="cong" inputmode="numeric" value="${D.cong?dots(D.cong):''}" placeholder="0" autocomplete="off"></label><div class="dt"><span>Tổng tiền kim loại</span><b>${dots(CHE.kl)}</b></div><div class="dt"><span>Thành tiền (tạm tính)</span><b id="dtt">${dots(CHE.kl+D.cong)}</b></div><label class="dl"><b>Số tiền đặt cọc</b><input data-dm="coc" data-di="coc" inputmode="numeric" value="${D.coc?dots(D.coc):''}" placeholder="0" autocomplete="off"></label></div>`;
 if(D.s==='che2')return bar+`<div class="or">${nut('aug','Tạo đơn Augges','p')}${nut('pdc','Phiếu đặt cọc')}</div><div class="ob2"><p><span>Trạng thái</span>Chờ đặt cọc</p><p><span>Sản phẩm</span>${b.sp}</p></div>`;
 if(D.s==='d1')return bar+hop('Áp dụng Voucher',`<label class="dl"><b>Mã Voucher</b><input data-di="nb" placeholder="Nhập mã voucher mua hàng" autocomplete="off"></label><label class="dl"><b>Mã promotion</b><input placeholder="Nhập mã khuyến mại" autocomplete="off"></label>${nut('ngoai','Sử dụng voucher hệ thống ngoài')}`,nut('nbok','Xác nhận','p')+nut('dong','Hủy'));
 if(D.s==='d2')return bar+hop('Sử dụng Voucher',`<h6>VOUCHER HỆ THỐNG NGOÀI</h6><div class="dl"><label for="dct"><b>Mã chương trình</b></label><input id="dct" data-dm="ct" data-di="ct" value="${esc(D.go)}" placeholder="Gõ để tìm chương trình" autocomplete="off" autocapitalize="off" spellcheck="false"><div id="dds">${goiY()}</div></div><label class="dl"><b>Mã voucher</b><input id="dma" data-dm="ma" data-di="ma" value="${esc(D.ma)}" placeholder="Nhập mã voucher" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>${nut('kt','Kiểm tra voucher/quà')}${D.ok?`<div class="ok2">Voucher có thể áp dụng. Tổng tiền giảm: ${b.tien}</div>`:''}`,nut('ap','Áp dụng voucher/quà ngoài','p')+nut('lui','Quay lại voucher nội bộ')+nut('dong','Hủy'));
 if(D.s==='km')return bar+hop('Chọn chương trình khuyến mãi',`<h6>CHƯƠNG TRÌNH KHUYẾN MÃI</h6>${b.id==='ct6'?`<button type="button" class="dk" data-dm="chon" aria-pressed="${D.chon}"><span class="cb${D.chon?'':' t'}">${D.chon?'✓':''}</span><b>KGBG_canhan_hoa</b><mark>Đang hoạt động</mark></button>`:'<p>Không có chương trình phù hợp với đơn này.</p>'}`,nut('kmok','Xác nhận','p')+nut('dong','Hủy'));
 if(D.s==='loi')return bar+hop('Thao tác không hợp lệ',`<p>${D.loi}</p>`,nut('dong','Đóng','p'));
 if(D.s==='hoi')return bar+hop('Xác nhận','<p>Hoàn voucher này trên hệ thống ngoài và gỡ tiền giảm khỏi phiếu?</p>',nut('ok','Ok','p')+nut('dong','Hủy'));
 const ck=D.row==='ap'||D.row==='km'?b.tien:'0';
 return`${bar}<div class="oc2"><i>Mới</i><span><u>${b.coc||b.che?'Phiếu cọc vàng tích trữ':'Đơn hàng'}</u>${b.coc||b.che?'PCVTT':'PBH'}/DEMO/00001</span></div><div class="or">${nut('sai-lui','Quay lại')}${nut('km','Áp dụng CTKM','p')}${nut('vc','Sử dụng Voucher','p')}${nut('xoa','Xóa CTKM')}${nut('ttoan','Chuyển thanh toán','p')}</div>
 <div class="ob2"><p><span>Khách hàng</span>Khách Demo</p><p><span>Số điện thoại</span>0900 000 000</p></div>
 <div class="otb">${[['tabsp','Sản phẩm',D.tab==='sp'],['tabv','Voucher hệ thống ngoài',D.tab==='v']].map(x=>`<button type="button" data-dm="${x[0]}" class="${x[2]?'on':''}" aria-pressed="${x[2]}">${x[1]}</button>`).join('')}</div>
 ${D.tab==='sp'?`<div class="dp"><p>${b.sp}</p>${D.row==='km'?'<p><small>Khuyến mãi áp dụng</small>KGBG_canhan_hoa</p>':''}</div>`:D.row&&D.row!=='km'?`<div class="ov"><p><small>Mã voucher</small>${b.ma}</p><p><small>Mã chương trình</small>${b.ct}</p><p><small>Tiền giảm</small>${b.tien}</p><p><small>Trạng thái</small><mark class="${D.row==='ho'?'g':''}">${D.row==='ho'?'Đã hoàn':'Đã áp dụng'}</mark></p>${D.row==='ap'?`<p>${nut('hv','Hủy voucher')}</p>`:''}</div>`:'<div class="dp"><p class="mut">Chưa có voucher</p></div>'}
 <div class="dt"><span>Tổng CK</span><b>${ck} đ</b></div>`}
function dtApp(){const b=bai(),T=D.to?`<div class="ag${D.to[0]?'':' do'}" role="alert">${D.to[1]}</div>`:'';
 return apKhung(`${T}<p class="dpa">${b.sp}</p><b class="al">Chương trình khuyến mãi khả dụng</b><p class="ak">Không có chương trình khuyến mãi khả dụng</p>${D.row?`<div class="dt"><span>Voucher đã áp</span><b>-${b.tien} đ</b></div>`:''}<div class="ad">${D.row?nap('tt','Tiếp tục')+nap('vc','Sử dụng Voucher','w'):nap('vc','Sử dụng Voucher','w')+nap('auto','Tự động áp dụng CTKM phù hợp')}</div>${D.s==='d2'?`<div class="am"><div class="ax" role="group" aria-label="Sử dụng Voucher"><b class="at">Sử dụng Voucher</b><label><small>Mã voucher</small><input id="dma" class="af" data-dm="ma" data-di="ma" value="${esc(D.ma)}" placeholder="Nhập mã voucher" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><label><small>Chương trình voucher hệ thống ngoài</small><select class="af" data-dm="ct" data-di="sel"><option value="">Chọn chương trình</option>${DS().map(o=>`<option value="${o.ct}"${D.ct===o.ct?' selected':''}>${o.ten}</option>`).join('')}</select></label>${nap('odoo','Áp dụng voucher')}${nap('ap','Áp dụng voucher hệ thống ngoài')}${nap('dong','Hủy','v')}</div></div>`:''}`)}
function nhac(){const[k,t]=ke(),b=bai(),g=$('#dg');
 document.querySelectorAll('#dsim .nx').forEach(x=>x.classList.remove('nx'));
 if(D.goi&&k){const ds=k==='ct'&&D.mo&&document.querySelector(`#dsim [data-dct="${b.ct}"]`);(ds||document.querySelector(`#dsim .of [data-dm="${k}"]`)||document.querySelector(`#dsim [data-dm="${k}"]`))?.classList.add('nx')}
 g.className='dg'+(D.xong?' ok':D.msg?' sai':'');
 const bs=bais(),i=bs.findIndex(x=>x.id===D.b),n=bs[i+1];
 g.innerHTML=D.xong?`<p><b>Xong bài.</b> ${D.xong}${D.goi?'':` Bấm sai ${D.e} lần.`}</p><div class="dn"><button type="button" data-dm="lai">Làm lại</button>${n?`<button type="button" data-dbai="${n.id}">Bài tiếp: ${n.n}</button>`:D.goi?'<button type="button" data-dm="tu">Thử không gợi ý</button>':''}</div>`
  :`${D.msg?`<p>${D.msg}</p>`:''}<p>${D.goi?t:D.msg?'':'Tự thao tác trên màn hình dưới đây.'}</p>`}
function sim(){$('#dsim').innerHTML=D.m==='may'?`<div class="fig od">${may()}</div>`:`<div class="fig apw">${dtApp()}</div>`;nhac()}
function demo(){if(!D.s)moi();const b=bai();
 $('#view').innerHTML=`<section class="tt dm"><div class="w"><h1>Thao tác Odoo</h1>${tabs('demo')}
 <div class="dh"><div class="may" role="group" aria-label="Máy để thử">${[['may','Odoo'],['app','HRM POS']].map(x=>`<button type="button" class="ch${D.m===x[0]?' on':''}" data-dmay="${x[0]}" aria-pressed="${D.m===x[0]}">${x[1]}</button>`).join('')}</div><label class="gy"><input type="checkbox" id="dgoi" ${D.goi?'checked':''}> Gợi ý nút bấm</label></div>
 <div class="tp" role="group" aria-label="Bài thử">${bais().map(x=>`<button type="button" data-dbai="${x.id}" class="${D.b===x.id?'on':''}" aria-pressed="${D.b===x.id}"><b>${x.n}</b><small>${x.id==='ct14'?x.ma:x.ct||(x.id==='ct6'?'không nhập mã':'')}</small></button>`).join('')}</div>
 <div class="tb"><div class="tc"><p class="de"><b>Tình huống:</b> ${b.de}</p><div id="dg" class="dg" role="status"></div></div><div id="dsim"></div><p class="mut thu">Bản thử, không tạo đơn thật. Khách và mã riêng đều là ví dụ.</p></div></div></section>`;sim()}
function sai(m){D.e++;D.msg=m;sim()}
function bao(m,t){D.e++;D.msg=t||'';if(D.m==='app'){D.to=[0,`Áp dụng voucher thất bại<br>${m}`];D.s='phieu'}else{D.loi=m;D.s='loi';D.ve='d2'}sim()}
// Kiểm tra chương trình và mã như máy thật: đúng trả về true
function soat(){const b=bai(),ma=D.ma.trim().toUpperCase();
 if(!D.ct){sai(`Chưa chọn chương trình. ${D.m==='may'?'Gõ rồi phải chọn một dòng trong danh sách hiện ra.':'Chọn ở ô Chương trình voucher hệ thống ngoài.'}`);return}
 if(D.ct!==b.ct){sai(`Chưa đúng chương trình. Tình huống này chọn <b>${b.ct}</b>.`);return}
 if(ma!==b.ma){b.ct==='KHACH27'?bao(ma?LOI[1][1]:LOI[0][1],'Mã cần nhập là <b>KHACH27</b>.'):b.ct==='Nhanhang_Tet'?bao(ma?LOI[5][1]:LOI[4][1],`Nhập đúng mã khách đọc: <b>${b.ma}</b>.`):sai(`Mã chưa đúng. Nhập <b>${b.ma}</b>.`);return}
 if(b.loi){D.hn=1;if(D.m==='app'){D.to=[0,'Áp dụng voucher thất bại<br>'+b.loi];D.s='phieu';D.xong=XL}else{D.loi=b.loi;D.s='loi'}D.msg='';sim();return}
 return true}
const XL='Bill này không được giảm, không hứa với khách. Nếu bill trước đã bỏ hoặc làm lại thì huỷ voucher ở bill cũ trước để trả lượt.';
function bam(k){const b=bai();D.msg='';if(k==='lai'||k==='tu'){moi(k==='tu'?{goi:false,b:'ct1'}:{});return demo()}
 if(D.xong&&!/^tab/.test(k))return;
 if(D.m==='app'&&k!=='tt')D.to=null;
 const A={
  vc(){if(D.row)return sai('Đơn đã có voucher rồi, không áp thêm.');if(D.m==='may'&&b.id==='ct6')return sai('KGBG cá nhân hoá không nhập mã. Bấm <b>Áp dụng CTKM</b>.');D.s=D.m==='may'?'d1':'d2'},
  km(){if(D.row)return sai('Đơn đã có ưu đãi rồi, không áp thêm.');if(b.id!=='ct6')D.e++,D.msg='Chương trình này không nằm ở Áp dụng CTKM. Đóng hộp này rồi bấm <b>Sử dụng Voucher</b>.';D.s='km';D.chon=false},
  lpb(){D.s='phieu'},ktt(){return sai('Không phải bước này. Bấm <b>Lập phiếu bán</b>.')},aug(){D.aug=true},pdc(){if(!D.aug)return sai('Bấm <b>Tạo đơn Augges</b> trước, rồi mới vào Phiếu đặt cọc.');D.s='phieu'},
  pct(){if(D.loai!=='Hàng sẵn mẫu')return sai('Loại sản phẩm phải là <b>Hàng sẵn mẫu</b>.');if(!D.giu)return sai('Chưa tích <b>Giữ đơn giá/chỉ</b>. Bỏ qua bước này thì phiếu cọc không áp được CT5.');if(D.cong!==CHE.cong)return sai('Tiền công chưa đúng. Lấy giá bán trọn gói trừ Thành tiền lúc chưa có tiền công.');if(D.coc!==CHE.gia)return sai('Số tiền đặt cọc phải bằng <b>Thành tiền (tạm tính)</b>.');D.s='che2'},
  ngoai(){D.s='d2'},lui(){D.s='d1'},nbok(){return sai('Hai ô này dành cho voucher nội bộ. Bấm <b>Sử dụng voucher hệ thống ngoài</b>.')},
  chon(){D.chon=!D.chon},kmok(){if(b.id!=='ct6')return sai('Không có chương trình để xác nhận. Đóng hộp này rồi bấm <b>Sử dụng Voucher</b>.');if(!D.chon)return sai('Chưa tích chọn KGBG_canhan_hoa.');D.s='phieu';D.row='km';D.xong='Tổng CK đã lên 150.000đ cho 1 sản phẩm.'},
  kt(){if(!soat())return 1;D.ok=true},
  ap(){if(!soat())return 1;D.s='phieu';D.row='ap';D.tab='sp';if(D.m==='app')D.to=[1,'Áp dụng voucher thành công']},
  tabsp(){D.tab='sp'},tabv(){D.tab='v';if(D.row==='ap'&&b.id!=='huy')D.xong=`Dòng voucher ghi Đã áp dụng, giảm ${b.tien}đ.`},
  hv(){if(b.id!=='huy')return 1;D.s='hoi'},ok(){D.s='phieu';D.row='ho';D.xong='Dòng voucher ghi Đã hoàn, khách được trả lượt. Sửa đơn xong thì áp mã lại từ đầu.'},
  dong(){if(D.s==='loi'){if(D.hn){D.s='phieu';D.xong=XL}else D.s='d2'}else D.s='phieu'},
  tt(){D.xong=`Đã áp ${b.tien}đ và chuyển sang thanh toán.`},
  auto(){return sai('Nút này không áp được chương trình đang cần. Bấm <b>Sử dụng Voucher</b>.')},
  odoo(){return sai('Nút này dành cho voucher Odoo. Bấm <b>Áp dụng voucher hệ thống ngoài</b>.')},
  ttoan(){return sai(D.row?'Kiểm tra dòng voucher trước, rồi mới chuyển thanh toán.':'Đơn chưa có ưu đãi, chưa chuyển thanh toán.')},
  xoa(){return sai(b.id==='huy'?'Voucher hệ thống ngoài huỷ ở tab <b>Voucher hệ thống ngoài</b>.':'Nút này xoá khuyến mãi, không phải bước này.')},
  'sai-lui'(){return sai('Nút này thoát khỏi đơn, không phải bước này.')}};
 if(!A[k])return;const s=D.s;if(!A[k]())sim();
 if(D.s!==s||D.xong){const g=$('#dg');if(g.getBoundingClientRect().top<60)g.scrollIntoView({block:'start'})}}
document.addEventListener('click',e=>{const t=e.target.closest?.('[data-dm],[data-dct],[data-dmay],[data-dbai]');
 if(cur!=='demo')return;
 if(!t){if(D.mo&&!e.target.closest('.dl')){D.mo=false;$('#dds')&&($('#dds').innerHTML=goiY());nhac()}return}
 const d=t.dataset;
 if(d.dct){D.ct=D.go=d.dct;D.mo=false;D.ok=false;D.msg='';sim()}
 else if(d.dmay){moi({m:d.dmay});demo()}
 else if(d.dbai){moi({b:d.dbai});demo();const x=$(`.tp [data-dbai=${d.dbai}]`);x.scrollIntoView({block:'nearest',inline:'center'})}
 else if(t.matches('input,select')){if(d.dm==='ct'&&D.m==='may'&&!D.mo){D.mo=true;$('#dds').innerHTML=goiY();nhac()}}
 else bam(d.dm)});
document.addEventListener('focusin',e=>{if(cur==='demo'&&e.target.id==='dct'&&!D.mo){D.mo=true;if(D.ct)D.go=D.ct;$('#dds').innerHTML=goiY();nhac()}});
document.addEventListener('input',e=>{if(cur!=='demo')return;const t=e.target,k=t.dataset.di;
 if(t.id==='dgoi'){D.goi=t.checked;nhac();return}
 if(k==='loai')D.loai=t.value;else if(k==='giu')D.giu=t.checked;else if(k==='cong'||k==='coc'){D[k]=+t.value.replace(/\D/g,'');t.value=D[k]?dots(D[k]):'';if(k==='cong')$('#dtt').textContent=dots(CHE.kl+D.cong)}
 else if(k==='ma'){D.ma=t.value}else if(k==='ct'){D.go=t.value;D.mo=true;D.ct='';$('#dds').innerHTML=goiY()}else if(k==='sel'){D.ct=t.value}else return;
 D.msg='';if(D.ok){D.ok=false;document.querySelector('#dsim .ok2')?.remove()}nhac()});
// Tra mã, tra tồn: gõ mã hoặc quét camera, đối chiếu danh sách hàng giảm giá còn tồn (ton.js)
const LH=[['','Tất cả'],['n','Nhẫn'],['c','Nhẫn cưới'],['b','Bông tai'],['m','Mặt dây'],['d','Dây cổ'],['v','Vòng, lắc'],['h','Chuỗi đá, ngọc trai'],['o','Ổ kim cương'],['k','Khác']];
const MG=[['','Mọi mức giảm',0,100],['1','Dưới 10%',0,9.99],['2','10–19%',10,19.99],['3','20–29%',20,29.99],['4','Từ 30%',30,100]];
let T={q:'',l:'',g:'',n:20,quet:0};
const chuan=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const TX=TON.map(x=>({x,b:x[0],c:chuan(x[1]),f:fold(x[2]+' '+x[5])}));
// Mã nằm trong chương trình khác: mẫu pre-order Tết (CT5) và KGBG cá nhân hoá (CT6)
const khac=k=>{if(k.length<12)return'';const p=SP.find(s=>s[3].some(c=>chuan(c[1])===k||(s[7]&&k.startsWith(chuan(c[1])))));if(p)return[p[1],'Mẫu Tết Thần Tài, có ưu đãi pre-order.','pre-order','Xem ngày nhận hàng'];const g=by.ct6.sku.find(c=>chuan(c[1])===k);return g?[g[0],'KGBG cá nhân hoá, giảm 150.000đ mỗi sản phẩm.','ct6','Xem chương trình']:''};
// Tìm đúng một món: trùng mã vạch hoặc mã hàng, kể cả khi tem chứa thêm chữ
function dung(s){const k=chuan(s);if(k.length<8)return;return TX.find(t=>t.b===k||t.c===k)||TX.find(t=>k.length>12&&(k.includes(t.c)||new RegExp('(^|\\D)'+t.b+'(\\D|$)').test(s)))}
const pct=n=>`−${String(n).replace('.',',')}%`;
function theMa(t){const x=t.x;return`<div class="tk co"><div class="tkh"><div><small>${[LH.find(l=>l[0]===x[4])[1],x[5]].filter(Boolean).join(', ')}</small><h2>${x[2]}</h2></div><b>${pct(x[3])}</b></div>${skuRow('Mã hàng',x[1])}${skuRow('Mã vạch',x[0])}<p>Có trong danh sách hàng giảm giá còn tồn ngày ${TONN}. Danh sách chưa ghi cửa hàng và số lượng, xem trên Odoo trước khi hẹn khách.</p><a class="cta r" href="#ct13">Cách áp giảm giá, mã SALET1</a></div>`}
function traKq(){const q=T.q,k=chuan(q),d=q&&dung(q),h=$('#tkq');
 const qn=T.quet?'<button class="cta r" id="tq2">Quét mã khác</button>':'';
 if(d){h.innerHTML=theMa(d)+qn;return}
 const kh=q&&khac(k);if(kh){h.innerHTML=`<div class="tk"><h2>${kh[0]}</h2><p>${kh[1]} Không nằm trong danh sách hàng giảm giá.</p><a class="cta r" href="#${kh[2]}">${kh[3]}</a></div>${qn}`;return}
 const w=fold(q).split(/\s+/).filter(Boolean),g=MG.find(m=>m[0]===T.g);
 const r=TX.filter(t=>(!T.l||t.x[4]===T.l)&&t.x[3]>=g[2]&&t.x[3]<=g[3]&&(!q||(k.length>2&&/\d/.test(k)&&(t.b.includes(k)||t.c.includes(k)))||w.every(a=>t.f.includes(a)||t.c.includes(chuan(a)||'~')))).sort((a,b)=>b.x[3]-a.x[3]);
 const ma=/\d{5}/.test(k);
 h.innerHTML=r.length?`<div class="hd"><h2>${r.length} mã</h2><span>giảm nhiều xếp trước</span></div><div class="tl">${r.slice(0,T.n).map(t=>`<button data-tma="${t.b}"><span><b>${t.x[2]}</b><small>${t.x[1]}</small><small>${t.b}${t.x[5]?', '+t.x[5]:''}</small></span><em>${pct(t.x[3])}</em></button>`).join('')}</div>${r.length>T.n?`<button class="cta" id="tthem">Xem thêm ${Math.min(40,r.length-T.n)} mã</button>`:''}`
 :`<div class="tk"><h2>Không có trong danh sách giảm giá</h2><p>${q?`${T.quet?'Mã vừa quét':'Đang tìm'}: <b>${esc(q)}</b>. `:''}${ma||T.quet?'Danh sách chỉ gồm hàng đang giảm, nên chưa kết luận được là hết hàng. Xem tồn của mã này trên Odoo.':'Thử bỏ bớt từ, hoặc chọn lại loại hàng và mức giảm.'}</p></div>${qn}`}
function traMa(){$('#view').innerHTML=`<section class="tt tm"><div class="w"><h1>Tra mã, tra tồn</h1><div class="tmo"><div class="find">${IC.find}<input id="tq" type="search" value="${esc(T.q)}" placeholder="Mã hoặc tên hàng" aria-label="Tìm mã vạch, mã hàng hoặc tên hàng" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button id="tx" aria-label="Xoá ô tìm" ${T.q?'':'hidden'}>${IC.x}</button></div><button class="cta" id="tquet"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4M7 8v8M10.5 8v8M14 8v8M17 8v8"/></svg>Quét mã</button></div><p>${TON.length} mã hàng giảm giá còn tồn, danh sách ngày ${TONN}.</p></div></section>
 <div class="w pg" style="padding-top:0"><div class="bar" role="group" aria-label="Loại hàng">${LH.map(l=>`<button class="ch${T.l===l[0]?' on':''}" data-tl="${l[0]}" aria-pressed="${T.l===l[0]}">${l[1]}</button>`).join('')}</div><label class="tmg">Mức giảm <select id="tg">${MG.map(m=>`<option value="${m[0]}"${T.g===m[0]?' selected':''}>${m[1]}</option>`).join('')}</select></label>
 <div id="tkq" aria-live="polite"></div><p class="note w8" style="margin-top:24px">Áp giảm giá qua <a href="#ct13">CT13, sale theo danh mục</a>, mã <b>SALET1</b>, đến hết 15/02. Danh sách này chưa ghi % tính trên tổng giá trị hay tiền công, nên bấm <b>Kiểm tra voucher/quà</b> trên Odoo để lấy số tiền đúng trước khi báo khách. Mỗi bill chỉ một mức cao nhất, không cộng KHACH27.</p></div>`;traKq()}
// Quét camera. Thư viện đọc mã (zxing) chỉ tải khi bấm Quét mã, sau đó dùng được khi mất mạng
let QC=null,ZX;
const napZX=()=>ZX=ZX||new Promise((ok,no)=>{const s=document.createElement('script');s.src='zxing.js';s.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:()=>new URL('zxing.wasm',location.href).href},fireImmediately:true}).then(ok,no)};s.onerror=no;document.head.append(s)}).catch(e=>{ZX=null;throw e});
const docMa=async im=>(await ZXingWASM.readBarcodes(im,{formats:['Code128','Code39','Code93','EAN13','EAN8','ITF','QRCode','DataMatrix'],tryHarder:true,maxNumberOfSymbols:4})).filter(r=>r.isValid&&r.text).map(r=>r.text.trim());
// Mã vạch chỉ đọc được khi gần thẳng, nên xoay thử nhiều góc để tem nằm xéo vẫn đọc được (QR không cần)
const GOC=[0,45,0,60,30,75,15];
function xoay(im,sx,sy,w,h,g,to){const s=Math.min(1,to/Math.max(w,h)),a=g*Math.PI/180,c=Math.cos(a),n=Math.sin(a),W=w*s,H=h*s,cv=xoay.c=xoay.c||document.createElement('canvas'),x=cv.getContext('2d',{willReadFrequently:true});cv.width=Math.ceil(W*c+H*n);cv.height=Math.ceil(W*n+H*c);x.fillStyle='#888';x.fillRect(0,0,cv.width,cv.height);x.translate(cv.width/2,cv.height/2);x.rotate(a);x.drawImage(im,sx,sy,w,h,-W/2,-H/2,W,H);return x.getImageData(0,0,cv.width,cv.height)}
async function docAnh(f){const im=await new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(f)}),W=im.naturalWidth,H=im.naturalHeight;try{for(const to of[2560,1280])for(const g of[0,45,60,30,75,15]){if(!QC)return[];const r=await docMa(xoay(im,0,0,W,H,g,to));if(r.length)return r;await new Promise(k=>setTimeout(k))}return[]}finally{URL.revokeObjectURL(im.src)}}
function dongQuet(){if(!QC)return;const c=QC;QC=null;clearTimeout(c.h);c.st?.getTracks().forEach(t=>t.stop());c.el.remove();document.body.style.overflow='';$('#tquet')?.focus({preventScroll:true})}
function nhanMa(ds){const m=ds.find(dung)||ds.find(s=>khac(chuan(s)))||ds[0],d=dung(m);dongQuet();navigator.vibrate?.(60);T={...T,q:d?d.b:m,quet:1,l:'',g:''};traMa();$('.tm').scrollIntoView()}
async function moQuet(){dongQuet();const el=document.createElement('div');el.className='qc';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Quét mã sản phẩm');
 el.innerHTML=`<video playsinline muted autoplay></video><div class="qk"></div><p id="qs" role="status">Đang mở camera…</p><div class="qb"><button id="qden" hidden>Bật đèn</button><label>Chụp ảnh mã<input type="file" accept="image/*" capture="environment" id="qf"></label><button id="qdong">Đóng</button></div>`;
 document.body.append(el);document.body.style.overflow='hidden';const c=QC={el},noi=t=>{if(QC===c)el.querySelector('#qs').textContent=t};el.querySelector('#qdong').focus();
 const nap=napZX();nap.catch(()=>noi('Chưa tải được bộ đọc mã. Kiểm tra mạng rồi bấm Quét mã lại.'));
 try{if(!navigator.mediaDevices?.getUserMedia)throw{name:'Khong'};const st=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}});
  if(QC!==c){st.getTracks().forEach(t=>t.stop());return}c.st=st}
 catch(e){noi(e.name==='NotAllowedError'?'Chưa được phép dùng camera. Cho phép camera với trang này trong cài đặt trình duyệt, hoặc bấm Chụp ảnh mã.':'Không mở được camera ở đây. Bấm Chụp ảnh mã, hoặc mở trang bằng Safari, Chrome.');el.classList.add('loi');return}
 const v=el.querySelector('video'),tr=c.st.getVideoTracks()[0],cap=tr.getCapabilities?.()||{};v.srcObject=c.st;v.play().catch(()=>{});
 if(cap.focusMode?.includes('continuous'))tr.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{});
 if(cap.torch){const b=el.querySelector('#qden');b.hidden=false;let on=false;b.onclick=()=>{on=!on;tr.applyConstraints({advanced:[{torch:on}]}).catch(()=>{});b.textContent=on?'Tắt đèn':'Bật đèn'}}
 try{await nap}catch{return}noi('Đưa mã vạch hoặc mã QR trên tem vào khung');
 let n=0,cu='';const kh=el.querySelector('.qk');
 const lap=async()=>{if(QC!==c)return;if(v.videoWidth&&v.readyState>1){const ca=n%7===2,g=GOC[ca?(n/7|0)%7:n%7];n++;
   // Cắt đúng vùng khung trên màn hình; mỗi vòng có một lần đọc cả hình phòng khi tem nằm ngoài khung
   const W=v.videoWidth,H=v.videoHeight,tl=Math.max(v.clientWidth/W,v.clientHeight/H),q=kh.getBoundingClientRect(),d=Math.min(q.width*1.3/tl,W,H),kep=(a,m)=>Math.max(0,Math.min(m,a)),X=kep(W/2+(q.left+q.width/2-v.clientWidth/2)/tl-d/2,W-d),Y=kep(H/2+(q.top+q.height/2-v.clientHeight/2)/tl-d/2,H-d);
   let r=[];try{r=await docMa(ca?xoay(v,0,0,W,H,g,1600):xoay(v,X,Y,d,d,g,1100))}catch{}
   if(QC!==c)return;if(r.length){if(r.some(dung)||r[0]===cu)return nhanMa(r);cu=r[0]}
   if(n===70)noi('Chưa đọc được. Lau ống kính, đổi khoảng cách, bật đèn hoặc bấm Chụp ảnh mã.')}
  c.h=setTimeout(lap,40)};lap()}
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='tg'){T.g=t.value;T.n=20;traKq()}
 if(t.id==='qf'&&t.files[0]){const s=$('#qs');s.textContent='Đang đọc ảnh…';try{await napZX();const r=await docAnh(t.files[0]);if(!QC)return;if(r.length)return nhanMa(r);s.textContent='Ảnh chưa đọc được mã. Chụp gần hơn, đủ sáng, tem không bị cong.'}catch{if(QC)s.textContent='Chưa đọc được ảnh. Kiểm tra mạng rồi thử lại.'}t.value=''}});
document.addEventListener('input',e=>{if(e.target.id==='tq'){T.q=e.target.value.trim();T.n=20;T.quet=0;$('#tx').hidden=!T.q;traKq()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&QC)dongQuet();if(e.key==='Enter'&&e.target.id==='tq')e.target.blur()});
// Trang để mở qua đêm: sang ngày mới thì tải lại để mọi mục chạy theo ngày hiện tại
const sangNgay=()=>{const n=new Date;if(!document.hidden&&`${n.getFullYear()}-${pad(n.getMonth()+1)}-${pad(n.getDate())}`!==TODAY)location.reload()};
document.addEventListener('visibilitychange',sangNgay);addEventListener('pageshow',sangNgay);setInterval(sangNgay,30000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&QC&&QC.st)dongQuet()});
document.addEventListener('click',e=>{const t=e.target.closest?.('button');if(!t)return;
 if(t.id==='tquet'||t.id==='tq2')moQuet();else if(t.id==='qdong')dongQuet();else if(t.id==='tx'){T.q='';T.quet=0;T.n=20;traMa();$('#tq').focus()}
 else if(t.id==='tthem'){T.n+=40;traKq()}
 else if(t.dataset.tl!==undefined){T.l=t.dataset.tl;T.n=20;if(T.q&&dung(T.q))T.q='';const x=$('.bar').scrollLeft;traMa();$('.bar').scrollLeft=x}
 else if(t.dataset.tma){const d=TX.find(y=>y.b===t.dataset.tma),s=t.nextElementSibling;if(s?.classList.contains('tk'))s.remove();else{document.querySelectorAll('.tl .tk').forEach(y=>y.remove());t.insertAdjacentHTML('afterend',theMa(d))}}});
const V={'tra-cuu':home,tinh,'pre-order':pre,'tu-van':tuvan,odoo:maloi,app:maloi,demo:()=>{moi();demo()},'tra-ma':traMa,'cam-nang':cam};let cur='',lastY=0;
function route(){
 dongQuet();
 const h=location.hash.slice(1).replace('ma-loi','odoo'),v=V[h]?h:'tra-cuu',o=v==='tra-cuu'&&(by[h]||/^(gold|dat|nt|ts24|tsvt|cn|tet|tetn)-(moi|quen|than|vip)$/.test(h))?h:'',same=cur==='tra-cuu'&&v===cur;
 if(o!==open&&!(open.split('-')[0]===o.split('-')[0]))Q=1;open=o;
 if(same)panel();else{document.body.style.overflow='';if(v==='odoo'||v==='app'){MAY=v==='app'?'app':'may';try{localStorage.setItem('ctkm-may',MAY)}catch{}}V[v]();cur=v;scrollTo(0,v==='tra-cuu'?lastY:0);}
 if(o&&!wide())$('#pn').focus({preventScroll:true});
 document.querySelectorAll('#nav a').forEach(a=>{const on=a.hash==='#'+(v==='tu-van'?'pre-order':v==='app'||v==='demo'?'odoo':v);a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 document.title=(by[o]?`CT${by[o].no}. ${by[o].n}`:{tinh:'Tính nhiều món','pre-order':'Pre-order','tu-van':'Tư vấn và chốt đơn',odoo:'Thao tác Odoo',app:'Thao tác Odoo trên điện thoại',demo:'Demo thao tác','tra-ma':'Tra mã, tra tồn','cam-nang':'Cẩm nang'}[v]||'Tra nhanh')+' | BTMH CTKM Guide'}
addEventListener('scroll',()=>{if(cur==='tra-cuu')lastY=scrollY},{passive:true});addEventListener('resize',()=>{if(cur==='tra-cuu')document.body.style.overflow=open&&!wide()?'hidden':''});
let tt;const toast=m=>{const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)};
async function copy(t,m){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok)return toast('Không sao chép được, hãy gõ tay: '+t)}toast(m||'Đã sao chép '+t)}
const redo=()=>{const y=scrollY,f=document.activeElement?.id;tinh();scrollTo(0,y);if(f)document.getElementById(f)?.focus({preventScroll:true})};
// Nhấn giữ +/−: sau 0,4 giây tự tăng giảm liên tục, càng giữ càng nhanh
let held=false,ht;const stop=()=>{clearTimeout(ht);ht=0;if(held)setTimeout(()=>{if(!ht)held=false},350)};
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('.nb button');stop();held=false;if(!b||e.button)return;let n=0;
 const go=()=>{if(!b.isConnected)return stop();held=true;bump(b);n++;ht=setTimeout(go,n<8?130:n<25?70:40)};ht=setTimeout(go,400)});
for(const k of['pointerup','pointercancel','blur'])addEventListener(k,stop);document.addEventListener('visibilitychange',stop);
document.addEventListener('pointerout',e=>{if(ht&&e.target.closest?.('.nb button')&&!e.relatedTarget?.closest?.('.nb button'))stop()});
document.addEventListener('contextmenu',e=>{if(e.target.closest('.nb button'))e.preventDefault()});
// Lần chạm thứ hai trong 400ms vào nút +/−: chặn phóng to của iPhone và tự bấm thay
let tapT=0;document.addEventListener('touchend',e=>{const b=e.target.closest?.('.nb,.num,.qq'),n=Date.now(),fast=n-tapT<400;tapT=n;if(held&&b){e.cancelable&&e.preventDefault();return}if(!b||!fast||e.touches.length||!e.cancelable||e.target.closest('input'))return;e.preventDefault();e.target.closest('button')?.click()},{passive:false});
document.addEventListener('click',e=>{const t=e.target,b=t.closest('button');
 if(t.id==='sd'){location.hash='tra-cuu';return}const gl=t.closest('a[data-go]');if(gl){MAY=gl.dataset.go;try{localStorage.setItem('ctkm-may',MAY)}catch{}}
 if(!b)return;if(held&&b.closest('.nb')){held=false;return}const d=b.dataset;
 if(d.copy)copy(d.copy,d.m);
 else if(d.close!==undefined)location.hash='tra-cuu';
 else if(d.k){S.k=d.k;try{localStorage.setItem('ctkm-noi',d.k)}catch{}document.querySelectorAll('[data-k]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});results()}
 else if(b.id==='tcadd'){S.cong.push(0);redo();document.querySelector(`[data-tc="${S.cong.length-1}"]`)?.focus()}
 else if(d.q||d.n)bump(b);
 else if(d.qs)qty(+d.qs);
 else if(b.id==='clr'){F.q='';$('#q').value='';results();$('#q').focus()}
 else if(d.lo){LD=d.lo;if(cur==='tra-cuu')panel(1);else thaotac()}
 else if(d.may){MAY=d.may;try{localStorage.setItem('ctkm-may',MAY)}catch{}if(cur==='tra-cuu')panel(1);else thaotac()}
 else if(d.oc){OC=d.oc;thaotac();const x=$(`[data-oc=${OC}]`);x.focus({preventScroll:true});x.scrollIntoView({block:'nearest',inline:'center'})}
 else if(d.lt!==undefined){LT=d.lt;loi()}
 else if(d.th){TH=d.th;moc();$('#cal').scrollTo({left:dn(`2027-${TH}-01`)*DW,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if(d.b!==undefined){B=d.b;const y=scrollY;pre();scrollTo(0,y)}
 else if(d.s){S[d.s]=d.s==='b'?+d.v:d.v;if(d.s==='k')try{localStorage.setItem('ctkm-noi',d.v)}catch{}document.querySelectorAll(`[data-s=${d.s}]`).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});out()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='qty'){const v=parseFloat(t.value.replace(',','.'));if(v>0)qty(v,1)}else if(t.dataset.g){const k=t.dataset.g;if(k!=='chi'){const e=t.value.length-t.selectionStart;t.value=dots(t.value);const n=Math.max(0,t.value.length-e);t.setSelectionRange(n,n)}G[k]=t.value;const b=t.closest('.pri');$('#gout').innerHTML=priceOut(b.dataset.r,+b.dataset.v)}else if(t.dataset.tc||t.dataset.sv!==undefined){t.value=dots(t.value);const v=num0(t.value);if(t.dataset.tc)S.cong[+t.dataset.tc]=v;else S.salev=v;out()}else if(t.id.startsWith('n-')){const k=t.id.slice(2),v=parseFloat(t.value.replace(',','.'));S[k]=v>0?(k==='cn'?Math.floor(v):v):0;out()}else if(t.dataset.c){S[t.dataset.c]=t.checked;if(t.dataset.c==='vip'&&!t.checked)S.tn=false;/vip|v7|ts24|sale/.test(t.dataset.c)?redo():out()}else if(t.id==='d'&&t.value){S.date=t.value;if(cur==='tra-cuu'){results();$('#d').focus()}else out()}});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(open)location.hash='tra-cuu'}if(e.key==='/'&&!/INPUT/.test(document.activeElement.tagName)){e.preventDefault();if(cur!=='tra-cuu'){location.hash='tra-cuu';setTimeout(()=>$('#q').focus(),60)}else $('#q').focus()}});
addEventListener('hashchange',route);window.claude?.hot?.snapshot?.(()=>({S}));const go=d=>{if(d&&d.S)Object.assign(S,d.S);route()};window.claude?.hot?.ready?window.claude.hot.ready(go):go();
}
