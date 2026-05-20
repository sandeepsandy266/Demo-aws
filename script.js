// Save Student

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("studentForm");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const student = {
                id: Date.now(),
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                course: document.getElementById("course").value
            };

            let students = JSON.parse(localStorage.getItem("students")) || [];

            students.push(student);

            localStorage.setItem("students", JSON.stringify(students));

            alert("Student Saved Successfully");

            form.reset();
        });
    }

    // View Students

    const tableBody = document.getElementById("studentTableBody");

    if (tableBody) {

        let students = JSON.parse(localStorage.getItem("students")) || [];

        students.forEach(student => {

            const row = `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.course}</td>
                </tr>
            `;

            tableBody.innerHTML += row;
        });
    }

});