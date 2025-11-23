//UPPGIFT 2

{
  let namn = "Nils";
  const efternamn = "Crüsell";
  var ålder = 21;
  console.log(namn);
  console.log(efternamn);
  console.log(ålder);
}

/*
console.log(namn);      -Fungerar inte
console.log(efternamn); -Fungerar inte
console.log(ålder);     -Går bra utanför blocket

REFLEKTION 2
let-    gäller endast i sitt block, vilket gör att console.log måste placeras i blocket
const-  gäller också bara inom blocket. så man når det ej utanför blocket
var-    är en variabel som nås från hela programmet. spelar ingen roll vart man placerar console.log 
*/

//UPPGIFT 3

console.log("***Testar 3 = 3***");

console.log("3" == 3); //true
console.log("3" == 2); //false

console.log("3" === 3); // false
console.log("3" === 2); //false

console.log("***Testar null, NaN och undefined***");

console.log(NaN == NaN); //false
console.log(NaN === NaN); //false

console.log(null == null); //true
console.log(null === null); //true

console.log(null == undefined); //true
console.log(null === undefined); //false

console.log(undefined == undefined); //true
console.log(undefined === undefined); //true

console.log(undefined ? "truthy" : "falsy");

//REFLEKTION 3
/*
-NaN står för not a number och är vad som helst förutom en siffra.

-null är ett helt tomt värde.

-undefined är när ingen tilldelning har gjorts.


-== jämför värden och kan konvertera datatyper automatiskt.
-=== är en strikt jämförelse den typkonverterar inte.

"3" == 3 är true för att den konverterar string till siffra
"3" == 2 blir falskt då för att 3 är inte 2

"3" === 3 är faskt för att string "3" är inte samma som siffran 3, de är olika datatyper.
"3" === 2 är också faskt för att det både är fel datatyp och fel siffra


NaN == NaN är ett special värde som aldrig är lika som sig själft
NaN === NaN samma här

null == null är true då de är samma typ och värde
null === null är true då de är samma typ och värde

null == undefined är true då båda ses som ett tomt värde
null === undefined är falskt även fast det är samma värde, Den strikta jämförelsen ser att de är olika datatyper.

undefined == undefined är true då de är samma typ och värde
undefined === undefined är true då de är samma typ och värde



När ett uttryck står för sig själv i en teneary operator eller inom paranteserna av en if-sats
så kollar den om värdet är truthy eller falsy. Är värde truthy i en if-sats så kommer blocket att köra.
Är värdet falsy så kommer den inte köra.
I en teneary operator så kollar man på värdet innan ? och om det är falsy så skrivs det anda värdet ut
och om det är truthy så skrivs det första värde ut. 
Eftersom undefined är ett falsy värde så kommer det andra värdet falsy skrivas ut i exemplet

console.log(undefined ? "truthy" : "falsy");
*/

//UPPGIFT 4

//funktions deklaration - ger funktionen ett namn direkt, denna kan även anropas innan deklarationen.
function greet(name) {
  return "Hej " + name;
}
const greetValue = greet("Nils");
console.log(greetValue);

//Funtions uttryck - skapar först en variabel som blir tilldelad funktionen
const greetExpr = function (name) {
  return "Hej " + name;
};
console.log(greetExpr("Leah"));

//Arrow funktion - liknade funktionsuttrycket, skapar också en variabel men gör hela kortare
const greetArrow = (name) => {
  return "Hej " + name;
};
console.log(greetArrow("Mikaela"));

let name = "Bosse";
console.log(name);

/*
Parameter - är en platshållare som antingen har eller väntar på ett värde.
Variabel - är en "box" som sparar ett värde. 
Argument - Är själva värdet som skickas in när man anropar fuktionen

Om man ändrar parametern name så kommer bara den i blocket ändras. det kommer inte påverka bosses utskrift.
Om jag ändrar variabeln name i roten så är det den som gäller i den globala kontexten men inte innuti funktionerna
Båda kan heta name utan problem då de ligger i olika scope.

Funktions deklarationen är den enda som går att anropa innan funktionen skapats.

*/
