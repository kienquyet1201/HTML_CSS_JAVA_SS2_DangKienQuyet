let bookName = prompt("mời bạn nhập tên sách");
let bookUserName = prompt("mời bạn nhập tên người mượn");
let bookStatus = prompt("mời bạn nhập tình trạng sách(có sẵn - đã mượn - không có sẵn)");
let bookBorrow = prompt("mời bạn nhập số ngày mượn");
let bookCard = prompt("bạn có thẻ thư viện chưa (có - chưa)")

if (bookStatus == "có sẵn") {
    if (bookCard == "có") {
        console.log("Chúc mừng, bạn có thể mượn sách này")
    } else if (bookCard == "chưa") {
        console.log("Không thể mượn vì bạn không có thẻ thư viện")
    }
    else {
        console.log("Thông tin không hợp lệ, vui lòng nhập lại")
    }
}
else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại")
}
if (bookStatus <= "30" && bookStatus >= 1) {
    if (bookCard == "có") {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện")
    } else if (bookCard == "chưa") {
        console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau")
    }
    else {
        console.log("Thông tin không hợp lệ, vui lòng nhập lại")
    }
} else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại")
}
