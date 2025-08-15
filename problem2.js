function  onlyCharacter( str ) {
     if(typeof str !== 'string'){
         return "invalid"
     }
    
     const sentence=str.split(' ').join('');
     const capital=sentence.toUpperCase();
     return capital;
}
// const str=onlyCharacter(" ha ck m e 1 @ru.c  n  ");
const str=onlyCharacter([54]);
console.log(str)