// Ex 1
function FirstToUpp(str) {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

const input = "the quick brown fox";
const output = FirstToUpp(input);
console.log(output); 

//Ex 2
 function largestNum(a,b,c){
    if (a >= b && a >= c){
        return a;
    }
    else if (b >= a && b >= c){
        return b;
    }
    else if ( c >= a && c >= b){
        return c;
    }
 }

 const num1 = 45;
 const num2 = 76;
 const num3 = 108;
 const largest = largestNum(num1,num2,num3);
 console.log("Largest num is "+ largest);

 //Ex 3
function moveLastThreeToFront(str) {
  if (str.length < 3) {
    throw new Error("String must be at least 3 characters long.");
  }
  const lastThree = str.slice(-3);
  const rest = str.slice(0, -3);
  return lastThree + rest;
}

console.log(moveLastThreeToFront("JavaScript")); 
console.log(moveLastThreeToFront("Python"));    
 //Ex 4
 let type = "";
 function FindTypeAngle(angle){
    if(0<=angle<=360 ){
        if(0<angle<90){
        type = "acute"
        return type;
    }
    else if(angle = 90){
        type = "right";
        return type;
    }
    else if (90<angle<360 ){
        type = "obtus"
        return type;
    }
    else{
        type = "flat";
        return type;
    }
    }
 }

 const angle1 = 80;
 const angle2 = 104;
 const angle3 = 360;
 const angle4 = 90;
 const typeofangle = FindTypeAngle(angle1);
 console.log(angle1 +" is an "+ typeofangle + " angle");
 const typeofangle2 = FindTypeAngle(angle2);
 console.log(angle2 +" is an "+ typeofangle2 + " angle");
 const typeofangle3 = FindTypeAngle(angle3);
 console.log(angle3 +" is an "+ typeofangle3 + " angle");
 const typeofangle4 = FindTypeAngle(angle4);
 console.log(angle4 +" is an "+ typeofangle4 + " angle");