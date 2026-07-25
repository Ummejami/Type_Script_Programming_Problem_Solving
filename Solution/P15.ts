const totalQuestions: number = 15;
const totalMarks: number = 100;

for (let fiveMark = 0; fiveMark <= totalQuestions; fiveMark++) {

    const tenMark = totalQuestions - fiveMark;

    if ((fiveMark * 5) + (tenMark * 10) === totalMarks) {

        console.log("5-mark questions:", fiveMark);
        console.log("10-mark questions:", tenMark);

        break;
    }
}