// كلاس الطالب مع التغليف
class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("الاسم مطلوب");
        }
        this.#name = value.trim();
    }

    get grade1() {
        return this.#grade1;
    }

    set grade1(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الأولى مطلوبة");
        }
        let num = Number(value);
        if (isNaN(num) || num < 0 || num > 100) {
            throw new Error("درجة المادة الأولى لازم تكون بين 0 و 100");
        }
        this.#grade1 = num;
    }

    get grade2() {
        return this.#grade2;
    }

    set grade2(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثانية مطلوبة");
        }
        let num = Number(value);
        if (isNaN(num) || num < 0 || num > 100) {
            throw new Error("درجة المادة الثانية لازم تكون بين 0 و 100");
        }
        this.#grade2 = num;
    }

    get grade3() {
        return this.#grade3;
    }

    set grade3(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثالثة مطلوبة");
        }
        let num = Number(value);
        if (isNaN(num) || num < 0 || num > 100) {
            throw new Error("درجة المادة الثالثة لازم تكون بين 0 و 100");
        }
        this.#grade3 = num;
    }

    get attendance() {
        return this.#attendance;
    }

    set attendance(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("نسبة الحضور مطلوبة");
        }
        let num = Number(value);
        if (isNaN(num) || num < 0 || num > 100) {
            throw new Error("نسبة الحضور لازم تكون بين 0 و 100");
        }
        this.#attendance = num;
    }

    // حساب المتوسط
    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// مصفوفة الطلاب
let studentsList = [];

// العناصر من الصفحة
let nameInput = document.getElementById("studentName");
let grade1Input = document.getElementById("grade1");
let grade2Input = document.getElementById("grade2");
let grade3Input = document.getElementById("grade3");
let attendanceInput = document.getElementById("attendance");
let addBtn = document.getElementById("addBtn");
let mercyBtn = document.getElementById("mercyBtn");
let errorBox = document.getElementById("errorBox");
let studentsDiv = document.getElementById("studentsList");
let reportBox = document.getElementById("reportBox");

// زر إضافة طالب
addBtn.onclick = function () {
    errorBox.style.display = "none";
    errorBox.innerHTML = "";

    try {
        let student = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(student);

        // عرض الاسم في القائمة
        let p = document.createElement("p");
        p.innerHTML = student.name + " - المتوسط: " + student.getAverage().toFixed(2);
        studentsDiv.appendChild(p);

        // تفريغ الحقول
        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";

    } catch (error) {
        errorBox.innerHTML = error.message;
        errorBox.style.display = "block";
    }
};

// زر لجنة الرأفة
mercyBtn.onclick = function () {
    // فلتر الطلاب اللي متوسطهم بين 40 و 49
    let struggling = studentsList.filter(function (s) {
        let avg = s.getAverage();
        return avg >= 40 && avg <= 49;
    });

    // إضافة 5 درجات رأفة
    let afterMercy = struggling.map(function (s) {
        return {
            name: s.name,
            newAvg: s.getAverage() + 5
        };
    });

    // حساب المتوسط العام بعد الرأفة
    let generalAvg = 0;
    if (afterMercy.length > 0) {
        let sum = afterMercy.reduce(function (total, s) {
            return total + s.newAvg;
        }, 0);
        generalAvg = sum / afterMercy.length;
    }

    // عرض التقرير
    if (afterMercy.length === 0) {
        reportBox.innerHTML = "مفيش طلاب متعثرين (متوسطهم بين 40 و 49)";
    } else {
        let names = "";
        for (let i = 0; i < afterMercy.length; i++) {
            names += afterMercy[i].name + " (المتوسط بعد الرأفة: " + afterMercy[i].newAvg.toFixed(2) + ")<br>";
        }

        reportBox.innerHTML = `
            عدد الطلاب المتعثرين: ${afterMercy.length}<br><br>
            الأسماء:<br>
            ${names}<br>
            المتوسط العام بعد الرأفة: ${generalAvg.toFixed(2)}
        `;
    }
};
