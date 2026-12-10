
let a=  document.getElementById("image");
var flag=1;
document.getElementById("ev").addEventListener("click",
function bulbOnOff(){

   if(flag==1){
      a.src="./light-bulb-on.jpeg";
      flag=0;
   }else{
      a.src="./light-bulb-off.jpeg";
      flag=1;
   }
   }
);