
console.log("--- BÀI TẬP 1: QUẢN LÝ SỐ LƯỢNG SÁCH ---");

// Khai báo biến và lấy dữ liệu từ người dùng
let soLuongSach = prompt("Mời bạn nhập số lượng sách trong thư viện:");
soLuongSach = Number(soLuongSach); // Chuyển sang kiểu số để so sánh

// Kiểm tra số lượng và in thông báo
if (soLuongSach < 10) {
    console.log("Thư viện có ít sách");
} 
else if (soLuongSach >= 10 && soLuongSach <= 20) {
    console.log("Thư viện có số lượng sách vừa đủ");
} 
else if (soLuongSach > 20) {
    console.log("Thư viện có nhiều sách");
}

console.log("--- BÀI TẬP 2: PHÂN LOẠI SÁCH ---");

// Khai báo các biến và lấy dữ liệu
let tenSach = prompt("Nhập tên sách:");
let theLoaiSach = prompt("Nhập thể loại (Khoa học / Lịch sử / Văn học / Truyện):");
let tinhTrangSach = prompt("Tình trạng sách (có sẵn / đã mượn):");

// Kiểm tra và phân loại theo thể loại
if (theLoaiSach === "Khoa học" || theLoaiSach === "Lịch sử") {
    // Kiểm tra xem sách có còn sẵn hay không
    if (tinhTrangSach === "có sẵn") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
} 
else if (theLoaiSach === "Văn học" || theLoaiSach === "Truyện") {
    console.log("Sách này có thể đọc giải trí");
}