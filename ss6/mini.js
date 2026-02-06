let correctUsername = "admin";
let correctPassword = "12345";
let maxLogin = 3;
let isLogin = false;

for (let i = 1; i <= maxLogin; i++) {
    let username = prompt("Nhập tài khoản:");
    let password = prompt("Nhập mật khẩu:");

    if (username === correctUsername && password === correctPassword) {
        alert("Đăng nhập thành công!");
        isLogin = true;
        break;
    } else {
        alert("Sai tài khoản hoặc mật khẩu! Lần " + i + "/" + maxLogin);
    }
}

if (!isLogin) {
    alert("Tài khoản đã bị khóa");
} else {

    let libraries = ["Toán", "Văn", "Anh"];
    let choice;

    do {
        choice = prompt(
            "===== MENU THƯ VIỆN =====\n" +
            "1. Nhập thêm lô sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược thứ tự kệ sách\n" +
            "6. Nhập kho từ nguồn khác\n" +
            "7. Thoát chương trình\n" +
            "Chọn chức năng (1-7):"
        );

        switch (choice) {
            case "1":
                let inputBooks = prompt("Nhập tên sách, cách nhau bằng dấu phẩy:");
                let newBooks = inputBooks.split(",");

                for (let i = 0; i < newBooks.length; i++) {
                    libraries.push(newBooks[i].trim());
                }

                alert("Đã thêm " + newBooks.length + " cuốn sách");
                break;

            case "2":
                console.log("=== DANH SÁCH SÁCH ===");
                for (let i = 0; i < libraries.length; i++) {
                    console.log((i + 1) + ". " + libraries[i]);
                }
                break;

            case "3":
                let searchBook = prompt("Nhập tên sách cần tìm:");
                let index = libraries.indexOf(searchBook);

                if (index !== -1) {
                    alert("Sách " + searchBook + " được tìm thấy tại vị trí " + index);
                } else {
                    alert("Không tìm thấy sách");
                }
                break;

            case "4":
                let oldName = prompt("Nhập tên sách cần sửa:");
                let pos = libraries.indexOf(oldName);

                if (pos !== -1) {
                    let newName = prompt("Nhập tên mới:");
                    libraries[pos] = newName;
                    alert("Cập nhật sách thành công!");
                } else {
                    alert("Sách không tồn tại!");
                }
                break;

            case "5":
                libraries.reverse();
                console.log("=== DANH SÁCH SAU KHI ĐẢO ===");
                for (let i = 0; i < libraries.length; i++) {
                    console.log("Index " + i + ": " + libraries[i]);
                }
                break;

            case "6":
                let otherBranch = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(otherBranch);
                alert("Đã gộp kho sách thành công");
                break;

            case "7":
                alert("Hẹn gặp lại!");
                break;

            default:
                alert("Vui lòng chọn từ 1 đến 7");
        }

    } while (choice !== "7");
}