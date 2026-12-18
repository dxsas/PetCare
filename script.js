var petPhotoInput = document.getElementById("pet-photo");
var photoLabel = document.getElementById("photo-label");
var petCard = document.getElementById("pet-card");
var cardFields = document.querySelectorAll(".info-value");
var cardSaveBtn = document.getElementById("card-save-btn");
var cardSaveText = document.getElementById("card-save-text");
var cardDeleteBtn = document.getElementById("card-delete-btn");
petPhotoInput.addEventListener("change", function () {
    var file = petPhotoInput.files[0];
    if (file) {
        var reader = new FileReader();
        reader.onload = function (e) {
            photoLabel.innerHTML = '<img src="' + e.target.result + '" alt="Фото питомца">';
        };
        reader.readAsDataURL(file);
    }
});
cardSaveBtn.addEventListener("click", function () {
    petCard.classList.add("saved");
    cardSaveText.textContent = "Сохранено!";
    for (var i = 0; i < cardFields.length; i++) {
        if (cardFields[i].textContent.trim() !== "") {
            cardFields[i].style.color = "#2E7D32";
        }
    }
    setTimeout(function () {
        cardSaveText.textContent = "Сохранить";
    }, 1500);
});
cardDeleteBtn.addEventListener("click", function () {
    for (var i = 0; i < cardFields.length; i++) {
        cardFields[i].textContent = "";
        cardFields[i].style.color = "#2E7D3280";
    }
    petPhotoInput.value = "";
    photoLabel.innerHTML = '<span class="photo-placeholder">+</span>';
    petCard.classList.remove("saved");
});

var dayNotes = document.querySelectorAll(".day-note");
var reminderCard = document.getElementById("reminder-card");
var remDay = document.getElementById("rem-day");
var remTime = document.getElementById("rem-time");
var remText = document.getElementById("rem-text");
var remindersNavIcon = document.querySelector(".section-reminders");
var remindersList = [
    { dayNum: 20, day: "20/12", time: "17:30", text: "Запись на груминг" },
    { dayNum: 24, day: "24/12", time: "11:00", text: "Плановая прививка" },
    { dayNum: 28, day: "28/12", time: "19:00", text: "Купить корм" }
];
function sortReminders() {
    remindersList.sort(function (a, b) {
        return a.dayNum - b.dayNum;
    });
}
function checkReminderGlow() {
    if (remindersList.length === 0) {
        remindersNavIcon.classList.remove("has-new");
        return;
    }
    var today = new Date().getDate();
    var nearestDay = remindersList[0].dayNum;
    var daysLeft = nearestDay - today;
    if (daysLeft >= 0 && daysLeft <= 1) {
        remindersNavIcon.classList.add("has-new");
    } else {
        remindersNavIcon.classList.remove("has-new");
    }
}
for (var i = 0; i < dayNotes.length; i++) {
    dayNotes[i].addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            this.blur();
            var noteValue = this.textContent.trim();
            var parentCell = this.parentElement;
            var dayNumber = Number(parentCell.querySelector(".day-num").textContent);
            var foundIndex = -1;
            for (var j = 0; j < remindersList.length; j++) {
                if (remindersList[j].dayNum === dayNumber) {
                    foundIndex = j;
                }
            }
            if (noteValue !== "") {
                if (foundIndex !== -1) {
                    remindersList[foundIndex].text = noteValue;
                } else {
                    var dayStr = dayNumber < 10 ? "0" + dayNumber : String(dayNumber);
                    remindersList.push({
                        dayNum: dayNumber,
                        day: dayStr + "/12",
                        time: "12:00",
                        text: noteValue
                    });
                }
                sortReminders();
                updateTopReminder();
            } else if (foundIndex !== -1) {
                remindersList.splice(foundIndex, 1);
                updateTopReminder();
            }
        }
    });
}
function updateTopReminder() {
    if (remindersList.length > 0) {
        remDay.textContent = remindersList[0].day;
        remTime.textContent = remindersList[0].time;
        remText.textContent = remindersList[0].text;
    } else {
        remDay.textContent = "--/--";
        remTime.textContent = "--:--";
        remText.textContent = "Напоминаний больше нет";
    }
    checkReminderGlow();
}
reminderCard.addEventListener("click", function () {
    if (remindersList.length > 0) {
        remindersList.shift();
        updateTopReminder();
    }
});
sortReminders();
updateTopReminder();

var isEditing = false;
var diaryData = {
    like: [],
    dontlike: [],
    forbidden: []
};
var editBtn = document.getElementById("edit-btn");
var saveBtn = document.getElementById("save-btn");
var addBlocks = [
    document.getElementById("like-add"),
    document.getElementById("dontlike-add"),
    document.getElementById("forbidden-add")
];
function renderLists() {
    renderOneList("like", "like-list");
    renderOneList("dontlike", "dontlike-list");
    renderOneList("forbidden", "forbidden-list");
}
function renderOneList(key, elementId) {
    var container = document.getElementById(elementId);
    container.innerHTML = "";
    var items = diaryData[key];
    for (var i = 0; i < items.length; i++) {
        var row = document.createElement("div");
        row.className = "list-item";
        var num = document.createElement("div");
        num.className = "item-number";
        num.textContent = i + 1;
        var text = document.createElement("div");
        text.className = "item-text";
        text.textContent = items[i];
        row.appendChild(num);
        row.appendChild(text);
        if (isEditing) {
            var delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "item-delete";
            delBtn.textContent = "×";
            delBtn.setAttribute("data-key", key);
            delBtn.setAttribute("data-index", i);
            delBtn.addEventListener("click", function () {
                var listKey = this.getAttribute("data-key");
                var itemIndex = Number(this.getAttribute("data-index"));
                diaryData[listKey].splice(itemIndex, 1);
                renderLists();
            });
            row.appendChild(delBtn);
        }
        container.appendChild(row);
    }
}
function setupAddInput(inputId, key) {
    var input = document.getElementById(inputId);
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            var value = input.value.trim();
            if (value !== "") {
                diaryData[key].push(value);
                input.value = "";
                renderLists();
            }
        }
    });
}
setupAddInput("like-input", "like");
setupAddInput("dontlike-input", "dontlike");
setupAddInput("forbidden-input", "forbidden");
editBtn.addEventListener("click", function () {
    isEditing = true;
    for (var i = 0; i < addBlocks.length; i++) {
        addBlocks[i].style.display = "block";
    }
    renderLists();
});
saveBtn.addEventListener("click", function () {
    isEditing = false;
    for (var i = 0; i < addBlocks.length; i++) {
        addBlocks[i].style.display = "none";
    }
    renderLists();
});
renderLists();
