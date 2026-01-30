let bookName = prompt("mời bạn nhập tên sách");
console.log("Tên sách:", bookName)
let bookUserName = prompt("nhập tên người mượn");
console.log("Tên người mượn sách:", bookUserName)
let bookFeedback = prompt("nhập mức độ yêu thích (một giá trị từ 1 đến 5, với 1 là ít thích nhất và 5 là rất thích)");

if (bookFeedback == "1" || bookFeedback == "2") {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau")
}
if (bookFeedback == "3") {
    console.log("Sách này khá ổn, có thể mượn")
}
if (bookFeedback == "4" || bookFeedback == "5") {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!")
}