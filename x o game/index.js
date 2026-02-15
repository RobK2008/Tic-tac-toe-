let turn = "X"; 
let gameOver = false; 

function myFunc(element) {
    if (element.innerHTML !== "" || gameOver) {
        return;
    }

    let img = document.createElement("img");
    img.classList.add(turn); 

    if (turn === "X") {
        img.src = "images/1x.png";
        element.appendChild(img);
        checkWinner(); 
        if (!gameOver) turn = "O"; 
    } else {
        img.src = "images/1o.png";
        element.appendChild(img);
        checkWinner(); 
        if (!gameOver) turn = "X";
    }

    img.style.width = "80%";
    img.style.height = "80%";
}

function checkWinner() {
    const cells = document.getElementsByClassName("cell");
    
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6]             
    ];

    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        
        
        if (cells[a].innerHTML !== "" && 
            cells[a].querySelector('img').classList.contains(turn) &&
            cells[b].innerHTML !== "" && 
            cells[b].querySelector('img').classList.contains(turn) &&
            cells[c].innerHTML !== "" && 
            cells[c].querySelector('img').classList.contains(turn)) {
            
            gameOver = true;

           
            setTimeout(() => {
                alert("Շնորհավորում ենք! " + turn + "-ը հաղթեց:");
                location.reload(); 
            }, 500);
            return;
        }
    }


    checkDraw(cells);
}

function checkDraw(cells) {
    let count = 0;
    for (let cell of cells) {
        if (cell.innerHTML !== "") {
            count++;
        }
    }


    if (count === 9 && !gameOver) {
        setTimeout(() => {
            alert("Ոչ-ոքի:");
            location.reload();
        }, 500);
    }
}