let money = 20;
let score = 0;
let currentScenario = 0;
let currentTask = 0;
let vocabDone = false;

let bgMusic = document.getElementById("bgMusic");
let clickSound = document.getElementById("clickSound");
let correctSound = document.getElementById("correctSound");
let wrongSound = document.getElementById("wrongSound");

const scenarios = [
    {
    background:"images/dorm.png",
    vocab:[
        {en:"pocket money", ru:"карманные деньги"},
        {en:"allowance", ru:"карманные деньги"},
        {en:"save", ru:"экономить"},
        {en:"spend", ru:"тратить"},
        {en:"budget", ru:"бюджет"},
        {en:"expenses", ru:"расходы"},
        {en:"money", ru:"деньги"}
    ],
    tasks:[
        {
            text:"What is pocket money? 💡",
            answers:[
                {text:"Money given regularly by parents to a child", correct:true, hint:"Correct! This is usually called allowance."},
                {text:"Money earned by working in a bank", correct:false, hint:"Wrong! That’s a salary, not pocket money."},
                {text:"Money found on the street", correct:false, hint:"Incorrect! Pocket money is given by parents."}
            ]
        },
        {
            text:"Give examples of family mandatory expenses 💰",
            answers:[
                {text:"Rent, electricity, food", correct:true, hint:"Correct! These are essential family expenses."},
                {text:"Video games and candy", correct:false, hint:"Wrong! These are optional expenses, not mandatory."},
                {text:"Vacations and parties", correct:false, hint:"Incorrect! Optional spending is not considered mandatory."}
            ]
        }
    ]
},
    {
        background:"images/shopping.png",
        vocab:[
            {en:"price", ru:"цена"},
            {en:"discount", ru:"скидка"},
            {en:"receipt", ru:"чек"},
            {en:"store", ru:"магазин"}
        ],
        tasks:[
            {
                text:"You see a toy for $12 but have only $10. What can you do? 💭",
                answers:[
                    {text:"Buy it anyway / Купить", correct:false, hint:"Not enough money!"},
                    {text:"Look for a discount / Save / Искать скидку / Экономить", correct:true, hint:"Correct! Find a discount or save money."}
                ]
            }
        ]
    },
    {
    background:"images/school.png",
    vocab:[
        {en:"budget", ru:"бюджет"},
        {en:"income", ru:"доход"},
        {en:"expenses", ru:"расходы"},
        {en:"save", ru:"экономить"},
        {en:"allowance", ru:"карманные деньги"}
    ],
    tasks:[
        {
            text:"What is a personal budget? 💡",
            answers:[
                {text:"A plan for your money ", correct:true, hint:"Correct! A personal budget helps manage money."},
                {text:"Buying anything you want ", correct:false, hint:"Wrong! That is not budgeting."},
                {text:"Only saving money ", correct:false, hint:"Not exactly. A budget is planning both income and expenses."}
            ]
        },
        {
            text:"How can a student save money? 💰",
            answers:[
                {text:"Save part of pocket money ", correct:true, hint:"Correct! Saving a portion of allowance is smart."},
                {text:"Spend all money immediately", correct:false, hint:"Wrong! That does not help to save."},
                {text:"Ask friends for money", correct:false, hint:"Not a safe way to manage finances."}
            ]
        }
    ]
    },
    {
    background:"images/bank.png",
    vocab:[
        {en:"bank", ru:"банк"},
        {en:"credit", ru:"кредит"},
        {en:"loan", ru:"заём"},
        {en:"interest", ru:"процент"},
        {en:"fraud", ru:"мошенничество"},
        {en:"income", ru:"доход"},
        {en:"expenses", ru:"расходы"}
    ],
    tasks:[
        {
            text:"Who are financial fraudsters? 💡",
            answers:[
                {text:"People who trick others to steal money", correct:true, hint:"Correct! Fraudsters try to take money dishonestly."},
                {text:"Bank employees", correct:false, hint:"Wrong! Bank employees are usually trusted professionals."},
                {text:"People who save money", correct:false, hint:"Incorrect! Saving money is safe and responsible."}
            ]
        },
        {
            text:"Give examples of income and expenses. 💰",
            answers:[
                {text:"Income: allowance; Expenses: snacks", correct:true, hint:"Correct! This is a simple example of personal income and expenses."},
                {text:"Income: spending money; Expenses: saving", correct:false, hint:"Wrong! That mixes income and expenses."},
                {text:"Income: stealing; Expenses: borrowing", correct:false, hint:"Incorrect! Illegal actions are not considered income in personal finance."}
            ]
        }
    ]
},
    {
    background:"images/savings.png",
    vocab:[
        {en:"save", ru:"экономить"},
        {en:"budget", ru:"бюджет"},
        {en:"shopping list", ru:"список покупок"},
        {en:"discount", ru:"скидка"},
        {en:"expense", ru:"расход"},
        {en:"smart choice", ru:"разумный выбор"}
    ],
    tasks:[
        {
            text:"How can you save money on groceries? 💡",
            answers:[
                {text:"Buy only what you need and look for discounts", correct:true, hint:"Correct! Planning and discounts help save money."},
                {text:"Buy everything you like without checking prices", correct:false, hint:"Wrong! This increases your expenses."},
                {text:"Ignore sales and promotions", correct:false, hint:"Incorrect! You can save by using discounts."}
            ]
        },
        {
            text:"What is the best way to manage a personal budget?",
            answers:[
                {text:"Track income and expenses and plan spending", correct:true, hint:"Correct! This is the key to a smart budget."},
                {text:"Spend money as soon as you get it", correct:false, hint:"Wrong! This can lead to overspending."},
                {text:"Only save without tracking expenses", correct:false, hint:"Incorrect! Tracking is important to save effectively."}
            ]
        }
    ]
},
    {
        background:"images/emergency.png",
        vocab:[
            {en:"emergency", ru:"чрезвычайная ситуация"},
            {en:"fund", ru:"фонд"},
            {en:"save", ru:"экономить"},
            {en:"risk", ru:"риск"}
        ],
        tasks:[
            {
                text:"You have $5 saved for emergencies. Your phone breaks and costs $20. What will you do? 💭",
                answers:[
                    {text:"Spend all / Потратить всё", correct:false, hint:"You will still be short!"},
                    {text:"Ask parents / Попросить родителей", correct:true, hint:"Good! You handled it safely."},
                    {text:"Ignore / Игнорировать", correct:false, hint:"Not safe!"}
                ]
            }
        ]
    }
];

