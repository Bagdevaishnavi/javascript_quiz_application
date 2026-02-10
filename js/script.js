const quiz = [
    { q: "Variable keyword?", o: ["var", "int", "string", "define"], a: 0 },
    { q: "Single line comment?", o: ["//", "##", "<!--", "**"], a: 0 },
    { q: "Not JS datatype?", o: ["Number", "Boolean", "Character", "String"], a: 2 },
    { q: "Console output?", o: ["print()", "console.log()", "echo()", "write()"], a: 1 },
    { q: "Strict equality?", o: ["=", "==", "===", "!="], a: 2 },
    { q: "typeof null?", o: ["null", "object", "undefined", "number"], a: 1 },
    { q: "JSON to object?", o: ["parse()", "JSON.parse()", "convert()", "object()"], a: 1 },
    { q: "Runs once loop?", o: ["for", "while", "do while", "foreach"], a: 2 },
    { q: "Function keyword?", o: ["func", "function", "define", "method"], a: 1 },
    { q: "Add array end?", o: ["push", "pop", "shift", "slice"], a: 0 },
    { q: "Remove last array?", o: ["push", "shift", "pop", "splice"], a: 2 },
    { q: "JS is?", o: ["Compiled", "Interpreted", "Markup", "Database"], a: 1 },
    { q: "DOM full form?", o: ["Document Object Model", "Data Object", "Digital Model", "None"], a: 0 },
    { q: "Click event?", o: ["onpress", "onclick", "onchange", "onhover"], a: 1 },
    { q: "Array property?", o: ["size", "length", "count", "index"], a: 1 },
    { q: "Conditional keyword?", o: ["loop", "var", "if", "push"], a: 2 },
    { q: "Join array?", o: ["concat", "join", "merge", "link"], a: 1 },
    { q: "Boolean values?", o: ["yes/no", "true/false", "1/0", "on/off"], a: 1 },
    { q: "NaN means?", o: ["Not name", "Not number", "Null", "None"], a: 1 },
    { q: "Stop loop?", o: ["exit", "break", "stop", "return"], a: 1 },
    { q: "Alert popup?", o: ["popup", "alert", "show", "notify"], a: 1 },
    { q: "Constant variable?", o: ["var", "let", "const", "static"], a: 2 },
    { q: "Arrow function?", o: ["=>", "->", "==>", "<>"], a: 0 },
    { q: "Array index starts?", o: ["0", "1", "-1", "2"], a: 0 },
    { q: "Check type?", o: ["type", "typeof", "check", "instance"], a: 1 },
    { q: "Repeat string?", o: ["loop", "repeat", "clone", "copy"], a: 1 },
    { q: "Multiple values store?", o: ["Variable", "Array", "String", "Number"], a: 1 },
    { q: "Undefined means?", o: ["Empty", "No value", "Zero", "False"], a: 1 },
    { q: "Object to JSON?", o: ["parse", "stringify", "convert", "json"], a: 1 },
    { q: "JS runs in?", o: ["Browser", "Database", "Compiler", "Server only"], a: 0 }
];

let index = 0;
let answers = new Array(quiz.length).fill(null);

const leftBtns = document.getElementById("leftBtns");
const rightBtns = document.getElementById("rightBtns");

function buildButtons() {
    quiz.forEach((_, i) => {
        let b1 = document.createElement("button");
        b1.textContent = i + 1;
        b1.onclick = () => { index = i; show(); };
        leftBtns.appendChild(b1);

        let b2 = document.createElement("button");
        b2.textContent = i + 1;
        rightBtns.appendChild(b2);
    });
}

function show() {
    const q = quiz[index];

    document.getElementById("badge").innerText = `Question ${index + 1} of ${quiz.length}`;
    document.getElementById("question").innerText = q.q;

    const optDiv = document.getElementById("options");
    optDiv.innerHTML = "";

    q.o.forEach((opt, i) => {
        let label = document.createElement("label");
        label.className = "option";

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "opt";
        radio.checked = answers[index] === i;

        radio.onclick = () => {
            answers[index] = i;
            updateStatus();
        };

        label.appendChild(radio);
        label.append(" " + opt);
        optDiv.appendChild(label);
    });

    updateStatus();
    updateActive();
}

function updateActive() {
    [...leftBtns.children].forEach((b, i) => {
        b.classList.toggle("active", i === index);
    });
}

function updateStatus() {
    let attempted = answers.filter(a => a !== null).length;

    document.getElementById("attempt").innerText = `Attempted: ${attempted}`;
    document.getElementById("notAttempt").innerText = `Not Attempted: ${quiz.length - attempted}`;

    [...rightBtns.children].forEach((b, i) => {
        b.classList.toggle("done", answers[i] !== null);
    });
}

function nextQ() {
    if (index < quiz.length - 1) { index++; show(); }
}

function prevQ() {
    if (index > 0) { index--; show(); }
}

function submitQuiz() {
    let score = 0;
    quiz.forEach((q, i) => {
        if (answers[i] === q.a) score++;
    });
    alert(`congratulation! you have got : ${score} / ${quiz.length}`);
}
buildButtons();
show();
