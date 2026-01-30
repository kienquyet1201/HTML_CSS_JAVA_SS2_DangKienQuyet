let bookLibrary = prompt("Mời bạn nhập số sách trên thư viện")
console.log("số sách còn lại trên kệ là ",bookLibrary);
if (bookLibrary < 10){
    console.log("Thư viện có ít sách")
} else if (bookLibrary >= 10 && bookLibrary <= 20 ){
    console.log("Thư viện có số lượng sách vừa đủ")
} else {
    console.log("Thư viện có nhiều sách")
}