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
const result=bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 })
// const result=bestTeam({ name: "Germany", foul: 12, cardY: 0, cardR: 0 },
// { name: "Sweden", foul: 7, cardY: 4, cardR: 1 })

console.log(result)