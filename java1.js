
// Create an array containing marks of 5 students
let marks = [78, 45, 32, 90, 65];

// 1. Display marks using forEach()
console.log("Original Marks:");
marks.forEach((mark) => {
    console.log(mark);
});

// 2. Filter students who passed (marks >= 40)
let passedStudents = marks.filter((mark) => mark >= 40);

// 3. Add 5 grace marks using map()
let updatedMarks = marks.map((mark) => mark + 5);

// 4. Function to calculate average using reduce()
function calculateAverage() {
    let total = updatedMarks.reduce((sum, mark) => sum + mark, 0);
    return total / updatedMarks.length;
}

// 5. Display all results
console.log("Original Marks:", marks);
console.log("Passed Students:", passedStudents);
console.log("Updated Marks:", updatedMarks);
console.log("Average Marks:", calculateAverage());
