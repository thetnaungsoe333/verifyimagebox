// UI
const database = [
    {
        question:"Choose Traffic Light ?",
        a:"./images/lambogani.jpg",
        b:"./images/forestandroad.jpg",
        c:"./images/trafficlight.jpg",
        d:"./images/airplane.jpg",
        correctanswer:"a"
    },
    {
        question:"Choose Forest & Road ?",
        a:"./images/lambogani.jpg",
        b:"./images/forestandroad.jpg",
        c:"./images/trafficlight.jpg",
        d:"./images/airplane.jpg",
        correctanswer:"b"
    },
    {
        question:"Choose Lambogani Car ?",
        a:"./images/lambogani.jpg",
        b:"./images/airplane.jpg",
        c:"./images/trafficlight.jpg",
        d:"./images/forestandroad.jpg",
        correctanswer:"a"
    },
    {
        question:"Choose Airplane ?",
        a:"./images/trafficlight.jpg",
        b:"./images/forestandroad.jpg",
        c:"./images/lambogani.jpg",
        d:"./images/airplane.jpg",
        correctanswer:"d"
    }
]

// console.log(database);
console.log(database[0].b);         // ./images/forestandroad.jpg


const getcontainer = document.querySelector('.container');
const getquestion = document.querySelector('.question');
const getinputs = document.querySelectorAll('.answer');     // Nodelist

// console.log(getinputs);     // NodeList(4) [ input#a.answer, input#b.answer, input#c.answer, input#d.answer ]

const geta_img = document.getElementById('a_img'),
    getb_img = document.getElementById('b_img'),
    getc_img = document.getElementById('c_img'),
    getd_img = document.getElementById('d_img');

const getbtn = document.querySelector('.btn');

let currentidx = 0;
let score = 1;

function startquestion(){

    removeselected();

    const currentquest = database[currentidx];

    getquestion.textContent = currentquest.question;
    geta_img.src = currentquest.a;
    getb_img.src = currentquest.b;
    getc_img.src = currentquest.c;
    getd_img.src = currentquest.d;
}

startquestion();

function getsingleinput(){
    let answer;

    getinputs.forEach(function(getinput){
        // console.log(getinput);      // 

        if(getinput.checked){
            // console.log(getinput.id);       // a,b,c,d

            answer = getinput.id;
            // console.log(answer);        // 
        }

    });

    return answer;
}

getbtn.addEventListener('click',function(){
    // console.log("i am working");        // i am working

    const getanswer = getsingleinput();
    // console.log(getanswer);     // 

    if(getanswer){
        // current 
        // question 0
        // currentidx 0

        if(getanswer === database[currentidx].correctanswer){
            score++;
        }

        currentidx++;
        // console.log(currentidx);    //

          //  0 1 2 3 < 4
        if(currentidx < database.length){
            startquestion();
        }else{
            // console.log(score);

            getcontainer.innerHTML = `
                <h3>Total Score : ${score*25}</h3>
                <h4>You answered correctly at ${score}/${database.length} questions.</h4>
                <!-- <button type="button" class="btn" ondblclick="window.location.reload();">Double Click to Reload</button> -->
                <button type="button" class="btn" onclick="doubleclick()">Double Click to Reload</button>
            `;            
        }
    }else{
        window.alert("Choose One Answer");
    }
});

function removeselected(){
    getinputs.forEach(function(getinput){
        return getinput.checked = false;
    });
}

let clicktimes = 0; 

function doubleclick(){
    // console.log(clicktimes);        // 0

    if(clicktimes === 0){
        clicktimes = Date.now();
        // console.log(clicktimes);        //  1759390523754
    }else{
        // 1759390523785 - 1759390523754
        if((Date.now()-clicktimes) < 1000){
            window.location.reload();
            clicktimes = 0;
        }else{
            clicktimes = Date.now();
        }
    }
}






















