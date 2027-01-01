# Đổi file Excel hàng giảm giá còn tồn thành src/ton.js.  python3 gen_ton.py file.xlsx 01/01/2027
import sys,re,json,openpyxl
R=list(openpyxl.load_workbook(sys.argv[1],data_only=True).active.iter_rows(min_row=1,values_only=True))
assert [str(x).strip() for x in R[0][:4]]==['Mã vạch','Mã hàng','Tên hàng','% giảm giá'],R[0]
L=dict(N1='n',N2='n',CK='c',CN='c',CY='c',BT='b',MA='m',D1='d',D2='d',VT='v',LT='v',D4='v',CT='h',CD='h',CC='h',TR='h',ON='o',OM='o',OK='o')
def ten(n,c):
    if n.strip()=='HL:':return 'Vàng 24K (file chưa ghi tên)'
    if n.startswith('M04('):return 'Ổ mặt kim cương'
    if n.startswith('Mặt kim cương gắn'):return 'Mặt kim cương'
    if n.startswith('Sản phẩm , loại Nhẫn'):return 'Nhẫn gắn đá Emerald'
    n=re.sub(r'\s*\((GX|R15| ?GS4)[^)]*\)','',n);n=re.sub(r'\s*-\s*(41\.7)?$','',n.strip()).strip(' .')
    n=re.sub(r'\b(fs|cbs)$','',n).strip();n=n.replace('mẳt','mặt').replace('trằng','trắng').replace('PC ','phong cách ').replace('kc HK(800)','kim cương HK').replace('cưới CN','cưới công nghệ').replace('Saphia PT','Saphia')
    n=re.sub(r'\bý\b','Ý',n);n=n.replace('Phong Cách','phong cách').replace('Kim Cương','kim cương').replace('Công Nghệ','công nghệ').replace('Công nghệ','công nghệ').replace('Ngọc Trai','ngọc trai').replace('Ngọc trai','ngọc trai').replace('Thạch Anh','thạch anh').replace('Thạch anh','thạch anh')
    return n[0].upper()+n[1:]
o=[];s=set()
for r in R[1:]:
    if not r[0]:continue
    b,c=str(r[0]).strip(),str(r[1]).strip();p=round(float(r[3])*100,1);assert re.fullmatch(r'\d+',b) and 0<p<100 and b not in s,r
    s.add(b);m=re.search(r'V(10|14|18|24|49)|B9',c[4:7]);ch='' if not m else 'Bạc' if m[0]=='B9' else 'Vàng '+{'49':'24'}.get(m[1],m[1])+'K'
    o.append([b,c,ten(str(r[2]),c),int(p) if p==int(p) else p,L.get(c[2:4],'k'),ch])
open('src/ton.js','w').write(f"// Tạo bằng gen_ton.py. [mã vạch, mã hàng, tên, % giảm, loại, chất liệu]\nconst TONN='{sys.argv[2]}';\nconst TON={json.dumps(o,ensure_ascii=False,separators=(',',':'))};\n")
print(len(o),sorted({x[2] for x in o}))
