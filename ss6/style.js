let danhSach = "Quý, Nam, Lan, Hùng, Nam";
let students = danhSach.split(", ");
students.reverse();
if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}
let indexNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam là:", indexNam);
