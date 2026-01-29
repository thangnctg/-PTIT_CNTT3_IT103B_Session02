
let tenSach = prompt("Mời bạn nhập tên sách:");
let tenNguoiMuon = prompt("Mời bạn nhập tên người mượn:");
let mucDoYeuThich = parseInt(prompt("Nhập mức độ yêu thích (từ 1 đến 5):"));

if (mucDoYeuThich === 5 || mucDoYeuThich === 4) {
   
    alert("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} 
else if (mucDoYeuThich === 3) {
    
    alert("Sách này khá ổn, có thể mượn.");
} 
else if (mucDoYeuThich === 2 || mucDoYeuThich === 1) {
    
    alert("Sách này bạn có thể cân nhắc mượn lại sau.");
} 
else {
    alert("Mức độ yêu thích không hợp lệ.");
}