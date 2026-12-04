class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Setters

    set grade1(value) {
        this.#grade1 = this.validate(value, "المادة الأولى");
    }

    set grade2(value) {
        this.#grade2 = this.validate(value, "المادة الثانية");
    }

    set grade3(value) {
        this.#grade3 = this.validate(value, "المادة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.validate(value, "نسبة الحضور");
    }

    // Getters

    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Validation Function

    validate(value, fieldName) {

        if (
            value === "" ||
            value === null ||
            value === undefined
        ) {
            throw new Error("حقل " + fieldName + " مطلوب");
        }

        const number = Number(value);

        if (!Number.isFinite(number)  number < 0  number > 100) {
            throw new Error(
                fieldName + " يجب أن تكون من 0 إلى 100"
            );
        }

        return number;
    }

    // Calculate Average

    getAverage() {
        return (
            this.#grade1 +
            this.#grade2 +
            this.#grade3
        ) / 3;
    }

    // Calculate Letter Grade

    getGrade() {

        const average = this.getAverage();

        if (average >= 90) return "A+";
        else if (average >= 85) return "A";
        else if (average >= 80) return "B+";
        else if (average >= 75) return "B";
        else if (average >= 65) return "C";
        else if (average >= 50) return "D";
        else if (average >= 40) return "D+";
        else return "F";
    }
}



//  Students Array


let studentsList = [];



//  DOM Elements


const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");

const studentsTable = document.getElementById("studentsTable");
const studentCount = document.getElementById("studentCount");
const reportBox = document.getElementById("reportBox");



//  Add Student Function


addBtn.onclick = function () {

    errorBox.classList.add("d-none");
    successBox.classList.add("d-none");

    try {

        // Create New Object

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        // Push Student Into Array

        studentsList.push(student);

        // Display Students

        displayStudents();

        // Success Message

        successBox.textContent =
            "تمت إضافة الطالب بنجاح";

        successBox.classList.remove("d-none");

        // Clear Inputs

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        reportBox.innerHTML = "";

    }

    catch (error) {

        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");

    }

};



//  Display Students Function


function displayStudents() {

    studentsTable.innerHTML = "";

    studentsList.forEach((student, index) => {

        const row = document.createElement("tr");