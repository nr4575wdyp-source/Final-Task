const students = {
    "2026001": {
        name: "أحمد محمد",
        grades: {
            "برمجة": 85,
            "قواعد بيانات": 90,
            "رياضيات": 80,
            "تطبيقات الإنترنت": 95
        }
    },

    "2026002": {
        name: "سارة أحمد",
        grades: {
            "برمجة": 95,
            "قواعد بيانات": 88,
            "رياضيات": 92,
            "تطبيقات الإنترنت": 90
        }
    }
};

document.getElementById("searchBtn").addEventListener("click", function() {

    const studentId = document.getElementById("studentId").value.trim();
    const message = document.getElementById("message");
    const resultSection = document.getElementById("resultSection");

    const student = students[studentId];

    if (!student) {
        message.innerText = "رقم الجلوس غير صحيح، حاولي مرة أخرى.";
        resultSection.hidden = true;
        return;
    }

    message.innerText = "";

    document.getElementById("studentName").innerText =
        "اسم الطالب: " + student.name;

    document.getElementById("studentNumber").innerText =
        "رقم الجلوس: " + studentId;

    const gradesTable = document.getElementById("gradesTable");
    gradesTable.innerHTML = "";

    let total = 0;
    let subjectCount = 0;

    for (let subject in student.grades) {
        let grade = student.grades[subject];
        total += grade;
        subjectCount++;

        gradesTable.innerHTML += `
            <tr>
                <td>${subject}</td>
                <td>${grade}</td>
            </tr>
        `;
    }

    const maximum = subjectCount * 100;
    const percentage = (total / maximum) * 100;

    document.getElementById("total").innerText =
        "المجموع: " + total + " من " + maximum;

    document.getElementById("percentage").innerText =
        "النسبة المئوية: " + percentage.toFixed(2) + "%";

    let gradeText;

    if (percentage >= 85) {
        gradeText = "امتياز";
    } else if (percentage >= 75) {
        gradeText = "جيد جداً";
    } else if (percentage >= 65) {
        gradeText = "جيد";
    } else if (percentage >= 50) {
        gradeText = "مقبول";
    } else {
        gradeText = "راسب";
    }

    document.getElementById("grade").innerText =
        "التقدير: " + gradeText;

    resultSection.hidden = false;
});// Welcome Message
document.getElementById("welcomeBtn").addEventListener("click", function() {
    document.getElementById("welcomeMessage").innerText =
        "Welcome to University Student Results Portal!";
});

// Change Background
document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});