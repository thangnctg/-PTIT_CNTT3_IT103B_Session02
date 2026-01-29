let tenSach = prompt("Nhập tên sách:");
let trangThaiSach = prompt("Nhập trạng thái sách (có sẵn hoặc đã mượn):");
let namXuatBan = parseInt(prompt("Nhập năm xuất bản:"));

let namHienTai = new Date().getFullYear();
let soNamDaXuatBan = namHienTai - namXuatBan;


if (trangThaiSach === "có sẵn" && soNamDaXuatBan <= 5) {

    console.log("Sách này mới và có sẵn để mượn.");
    alert("Sách này mới và có sẵn để mượn.");
} 
else if (trangThaiSach === "đã mượn" && soNamDaXuatBan <= 10) {

    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau.");
    alert("Sách này đã mượn nhưng khá mới, có thể mượn lại sau.");
} 
else if (trangThaiSach === "đã mượn" && soNamDaXuatBan > 10) {

    console.log("Sách này đã mượn và khá cũ.");
    alert("Sách này đã mượn và khá cũ.");
} 
else if (trangThaiSach === "có sẵn" && soNamDaXuatBan > 5) {
 
    console.log("Sách này có sẵn nhưng đã lâu năm.");
    alert("Sách này có sẵn nhưng đã lâu năm.");
} 
else {
    console.log("Thông tin nhập vào không hợp lệ.");
}