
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

const result=isSame([12,57,8],[12,57,8])
console.log(result)