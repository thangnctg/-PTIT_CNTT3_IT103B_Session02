// 1. Khai báo biến để lưu trữ số lượng sách trong thư viện
let soLuongSach;

// 2. Lấy dữ liệu số lượng sách từ người dùng thông qua phương thức prompt()
// Chúng ta dùng Number() hoặc parseInt() để chuyển chuỗi nhập vào thành số
soLuongSach = Number(prompt("Mời bạn nhập số lượng sách trong thư viện:"));

// 3. Sử dụng câu lệnh điều kiện để kiểm tra và in ra thông báo
if (soLuongSach < 10) {
    // Nếu số lượng sách ít hơn 10
    console.log("Thư viện có ít sách");
    alert("Thư viện có ít sách");
} 
else if (soLuongSach >= 10 && soLuongSach <= 20) {
    // Nếu số lượng sách từ 10 đến 20
    console.log("Thư viện có số lượng sách vừa đủ");
    alert("Thư viện có số lượng sách vừa đủ");
} 
else if (soLuongSach > 20) {
    // Nếu số lượng sách lớn hơn 20
    console.log("Thư viện có nhiều sách");
    alert("Thư viện có nhiều sách");
} 
else {
    // Trường hợp phòng hờ nếu người dùng nhập không phải là số
    console.log("Vui lòng nhập một con số hợp lệ!");
}