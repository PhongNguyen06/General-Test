function checkGrade(score){
    if(score >= 80){
        console.log("A");
    } else if(score >= 70){
        console.log("B");
    } else if(score >= 60){
        console.log("C")
    } else {
        console.log("F");
    }
}
checkGrade(85);