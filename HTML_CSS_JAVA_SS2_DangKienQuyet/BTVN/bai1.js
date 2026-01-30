let bookName = prompt("Mời bạn nhập tên sách");
let bookAuthor = prompt("Mời bạn nhập tên tác giả");
let bookYear = prompt("Mời bạn nhập năm sản xuất");

console.log("Tên sách: ", bookName);
console.log("Tác giả: ", bookAuthor);
console.log("Năm sản xuất: ", bookYear)
if (bookYear == new Date().getFullYear()) {
    console.log("Đây là sách mới!");
} else if (bookYear <= new Date().getFullYear() && bookYear >= new Date().getFullYear() - 5) {
    console.log("Sách khá mới");
} else if (bookYear <= new Date().getFullYear()-6){
    console.log("Sách đã cũ");
} else {
    console.log("Không hợp lệ");
}
