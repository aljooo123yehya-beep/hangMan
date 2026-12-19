//Letters
const letters="abcdefghijklmnopqrstuvwxyz"
//get Array from letters
let lettersArray =Array.from(letters)

//select of element
let lettersContainer=document.querySelector(".letters");


//category



//genarate letters
lettersArray.forEach((el)=>{
    let Span=document.createElement("span")
    Span.classList.add("letter-box")
    Span.innerHTML=el;
    lettersContainer.appendChild( Span)
})
let words={
    programming:["php","javescript","go","scala","fortran","r","mysql","python"],
    movies:["prestige","inception","interstellar","whiplash","memento","coco","up"],
    people:["Albert Einstein","hitchcock","alexender","cleopatra","mahatma ghandi"],
    contries:["syria","palestine","yemen","eygpt","bahrain","qatar"]
}
let allKeys=Object.keys(words);
//random Number Depond On
let randomPropNumber=Math.floor(Math.random()*allKeys.length);
//category
let randomPropName=allKeys[randomPropNumber];
//category words
let randomPropValue=words[randomPropName];
//random number depend on words
let randomValueNumber=Math.floor(Math.random()*randomPropValue.length);
//cate
let randomValueValue=randomPropValue[randomValueNumber];



//set category info
document.querySelector(".game-info .category span").innerHTML=randomPropName
//select Letters Guss
let lettersGuessContainer =document.querySelector(".letters-guss");

// convert chosen word to Array
let LettersAndSpace = Array.from(randomValueValue)

//craete span Depend on word
LettersAndSpace.forEach((letter)=>{
    //create space
    let emptySpan =document.createElement("span");
    //if letter is space
    if(letter===" "){
        emptySpan.classList.add("has-space");
    }
    //append span to the guss letters guess contiener

    lettersGuessContainer.appendChild(emptySpan)
})

//select guss spans
let guessSpans=document.querySelectorAll(".letters-guss span");

let wrongAttempts =0;
//select Draw Element

let theDraw = document.querySelector(".hangMan-drow");


//handle click on letters
document.addEventListener("click",(e)=>{

    //set the chose status
    let theStatus=false;


    if(e.target.className === 'letter-box'){
        e.target.classList.add("clicked");

        //get clicked letter
        let theClickLetter=e.target.innerHTML.toLowerCase();
        

        //the chosen word
        let theChosenWord= Array.from(randomValueValue.toLowerCase());

        theChosenWord.forEach((wordLetter,wordIndex)=>{
            //if the clicked letter = to one of the chosen
            if(theClickLetter==wordLetter){

                theStatus=true;
                guessSpans.forEach((span,indexSpan)=>{

                    if(wordIndex===indexSpan){
                        span.innerHTML=theClickLetter;

                    }
                });
            };
        });
        // if letter is wrong
        if(theStatus!==true){
            //Increase The wrong
            wrongAttempts++;
            //add class wrong 
            theDraw.classList.add(`wrong-${wrongAttempts}`);
            if(wrongAttempts===8){

                document.querySelector(".fail").style.display="flex";
                let again =document.querySelector(".myButton button")
                again.style.display="block";
                again.addEventListener("click",function(){
                    history.go(0)
                })
                lettersContainer.classList.add("fineshed")
            }

        }
    }
})
