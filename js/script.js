// =========================================
// REALTIME CLOCK
// =========================================

function updateDateTime() {

    const now = new Date();

    // WAKTU
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("time").textContent =
        hours + ":" + minutes + ":" + seconds;


    // TANGGAL
    const dateOptions = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("id-ID", dateOptions);


    // GREETING
    const hour = now.getHours();

    let greeting = "";

    if (hour >= 5 && hour < 12) {

        greeting = "Hello, Good Morning!";

    } else if (hour >= 12 && hour < 18) {

        greeting = "Hello, Good Afternoon!";

    } else if (hour >= 18 && hour < 24) {

        greeting = "Hello, Good Evening!";

    } else {

        greeting = "Hello, Good Night!";

    }

    document.getElementById("greeting").textContent =
        greeting;
}


// Jalankan pertama kali
updateDateTime();

// Update setiap 1 detik
setInterval(updateDateTime, 1000);



// =========================================
// FOCUS TIMER
// =========================================

// Default timer awal
const defaultTimerMinutes = 25;


// Ambil setting timer yang sebelumnya disimpan
let savedTimerMinutes =
    localStorage.getItem("timerDuration");


// Tentukan durasi timer
let timerDuration =
    savedTimerMinutes !== null
        ? Number(savedTimerMinutes)
        : defaultTimerMinutes;


// Validasi supaya setting tidak rusak
if (
    !Number.isFinite(timerDuration) ||
    timerDuration <= 0
) {

    timerDuration = defaultTimerMinutes;

}


// Timer berjalan menggunakan nilai setting saat ini
let timerMinutes = timerDuration;

let timerSeconds = 0;

let timerInterval = null;

let timerRunning = false;



// =========================================
// TAMPILKAN TIMER
// =========================================

function updateTimerDisplay() {

    const minutes =
        String(timerMinutes).padStart(2, "0");

    const seconds =
        String(timerSeconds).padStart(2, "0");

    document.getElementById("timer").textContent =
        minutes + ":" + seconds;
}



// =========================================
// START
// =========================================

document.getElementById("startBtn").addEventListener(
    "click",
    function () {

        if (timerRunning) {

            return;

        }


        timerRunning = true;


        timerInterval = setInterval(
            function () {

                if (timerSeconds > 0) {

                    timerSeconds--;

                } else if (timerMinutes > 0) {

                    timerMinutes--;

                    timerSeconds = 59;

                } else {

                    clearInterval(timerInterval);

                    timerInterval = null;

                    timerRunning = false;

                    alert("Focus Timer selesai!");

                    return;

                }


                updateTimerDisplay();

            },
            1000
        );

    }
);



// =========================================
// STOP
// =========================================

document.getElementById("stopBtn").addEventListener(
    "click",
    function () {

        clearInterval(timerInterval);

        timerInterval = null;

        timerRunning = false;

    }
);



// =========================================
// RESET
// =========================================

document.getElementById("resetBtn").addEventListener(
    "click",
    function () {

        // Hentikan timer terlebih dahulu
        clearInterval(timerInterval);

        timerInterval = null;

        timerRunning = false;


        // Reset menggunakan setting timer
        // yang terakhir dibuat melalui EDIT
        timerMinutes = timerDuration;

        timerSeconds = 0;


        updateTimerDisplay();

    }
);



// =========================================
// EDIT TIMER
// =========================================

document.getElementById("editTimerBtn").addEventListener(
    "click",
    function () {

        // Tidak boleh edit ketika timer sedang berjalan
        if (timerRunning) {

            alert("Stop timer terlebih dahulu.");

            return;

        }


        const input =
            prompt(
                "Masukkan durasi timer dalam menit:",
                timerDuration
            );


        // User menekan Cancel
        if (input === null) {

            return;

        }


        const newMinutes =
            Number(input);


        // VALIDASI
        if (
            input.trim() === "" ||
            !Number.isFinite(newMinutes) ||
            newMinutes <= 0
        ) {

            alert("Masukkan angka menit yang valid.");

            return;

        }


        // Simpan setting timer baru
        timerDuration =
            Math.floor(newMinutes);


        localStorage.setItem(
            "timerDuration",
            timerDuration
        );


        // Update timer
        timerMinutes =
            timerDuration;

        timerSeconds =
            0;


        updateTimerDisplay();

    }
);



