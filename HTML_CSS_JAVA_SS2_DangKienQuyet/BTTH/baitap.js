let name1 = prompt("Tên người dùng (Ví dụ: Nguyen Van A)").trim().toUpperCase()
let role = prompt("Vai trò Nhập một trong các từ: admin/student/guest").trim().toLowerCase()
let balance = +prompt("Số dư tài khoản thẻ (Ví dụ: 50000 hoặc để rỗng/0 nếu hết tiền)")
let status1 = prompt("Trạng thái thẻ thư viện (Nhập true nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa)")
let date = prompt("Số ngày quá hạn trả sách (Ví dụ: 0 là đúng hạn, 5 là quá hạn 5 ngày)")


let power = ""
if (role == "admin") {
    power = "Chào Admin, bạn có toàn quyền hệ thống"
} else if (role == "student") {
    power = "Chào sinh viên, bạn có thể mượn sách"
} else if (role == "guest") {
    power = "Chào khách, bạn chỉ có thể đọc tại chỗ"
} else {
    power = "Lỗi: Vai trò không hợp lệ!"
}


let borrowResult = "";
let reason = "";
if (!name1) {
    reason += "- Tên người dùng không hợp lệ\n";
}
if (role !== "admin" && role !== "student") {
    reason += "- Vai trò không hợp lệ\n";
}
if (balance <= 0) {
    reason += "- Số dư tài khoản không hợp lệ\n";
}
if (!status1) {
    reason += "- Trạng thái thẻ không hợp lệ\n";
}

let monney = 0
let returnStatus = ""
if (date == 0) {
    returnStatus = "Cảm ơn bạn đã trả đúng hạn"
} else if (date <= 5) {
    monney = date * 5000
    returnStatus = `Quá hạn ${date} ngày`
} else if (date <= 10) {
    monney = date * 10000
    returnStatus = `Quá hạn ${date} ngày`
} else if (date > 10) {
    monney = 200000
    returnStatus = `Quá hạn ${date} ngày - TÀI KHOẢN BỊ KHÓA`
}

console.log(`
    --- TÀI KHOẢN BỊ KHÓA ---
    Người dùng : ${name1}
    Quyền hạn : ${power}
    `);
if (reason) {
    console.log("YÊU CẦU BỊ TỪ CHỐI");
    console.log(reason);
} else {
    console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
}
console.log(`
Tình trạng trả sách :${returnStatus}
Tiền phạt: ${money.toLocaleString()} VNĐ
`);