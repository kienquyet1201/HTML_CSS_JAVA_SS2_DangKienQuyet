let bookName = prompt("Mời bạn nhập tên sách");
let bookType = prompt("Mời bạn nhập thể loại sách (Khoa học - Lịch sử - Văn Học - Truyện)").toLowerCase();
let bookStatus = prompt("Mời bạn nhập tình trạng sách(có sẵn hay đã mượn)").toLowerCase();

if (bookType == "khoa học"){
    if (bookStatus == "có sẵn"){
        console.log("Sách này có sẵn trong thư viện")
    } else if (bookStatus == "đã mượn"){
        console.log("Sách đã được mượn")
    }
}
if (bookType == "lịch sử"){
    if (bookStatus == "có sẵn"){
        console.log("Sách này có sẵn trong thư viện")
    } else if (bookStatus == "đã mượn"){
        console.log("Sách đã được mượn")
    }
}
if (bookType == "văn học"){
    console.log("Sách này có thể đọc giải trí")
}
if (bookType == "truyện"){
    console.log("Sách này có thể đọc giải trí")
}