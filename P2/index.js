let students = ["Phong", "Thang", "My", "Hung"];

function showStudents() {
    let studentsHTML = "";
    for (let i = 0; i < students.length; i++) {
        studentsHTML +=
            `<tr>
                <td>${i + 1}</td>
                <td>${students[i]}</td>
                <td>
                    <button onclick="show_Old_Data(${i})">Edit</button>
                    <button onclick="deleteStudent(${i})">Delete</button>
                </td>
            </tr>`
    }
    document.getElementById("studentTable").innerHTML = studentsHTML;
}
showStudents();

function addStudent() {
    let newStudents = document.getElementById("studentName").value;
    students.push(newStudents);
    showStudents();
    document.getElementById("studentName").value = "";
}

function deleteStudent(indexStudent) {
    let isDeleted = confirm("Are you sure you want to delete?");
    if (isDeleted) {
        students.splice(indexStudent, 1);
        showStudents();
    }

}

function show_Old_Data(indexData) {
    document.getElementById("studentName").value = students[indexData];
    document.getElementById("button").innerHTML =
        `<button onclick="add_New_Data(${indexData})">Edit</button>`;
}

function add_New_Data(indexData) {
    let newData = document.getElementById("studentName").value;
    students[indexData] = newData;
    showStudents();
    document.getElementById("studentName").value = "";
    document.getElementById("button").innerHTML =
        `<button onclick="addStudent()">Submit</button>`
}

function FindStudent() {
    let keyword = document.getElementById("findName").value.toLowerCase();
    let studentsHTML = "";
    for (let i = 0; i < students.length; i++) {
        if (students[i].toLowerCase().includes(keyword)) {
            studentsHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${students[i]}</td>
                <td>
                    <button onclick="show_Old_Data(${i})">Edit</button>
                    <button onclick="deleteStudent(${i})">Delete</button>
                </td>
            </tr>`;
        }
    }
    document.getElementById("studentTable").innerHTML = studentsHTML;
}

function sortAZ(){
    students.sort();
    showStudents()
}



















