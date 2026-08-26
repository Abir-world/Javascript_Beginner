let student = {
    name: "Rahim",
    id: 102,
    marks: {
        bangla: 75,
        english: 82,
        math: 90,
  },
};

let totalMArks = 0;
let totalSubject = 0;

for(const i in student.marks){
    totalMArks += student.marks[i];
    totalSubject++;
}

let avg = (totalMArks / totalSubject).toFixed(2);

if (avg >= 80) {
    console.log("passed. Got", avg, "%");
} else {
    console.log("study hard");
}