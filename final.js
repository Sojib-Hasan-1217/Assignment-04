// ---1
function totalFine(fare) {
    if (typeof fare !== "number" || fare <= 0) {
        return "invalid"
    }
    const serviceCharge = 30;
    const ticketPrice = fare;
    const ticketVat = ticketPrice * (20 / 100);
    const totalFine = ticketPrice + ticketVat + serviceCharge;
    return totalFine;

}

// ----2
function  onlyCharacter( str ) {
     if(typeof str !== 'string'){
         return "invalid"
     }
    
     const sentence=str.split(' ').join('');
     const capital=sentence.toUpperCase();
     return capital;
}
// ----3
function  bestTeam( player1, player2 ) {
      if(typeof player1 !== 'object' || typeof player2 !=='object'){
        return "invalid"
      }
      const team1Fouls=player1.foul + player1.cardY + player1.cardR;
      const team2Fouls=player2.foul + player2.cardY + player2.cardR;
         if(team1Fouls >team2Fouls){
           return player2.name;
        }
         else if(team1Fouls < team2Fouls){
           return player1.name
        }
         else {
           return 'Tie';
        }
    
}

// ----4

function  isSame(arr1 , arr2 ) {

    if(!Array.isArray(arr1) || !Array.isArray(arr2)){
        return "invalid"
    }

   if(arr1.length !==arr2.length){
        return false;
   }

   let i=0;
   while(i<arr1.length){
        if(arr1[i]!==arr2[i]){
          return false;
        }
        i++; 
   }
   
    return true;

}
// ------5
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
       if(marks[i]>40){
           pass +=1;
       }

      else{fail +=1}
     }
         const result={finalScore:finalScore,pass:pass,fail:fail}
          return result;

}