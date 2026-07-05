let habits = JSON.parse(localStorage.getItem("habits"))

if (habits === null) {
    habits = [];
}

for (let habit of habits) {
    createHabit(habit);
}

function createHabit(habit) {
    document.getElementById("container").innerHTML += `

        <div class="habit" data-text="${habit.text}">
            <div class="edit">
                <p class="habitp">📝 ${habit.text}</p>
                <button class="editbutton" onclick="buttonedit(this)">✏️Edit</button>
                <button class="deletebutton" onclick="deletehabit(this)">🗑️Delete</button>
            </div>
            <h5>🔥 strike: ${habit.streak}</h5>
            <div class="complected">
                <button class="buttoncompl" onclick="verification(this)">⬜</button>
                <p>complected today</p>
            </div>
        </div>
        `
}

function add() {
    let text = document.getElementById("input").value;

    if (text.trim() === "") {
        return;
    }

    let habit = {
            text: text,
            lastCompleted: "",
            streak: 0
    }

    habits.push(habit);

    localStorage.setItem("habits", JSON.stringify(habits))

    createHabit(habit);

    document.getElementById("input").value = "";
}

function verification(e) {

    let today = new Date().toISOString().split("T")[0];

    let habitEl = e.closest(".habit");
    let text = habitEl.dataset.text;

    let index = habits.findIndex(h => h.text === text);

    if (index === -1) return;

    let habit = habits[index];

    let last = habit.lastCompleted;

    if (last === "") {
        habit.streak = 1;
        habit.lastCompleted = today;
    }
    else {

        let todayDate = new Date(today);
        let lastDate = new Date(last);

        todayDate.setHours(0,0,0,0);
        lastDate.setHours(0,0,0,0);

        let diff = (todayDate - lastDate) / (1000 * 60 * 60 * 24);

        if (diff === 0) {}

        else if (diff === 1) {
            habit.streak++;
            habit.lastCompleted = today;
        }

        else if (diff > 1) {
            habit.streak = 1;
            habit.lastCompleted = today;
        }
    }

    if (e.innerHTML == "⬜") {
        e.innerHTML = "✅";
    }
    else e.innerHTML = "⬜";

    localStorage.setItem("habits", JSON.stringify(habits));

    habitEl.querySelector("h5").textContent = `🔥 strike: ${habit.streak}`;
}

function buttonedit(e) {
    let habit = e.closest(".habit");
    let editinput = habit.querySelector(".edit");
    let p = habit.querySelector(".habitp");

    let text = p.textContent.replace("📝 ", "");

    editinput.innerHTML = `
        <div class="editinput">
            <input type="text" value="${text}" class="inputedit">
            <button class="buttoninput" onclick="editconfirm(this)">+</button>
        </div>
    `;
}

function editconfirm(e) {

    let edit = e.closest(".edit");

    let input = edit.querySelector(".inputedit");
    let newText = input.value;

    let habitEl = e.closest(".habit");

    let oldText = habitEl.dataset.text;

    let index = habits.findIndex(h => h.text === oldText);

    if (index !== -1) {
        habits[index].text = newText;
        localStorage.setItem("habits", JSON.stringify(habits));
    }

    habitEl.dataset.text = newText;

    edit.innerHTML = `
        <p class="habitp">📝 ${newText}</p>
        <button class="editbutton" onclick="buttonedit(this)">✏️Edit</button>
        <button class="deletebutton" onclick="deletehabit(this)">🗑️Delete</button>
    `;
}

function deletehabit(e) {

    let task = e.closest(".habit");

    let text = task.dataset.text;

    let index = habits.findIndex(h => h.text === text);

    if (index !== -1) {
        habits.splice(index, 1);
    }

    localStorage.setItem("habits", JSON.stringify(habits));

    task.remove();
}