function startGame(){
    clickSound.play();
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("levelSelectScreen").classList.remove("hidden");
    bgMusic.play();
}

function startScenario(index){
    clickSound.play();
    currentScenario = index;
    currentTask = 0;
    vocabDone = false;
    money = 20;
    score = 0;
    document.getElementById("money").innerText = money;
    document.getElementById("score").innerText = score;
    document.getElementById("levelSelectScreen").classList.add("hidden");
    loadVocab();
    document.body.style.backgroundImage = `url('${scenarios[index].background}')`;
    document.body.style.backgroundSize = "cover";
}

function loadVocab(){
    document.getElementById("vocabScreen").classList.remove("hidden");
    let list = document.getElementById("vocabList");
    list.innerHTML = "";
    scenarios[currentScenario].vocab.forEach(word=>{
        list.innerHTML += `<p>${word.en} — ${word.ru}</p>`;
    });
}

function startVocabTask(){
    clickSound.play();
    vocabDone = true;
    document.getElementById("vocabScreen").classList.add("hidden");
    showTask();
}

function showTask(){
    document.getElementById("taskScreen").classList.remove("hidden");
    let task = scenarios[currentScenario].tasks[currentTask];
    document.getElementById("taskText").innerText = task.text;
    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";
    task.answers.forEach((ans,i)=>{
        let btn = document.createElement("button");
        btn.innerText = ans.text;
        btn.onclick = ()=>checkAnswer(i);
        answersDiv.appendChild(btn);
    });
    document.getElementById("hintBox")?.remove();
}

function checkAnswer(index){
    let ans = scenarios[currentScenario].tasks[currentTask].answers[index];
    document.getElementById("hintBox")?.remove();
    let hintDiv = document.createElement("div");
    hintDiv.id = "hintBox";
    hintDiv.innerText = ans.hint;
    document.getElementById("taskContainer").appendChild(hintDiv);

    if(ans.correct){
        correctSound.play();
        score += 1;
        money += ans.effect || 0;
    } else {
        wrongSound.play();
        money += ans.effect || 0;
        return;
    }
    document.getElementById("money").innerText = money;
    document.getElementById("score").innerText = score;
    currentTask++;
    if(currentTask >= scenarios[currentScenario].tasks.length){
        alert("Level Completed! ✅ Score: " + score);
        document.getElementById("taskScreen").classList.add("hidden");
        document.getElementById("levelSelectScreen").classList.remove("hidden");
    } else {
        showTask();
    }
}

function backToLevels(){
    clickSound.play();
    document.getElementById("vocabScreen").classList.add("hidden");
    document.getElementById("taskScreen").classList.add("hidden");
    document.getElementById("levelSelectScreen").classList.remove("hidden");
}