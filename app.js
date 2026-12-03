const $=s=>document.querySelector(s);
const seed=[
 {id:1,code:"AHU-001",name:"AHU khu vực sản xuất",type:"AHU",zone:"Zone 4",model:"Trane",capacity:"36,000 BTU",status:"running",logs:[{kind:"PM",date:"2026-11-20",technician:"Demo Technician",description:"Kiểm tra lọc gió, dây curoa và dòng điện."}]},
 {id:2,code:"CH-001",name:"Chiller số 1",type:"Chiller",zone:"Phòng máy",model:"Theo máy",capacity:"—",status:"maintenance",logs:[{kind:"Inspection",date:"2026-11-18",technician:"Demo Technician",description:"Kiểm tra áp suất và mạch lạnh."}]},
 {id:3,code:"PAC-01",name:"Precision Air Conditioner",type:"PAC",zone:"Zone 3",model:"Theo máy",capacity:"—",status:"broken",logs:[]},
 {id:4,code:"FFU-001",name:"Fan Filter Unit",type:"FFU",zone:"Cleanroom",model:"—",capacity:"—",status:"running",logs:[]}
];
let assets=JSON.parse(localStorage.getItem("hvac_assets")||"null")||seed;
let current=null,filter="all",lang="vi";
const words={
 vi:{overview:"Tổng quan nhà máy",hello:"Xin chào, kỹ thuật viên",total:"Tổng thiết bị",running:"Hoạt động",maintenance:"Cần bảo trì",broken:"Đang hỏng",recent:"Thiết bị gần đây",seeAll:"Xem tất cả",tipTitle:"Mẹo sử dụng",tipText:"Mở hồ sơ thiết bị để xem lịch sử và ghi nhận bảo trì.",assetManagement:"QUẢN LÝ TÀI SẢN",equipment:"Thiết bị",add:"Thêm",all:"Tất cả",back:"Quay lại",reports:"Báo cáo",maintenanceLog:"Nhật ký bảo trì",reportDesc:"Xuất dữ liệu thiết bị và lịch sử bảo trì dạng CSV để mở bằng Excel.",export:"Xuất CSV",dataNote:"Dữ liệu bản thử nghiệm",localNote:"Hiện dữ liệu được lưu trên thiết bị đang sử dụng. Chưa đồng bộ giữa nhiều người dùng.",settings:"Cài đặt",account:"Tài khoản",install:"Cài lên màn hình iPhone",installSteps:"Mở bằng Safari → nút Chia sẻ → Thêm vào MH chính (Add to Home Screen).",qr:"Mã QR thiết bị",qrNote:"Bản thử nghiệm hỗ trợ mở hồ sơ bằng mã thiết bị. Quét QR bằng camera sẽ được tích hợp ở bước tiếp theo.",newAsset:"Thêm thiết bị",assetCode:"Mã thiết bị *",assetName:"Tên thiết bị *",type:"Loại thiết bị",zone:"Khu vực / Zone",brandModel:"Hãng / Model",capacity:"Công suất",saveAsset:"Lưu thiết bị",addWork:"Ghi nhận công việc",workType:"Loại công việc",date:"Ngày thực hiện",technician:"Người thực hiện",description:"Nội dung / Kết quả",status:"Trạng thái thiết bị",saveLog:"Lưu nhật ký",home:"Trang chủ",search:"Tìm mã, tên hoặc khu vực...",detail:"Hồ sơ thiết bị",history:"Lịch sử công việc",record:"Ghi nhận bảo trì / sửa chữa",qrCode:"Mã QR / mã tra cứu",noLogs:"Chưa có nhật ký công việc.",model:"Hãng / Model",capacityLabel:"Công suất",statusLabel:"Trạng thái",zoneLabel:"Khu vực",codeLabel:"Mã thiết bị"},
 en:{overview:"Plant overview",hello:"Hello, technician",total:"Total assets",running:"Operational",maintenance:"Maintenance due",broken:"Out of service",recent:"Recent equipment",seeAll:"See all",tipTitle:"Quick tip",tipText:"Open an asset profile to view history and record maintenance.",assetManagement:"ASSET MANAGEMENT",equipment:"Equipment",add:"Add",all:"All",back:"Back",reports:"Reports",maintenanceLog:"Maintenance log",reportDesc:"Export equipment and maintenance history as CSV for Excel.",export:"Export CSV",dataNote:"Demo data",localNote:"Data is currently stored on this device only. Multi-user sync is not connected yet.",settings:"Settings",account:"Account",install:"Install on iPhone",installSteps:"Open in Safari → Share → Add to Home Screen.",qr:"Equipment QR",qrNote:"The demo can open a record using its equipment code. Camera QR scanning will be added in the next step.",newAsset:"Add equipment",assetCode:"Equipment code *",assetName:"Equipment name *",type:"Equipment type",zone:"Area / Zone",brandModel:"Brand / Model",capacity:"Capacity",saveAsset:"Save equipment",addWork:"Record work",workType:"Work type",date:"Date",technician:"Technician",description:"Description / Result",status:"Equipment status",saveLog:"Save log",home:"Home",search:"Search code, name or area...",detail:"Equipment profile",history:"Work history",record:"Record maintenance / repair",qrCode:"QR / lookup code",noLogs:"No work history yet.",model:"Brand / Model",capacityLabel:"Capacity",statusLabel:"Status",zoneLabel:"Area",codeLabel:"Asset code"}
};
function save(){localStorage.setItem("hvac_assets",JSON.stringify(assets))}
function t(k){return words[lang][k]||k}
function statusLabel(s){return s==="running"?t("running"):s==="maintenance"?t("maintenance"):t("broken")}
function badge(s){return `<span class="pill ${s==="running"?"green":s==="maintenance"?"yellow":"red"}">${statusLabel(s)}</span>`}
function icon(type){return ({AHU:"🌬️",FCU:"❄️",Chiller:"🧊",PAC:"🏭",FFU:"🌀",AC:"❄️"})[type]||"⚙️"}
function render(){
 $("#totalCount").textContent=assets.length;
 $("#runningCount").textContent=assets.filter(a=>a.status==="running").length;
 $("#maintenanceCount").textContent=assets.filter(a=>a.status==="maintenance").length;
 $("#brokenCount").textContent=assets.filter(a=>a.status==="broken").length;
 $("#recentList").innerHTML=assets.slice(0,3).map(assetCard).join("")||empty();
 const q=($("#searchInput").value||"").toLowerCase();
 const filtered=assets.filter(a=>(filter==="all"||a.status===filter)&&[a.code,a.name,a.zone,a.type].join(" ").toLowerCase().includes(q));
 $("#equipmentList").innerHTML=filtered.map(assetCard).join("")||empty();
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(words[lang][k])el.textContent=t(k)});
 document.querySelectorAll("[data-placeholder]").forEach(el=>el.placeholder=t(el.dataset.placeholder));
}
function empty(){return `<div class="empty">${lang==="vi"?"Chưa có thiết bị phù hợp.":"No matching equipment."}</div>`}
function assetCard(a){return `<button class="asset" data-asset="${a.id}"><span class="asset-icon">${icon(a.type)}</span><span class="asset-main"><b>${a.code} · ${a.name}</b><small>${a.type} · ${a.zone}</small></span>${badge(a.status)}</button>`}
function go(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===page));document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.go===page));if(page==="equipment")render()}
function openDetail(id){current=assets.find(a=>a.id===id);if(!current)return;$("#detailContent").innerHTML=`
 <div class="detail-hero"><div class="muted">${t("detail").toUpperCase()}</div><h2>${current.code}</h2><div>${current.name}</div><div style="margin-top:12px">${badge(current.status)}</div></div>
 <div class="detail-grid">
 <div class="info"><small>${t("codeLabel")}</small><b>${current.code}</b></div><div class="info"><small>${t("zoneLabel")}</small><b>${current.zone||"—"}</b></div>
 <div class="info"><small>${t("model")}</small><b>${current.model||"—"}</b></div><div class="info"><small>${t("capacityLabel")}</small><b>${current.capacity||"—"}</b></div>
 <div class="info"><small>${t("type")}</small><b>${current.type}</b></div><div class="info"><small>${t("qrCode")}</small><b>${current.code}</b></div></div>
 <div class="section-head"><h3>${t("history")}</h3><button id="workAdd" class="primary">＋ ${t("record")}</button></div>
 <div class="list">${current.logs.slice().reverse().map(l=>`<div class="report-card"><b>${l.kind} · ${l.date}</b><p>${l.description||"—"}</p><small>${l.technician}</small></div>`).join("")||`<div class="empty">${t("noLogs")}</div>`}</div>`;
 $("#workAdd").addEventListener("click",()=>{$("#workForm").reset();$("#workForm [name=date]").value=new Date().toISOString().slice(0,10);$("#workDialog").showModal()});
 go("detail")}