// Tampilkan timer awal
updateTimerDisplay();



// =========================================
// TASKS
// =========================================

const taskInput =
    document.getElementById("taskInput");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const taskList =
    document.getElementById("taskList");


// Ambil data task dengan aman
let tasks = [];

try {

    const savedTasks =
        localStorage.getItem("tasks");

    if (savedTasks) {

        const parsedTasks =
            JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {

            tasks = parsedTasks;

        }

    }

} catch (error) {

    console.log("Data task lama tidak valid.");

    tasks = [];

}



// =========================================
// SIMPAN TASK
// =========================================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}



// =========================================
// TAMPILKAN TASK
// =========================================

function displayTasks() {

    taskList.innerHTML = "";


    tasks.forEach(function (task, index) {

        // =========================
        // TASK ITEM
        // =========================

        const taskItem =
            document.createElement("div");

        taskItem.className =
            "task-item";


        // =========================
        // CHECKBOX
        // =========================

        const checkbox =
            document.createElement("input");

        checkbox.type =
            "checkbox";

        checkbox.className =
            "task-checkbox";

        checkbox.checked =
            task.completed === true;


        // =========================
        // TEXT
        // =========================

        const taskText =
            document.createElement("span");

        taskText.className =
            "task-text";

        taskText.textContent =
            task.text;


        // Kalau sudah selesai
        if (task.completed) {

            taskItem.classList.add(
                "completed"
            );

        }


        // =========================
        // CHECKBOX EVENT
        // =========================

        checkbox.addEventListener(
            "change",
            function () {

                tasks[index].completed =
                    checkbox.checked;

                saveTasks();

                displayTasks();

            }
        );



        // =========================
        // EDIT BUTTON
        // =========================

        const editButton =
            document.createElement("button");

        editButton.type =
            "button";

        editButton.className =
            "edit-task";

        editButton.textContent =
            "Edit";


        editButton.addEventListener(
            "click",
            function () {

                const newText =
                    prompt(
                        "Edit task:",
                        task.text
                    );


                // Jika user menekan Cancel
                if (newText === null) {

                    return;

                }


                const editedText =
                    newText.trim();


                // Tidak boleh kosong
                if (editedText === "") {

                    alert(
                        "Task tidak boleh kosong."
                    );

                    return;

                }


                // Update task
                tasks[index].text =
                    editedText;


                // Simpan perubahan
                saveTasks();


                // Tampilkan kembali
                displayTasks();

            }
        );



        // =========================
        // DELETE BUTTON
        // =========================

        const deleteButton =
            document.createElement("button");

        deleteButton.type =
            "button";

        deleteButton.className =
            "delete-task";

        deleteButton.textContent =
            "Delete";


        deleteButton.addEventListener(
            "click",
            function () {

                tasks.splice(index, 1);

                saveTasks();

                displayTasks();

            }
        );



        // =========================
        // MASUKKAN ELEMENT
        // =========================

        taskItem.appendChild(
            checkbox
        );

        taskItem.appendChild(
            taskText
        );

        taskItem.appendChild(
            editButton
        );

        taskItem.appendChild(
            deleteButton
        );


        taskList.appendChild(
            taskItem
        );

    });

}



// =========================================
// ADD TASK
// =========================================

addTaskBtn.addEventListener(
    "click",
    function () {

        const text =
            taskInput.value.trim();


        // Jangan izinkan kosong
        if (text === "") {

            alert(
                "Masukkan task terlebih dahulu."
            );

            return;

        }


        // =====================================
        // CEK TASK DUPLIKAT
        // =====================================

        const duplicateTask =
            tasks.some(function (task) {

                return task.text.trim().toLowerCase() ===
                    text.toLowerCase();

            });


        // Jika task sudah ada
        if (duplicateTask) {

            alert(
                "Task tersebut sudah ada."
            );

            taskInput.focus();

            return;

        }


        // =====================================
        // BUAT TASK
        // =====================================

        tasks.push({

            text: text,

            completed: false

        });


        // Simpan
        saveTasks();


        // Tampilkan
        displayTasks();


        // Kosongkan input
        taskInput.value = "";

        taskInput.focus();

    }
);



