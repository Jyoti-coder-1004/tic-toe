let boxes = document.querySelectorAll(".box");
let restart=document.querySelector('.reset');
let msg = document.querySelector('#msg');
let turn=true;

restart.addEventListener('click',()=>{
    turn=true;
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
    msg.classList.add("hide");
})

boxes.forEach((box)=> {
    box.addEventListener('click',() => {
        if(turn){
            box.innerText="O";
            turn=false;
        }
        else{
            box.innerText="X";
            turn=true;
        }
        box.disabled = true;
        checkwinner();
    });
});
const winpattern =[ 
    [0,1,2], 
    [3,4,5], 
    [6,7,8],  
    [0,3,6], 
    [1,4,7], 
    [2,5,8], 
    [0,4,8], 
    [2,4,6],
];
const checkwinner=()=> {
    for(let pattern of winpattern){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if(pos1!='' && pos2!='' && pos3!=''){
            if(pos1===pos2 && pos2===pos3)
                showwinner(pos1);
        }
    }    
};
const showwinner =(e)=> {
    msg.innerText = `!!! Congratulation !!! 🏆 ${e} 🏆 !!! you win !!!`;
    msg.classList.remove("hide");
    for(let box of boxes){
        box.disabled=true;
    }
}