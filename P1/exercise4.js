let students = ["An", "Binh", "Chi", "Dung"];
function findStudents(students, name) {
    for (let i = 0; i < students.length; i++) {
        if (students[i] === name) {
            return true;
        }
    }
    return false;
}

console.log(findStudents(students, "Chi"));