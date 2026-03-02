let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ"},
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam"},
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ"},
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam"}
];

function genderWommen(students) {
    let newArrGender = students.filter((value) => {
        return value.gender === "Nữ";
    });
    console.log("Mảng chưa sắp xếp",newArrGender);
    // sắp xếp
    // for (let i = 0; i < 5; i++) {
    //     for(let j = i; j < 5; j++) {
    //         if (newArrGender.score[j] > newArrGender.score[j+1]) {
    //             let temp = newArrGender.score[j];
    //             newArrGender.score[j] = newArrGender.score[j+1];
    //             newArrGender.score[j + 1] = temp;
    //         }
    //     } 
    // }
    
    // console.log("Mảng sau khi sắp xếp: ", newArrGender);
    

}
genderWommen(students);

function average(students) {
    let newArrGenderMan = students.filter((value) => {
        return value.gender === "Nam";
    });
    // độ dài mảng
    let lengthArr = newArrGenderMan.length;
    //tổng điểm nam
    let averageScore = newArrGenderMan.reduce((acc, cur) => {
        return acc + cur.score;
    }, 0);
    // trung bình
    let averageMan = averageScore / lengthArr

    console.log(`Điểm trung bình: ${averageMan.toFixed(1)}`);
    
}
average(students);