document.addEventListener("click",e=>{const nav=e.target.closest("[data-go]");if(nav)go(nav.dataset.go);const card=e.target.closest("[data-asset]");if(card)openDetail(Number(card.dataset.asset));const f=e.target.closest("[data-filter]");if(f){filter=f.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===f));render()}});
$("#searchInput").addEventListener("input",render);
$("#addBtn").onclick=()=>{$("#assetForm").reset();$("#assetDialog").showModal()};
$("#closeDialog").onclick=()=>$("#assetDialog").close();
$("#closeWork").onclick=()=>$("#workDialog").close();
$("#assetForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(assets.some(a=>a.code.toLowerCase()===d.code.toLowerCase())){alert("Mã thiết bị đã tồn tại");return}assets.unshift({...d,id:Date.now(),status:"running",logs:[]});save();$("#assetDialog").close();render();go("equipment")});
$("#workForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));current.logs.push(d);current.status=d.status;save();$("#workDialog").close();openDetail(current.id);render()});
$("#langBtn").onclick=()=>{lang=lang==="vi"?"en":"vi";$("#langBtn").textContent=lang==="vi"?"VI / EN":"EN / VI";render();if(current)openDetail(current.id)};
$("#exportBtn").onclick=()=>{const rows=[["Code","Name","Type","Zone","Status","Work date","Work type","Technician","Description"]];assets.forEach(a=>{if(a.logs.length)a.logs.forEach(l=>rows.push([a.code,a.name,a.type,a.zone,a.status,l.date,l.kind,l.technician,l.description]));else rows.push([a.code,a.name,a.type,a.zone,a.status,"","","",""])});const csv=rows.map(r=>r.map(v=>`"${String(v??"").replaceAll('"','""')}"`).join(",")).join("\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="hvac-manager-report.csv";link.click();URL.revokeObjectURL(url)};
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();