// =========================================
// ENTER UNTUK ADD TASK
// =========================================

taskInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            addTaskBtn.click();

        }

    }
);



// Tampilkan task saat pertama kali dibuka
displayTasks();



// =========================================
// QUICK LINKS
// =========================================

const linkNameInput =
    document.getElementById("linkNameInput");

const linkUrlInput =
    document.getElementById("linkUrlInput");

const addLinkBtn =
    document.getElementById("addLinkBtn");

const linkList =
    document.getElementById("linkList");


// Ambil link dengan aman
let links = [];

try {

    const savedLinks =
        localStorage.getItem("quickLinks");

    if (savedLinks) {

        const parsedLinks =
            JSON.parse(savedLinks);

        if (Array.isArray(parsedLinks)) {

            links = parsedLinks;

        }

    }

} catch (error) {

    console.log("Data quick link lama tidak valid.");

    links = [];

}



// =========================================
// SIMPAN LINK
// =========================================

function saveLinks() {

    localStorage.setItem(
        "quickLinks",
        JSON.stringify(links)
    );

}



// =========================================
// TAMPILKAN LINK
// =========================================

function displayLinks() {

    linkList.innerHTML = "";


    links.forEach(function (item, index) {

        // =========================
        // LINK ITEM
        // =========================

        const linkItem =
            document.createElement("div");

        linkItem.className =
            "link-item";


        // =========================
        // LINK
        // =========================

        const link =
            document.createElement("a");

        link.textContent =
            item.name;

        link.href =
            item.url;

        link.target =
            "_blank";

        link.rel =
            "noopener noreferrer";


        // =========================
        // DELETE
        // =========================

        const deleteButton =
            document.createElement("button");

        deleteButton.type =
            "button";

        deleteButton.className =
            "delete-link";

        deleteButton.textContent =
            "×";


        deleteButton.addEventListener(
            "click",
            function () {

                links.splice(index, 1);

                saveLinks();

                displayLinks();

            }
        );


        // Masukkan element
        linkItem.appendChild(link);

        linkItem.appendChild(deleteButton);

        linkList.appendChild(linkItem);

    });

}



// =========================================
// ADD LINK
// =========================================

addLinkBtn.addEventListener(
    "click",
    function () {

        const name =
            linkNameInput.value.trim();

        let url =
            linkUrlInput.value.trim();


        // Validasi
        if (
            name === "" ||
            url === ""
        ) {

            alert(
                "Nama link dan URL harus diisi."
            );

            return;

        }


        // Tambahkan https
        if (
            !url.startsWith("http://") &&
            !url.startsWith("https://")
        ) {

            url =
                "https://" + url;

        }


        // Tambahkan link
        links.push({

            name: name,

            url: url

        });


        // Simpan
        saveLinks();


        // Tampilkan
        displayLinks();


        // Kosongkan input
        linkNameInput.value = "";

        linkUrlInput.value = "";

        linkNameInput.focus();

    }
);



// =========================================
// ENTER DI URL
// =========================================

linkUrlInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            addLinkBtn.click();

        }

    }
);



// Tampilkan link
displayLinks();



// =========================================
// DARK MODE
// =========================================

const themeToggle =
    document.getElementById("themeToggle");


// Ambil theme tersimpan
const savedTheme =
    localStorage.getItem("theme");


// Cek theme awal
if (savedTheme === "dark") {

    document.body.classList.add(
        "dark-mode"
    );

    themeToggle.textContent =
        "☀️";

} else {

    themeToggle.textContent =
        "🌙";

}



// =========================================
// TOGGLE MODE
// =========================================

themeToggle.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark-mode"
        );


        const darkMode =
            document.body.classList.contains(
                "dark-mode"
            );


        if (darkMode) {

            themeToggle.textContent =
                "☀️";

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            themeToggle.textContent =
                "🌙";

            localStorage.setItem(
                "theme",
                "light"
            );

        }

    }
);