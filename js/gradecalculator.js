function calGrade() {

    let mark1 = Number(prompt("Enter mark of Subject 1"));
    let mark2 = Number(prompt("Enter mark of Subject 2"));
    let mark3 = Number(prompt("Enter mark of Subject 3"));
    let mark4 = Number(prompt("Enter mark of Subject 4"));
    let mark5 = Number(prompt("Enter mark of Subject 5"));

    let total = mark1 + mark2 + mark3 + mark4 + mark5;
    let avg = total / 5;

    let grade;

    if (avg >= 90) {
        grade = "A+";
    }
    else if (avg >= 80) {
        grade = "A";
    }
    else if (avg >= 70) {
        grade = "B";
    }
    else if (avg >= 60) {
        grade = "C";
    }
    else if (avg >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    alert(
        "Total Marks: " + total +
        "\nAverage Marks: " + avg +
        "\nGrade: " + grade
    );

}

calGrade();