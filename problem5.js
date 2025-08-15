function  resultReport( marks ) {
     if(!Array.isArray(marks)){
       return "invalid";
    }
    
      let sum=0;
      for(const mark of marks){
         sum=sum + mark;
     }
        const length=marks.length;
        const avg=sum/length;

     if(length > 0){
        finalScore=Math.round(avg)
     }

     else{finalScore=0}
           
        let pass=0;
        let fail=0;

     for(let i=0; i<marks.length;i++){
       if(marks[i]>=40){
           pass +=1;
       }

      else{fail +=1}
     }
         const result={finalScore:finalScore,pass:pass,fail:fail}
          return result;

}
const final=resultReport([34,55,40,73,22])
// const final=resultReport(100
// )
console.log(final)