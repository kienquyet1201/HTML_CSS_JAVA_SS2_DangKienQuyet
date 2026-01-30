let bookName = prompt("mời bạn nhập tên sách");
console.log("Tên sách:", bookName)
let bookStatus = prompt("mời bạn nhập trạng thái sách(có sẵn - đã mượn)").toLowerCase();
let bookYear = prompt("mời bạn nhập năm xuất bản");

if (bookStatus == "có sẵn") {
    if (new Date().getFullYear() - bookYear <= "5" && new Date().getFullYear() - bookYear >= "0") {
        console.log("Sách này mới và có sẵn để mượn")
    }
    if (new Date().getFullYear() - bookYear > "5") {
        console.log("Sách này có sẵn nhưng đã lâu năm")
    }
}
if (bookStatus == "đã mượn") {
    if (new Date().getFullYear() - bookYear <= "10" && new Date().getFullYear() - bookYear >= "0") {
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau")
    }
    if (new Date().getFullYear() - bookYear > "10") {
        console.log("Sách này đã mượn và khá cũ")
    }
}