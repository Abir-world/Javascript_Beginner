let marks = [20,45,66,80,100];

let max = marks[0];
for(let i =1; i<marks.length; i++){
    if(max < marks[i]){
        max = marks[i];
    }
}
console.log(max);
//calculate sum

let sum =0;
for(let mark of marks){
    sum += mark;
}
console.log(sum)
//avg
console.log(sum/ marks.length);

//reverse the array
let reMarks = [];
for(let i=marks.length-1; i>=0; i--){
    reMarks.push(marks[i]);
}
console.log(reMarks);