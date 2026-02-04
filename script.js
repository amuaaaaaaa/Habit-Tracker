// // window.onload = () => {
// //   // DATE
// //   const d = new Date();
// //   document.getElementById("date").innerText =
// //     d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear();

// //   // LOAD PROFILE
// //   const saved = localStorage.getItem("profileImg");
// //   if (saved) {
// //     document.getElementById("mainProfile").src = saved;
// //   }
// // };

// // function openProfileModal() {
// //   document.getElementById("profileModal").style.display = "flex";
// // }

// // function closeProfileModal() {
// //   document.getElementById("profileModal").style.display = "none";
// // }

// // function setProfile(src) {
// //   document.getElementById("mainProfile").src = src;
// //   localStorage.setItem("profileImg", src);
// //   closeProfileModal();
// // }
// // const defaultHabits = [
// //   "Workout",
// //   "Study",
// //   "Meditation",
// //   "Read",
// //   "Drink Water",
// //   "Sleep 8h",
// //   "No Junk Food",
// //   "Stretching"
// // ];

// // let habits = JSON.parse(localStorage.getItem("habits")) || defaultHabits;

// // function renderHabits() {
// //   const list = document.getElementById("habitList");
// //   list.innerHTML = "";

// //   habits.forEach((habit, index) => {
// //     const div = document.createElement("div");
// //     div.className = "habit-item";

// //     div.innerHTML = `
// //       <input type="checkbox">
// //       <label>${habit}</label>
// //       <button class="remove-btn" onclick="removeHabit(${index})">❌</button>
// //     `;

// //     list.appendChild(div);
// //   });

// //   localStorage.setItem("habits", JSON.stringify(habits));
// // }
// // function addHabit() {
// //   const input = document.getElementById("habitInput");
// //   const value = input.value.trim();

// //   if (value === "") return;

// //   habits.push(value);
// //   input.value = "";
// //   renderHabits();
// // }

// // function removeHabit(index) {
// //   habits.splice(index, 1);
// //   renderHabits();
// // }

// // renderHabits();
// // let chart;

// // function updateChart() {
// //   const completed = habits.filter(h => h.done).length;
// //   const pending = habits.length - completed;

// //   if (chart) chart.destroy();

// //   chart = new Chart(document.getElementById("habitChart"), {
// //     type: "doughnut",
// //     data: {
// //       labels: ["Completed", "Pending"],
// //       datasets: [{
// //         data: [completed, pending],
// //         backgroundColor: ["#00ff88", "#ff4d4d"]
// //       }]
// //     },
// //     options: {
// //       responsive: true,
// //       plugins: {
// //         legend: {
// //           position: "bottom"
// //         }
// //       }
// //     }
// //   });
// // }
// window.onload = () => {
//   // DATE
//   const d = new Date();
//   document.getElementById("date").innerText =
//     d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear();

//   // LOAD PROFILE
//   const saved = localStorage.getItem("profileImg");
//   if (saved) {
//     document.getElementById("mainProfile").src = saved;
//   }

//   renderHabits();
// };

// // PROFILE MODAL
// function openProfileModal() {
//   document.getElementById("profileModal").style.display = "flex";
// }

// function closeProfileModal() {
//   document.getElementById("profileModal").style.display = "none";
// }

// function setProfile(src) {
//   document.getElementById("mainProfile").src = src;
//   localStorage.setItem("profileImg", src);
//   closeProfileModal();
// }

// // HABITS DATA (IMPORTANT FIX)
// const defaultHabits = [
//   { text: "Workout", done: false },
//   { text: "Study", done: false },
//   { text: "Meditation", done: false },
//   { text: "Read", done: false },
//   { text: "Drink Water", done: false },
//   { text: "Sleep 8h", done: false },
//   { text: "No Junk Food", done: false },
//   { text: "Stretching", done: false }
// ];

// let habits = JSON.parse(localStorage.getItem("habits")) || defaultHabits;

// // RENDER HABITS
// function renderHabits() {
//   const list = document.getElementById("habitList");
//   list.innerHTML = "";

//   habits.forEach((habit, index) => {
//     const div = document.createElement("div");
//     div.className = "habit-item";

//     div.innerHTML = `
//       <input type="checkbox" ${habit.done ? "checked" : ""}
//         onchange="toggleHabit(${index})">
//       <label>${habit.text}</label>
//       <button class="remove-btn" onclick="removeHabit(${index})">❌</button>
//     `;

//     list.appendChild(div);
//   });

//   localStorage.setItem("habits", JSON.stringify(habits));
//   updateChart();
// }

// // TOGGLE CHECKBOX
// function toggleHabit(index) {
//   habits[index].done = !habits[index].done;
//   localStorage.setItem("habits", JSON.stringify(habits));
//   updateChart();
// }

// // ADD HABIT
// function addHabit() {
//   const input = document.getElementById("habitInput");
//   const value = input.value.trim();
//   if (value === "") return;

//   habits.push({ text: value, done: false });
//   input.value = "";
//   renderHabits();
// }

// // REMOVE HABIT
// function removeHabit(index) {
//   habits.splice(index, 1);
//   renderHabits();
// }

// // CHART
// let chart;

// function updateChart() {
//   const completed = habits.filter(h => h.done).length;
//   const pending = habits.length - completed;

//   if (chart) chart.destroy();

//   chart = new Chart(document.getElementById("habitChart"), {
//     type: "doughnut",
//     data: {
//       labels: ["Completed", "Pending"],
//       datasets: [{
//         data: [completed, pending],
//         backgroundColor: ["#00ff88", "#ff4d4d"]
//       }]
//     },
//     options: {
//       responsive: true,
//       plugins: {
//         legend: {
//           position: "bottom"
//         }
//       }
//     }
//   });
// }
window.onload = () => {
  const d = new Date();
  document.getElementById("date").innerText =
    d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear();

  const saved = localStorage.getItem("profileImg");
  if (saved) document.getElementById("mainProfile").src = saved;

  renderHabits();
};

// PROFILE
function openProfileModal() {
  document.getElementById("profileModal").style.display = "flex";
}
function closeProfileModal() {
  document.getElementById("profileModal").style.display = "none";
}
function setProfile(src) {
  document.getElementById("mainProfile").src = src;
  localStorage.setItem("profileImg", src);
  closeProfileModal();
}

// HABITS DATA (FIXED STRUCTURE)
const defaultHabits = [
  { text: "Workout", done: false },
  { text: "Study", done: false },
  { text: "Meditation", done: false },
  { text: "Read", done: false },
  { text: "Drink Water", done: false },
  { text: "Sleep 8h", done: false },
  { text: "No Junk Food", done: false },
  { text: "Stretching", done: false }
];

let habits = JSON.parse(localStorage.getItem("habits")) || defaultHabits;

// RENDER
function renderHabits() {
  const list = document.getElementById("habitList");
  list.innerHTML = "";

  habits.forEach((habit, i) => {
    const div = document.createElement("div");
    div.className = "habit-item";

    div.innerHTML = `
      <input type="checkbox" ${habit.done ? "checked" : ""} 
        onchange="toggleHabit(${i})">
      <label>${habit.text}</label>
      <button class="remove-btn" onclick="removeHabit(${i})">❌</button>
    `;

    list.appendChild(div);
  });

  localStorage.setItem("habits", JSON.stringify(habits));
  updateChart();
}

// TOGGLE
function toggleHabit(i) {
  habits[i].done = !habits[i].done;
  localStorage.setItem("habits", JSON.stringify(habits));
  updateChart();
}

// ADD
function addHabit() {
  const input = document.getElementById("habitInput");
  if (input.value.trim() === "") return;

  habits.push({ text: input.value.trim(), done: false });
  input.value = "";
  renderHabits();
}

// REMOVE
function removeHabit(i) {
  habits.splice(i, 1);
  renderHabits();
}

// CHART
let chart;
function updateChart() {
  const completed = habits.filter(h => h.done).length;
  const pending = habits.length - completed;

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("habitChart"), {
    type: "doughnut",
    data: {
      labels: ["Completed", "Pending"],
      datasets: [{
        data: [completed, pending],
        backgroundColor: ["#00ff88", "#ff4d4d"]
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });
}
function todayCompletion() {
  const completed = habits.filter(h => h.done).length;
  return habits.length === 0 ? 0 : completed / habits.length;
}
function renderWeekly() {
  const container = document.getElementById("weeklyBars");
  container.innerHTML = "";

  const week = JSON.parse(localStorage.getItem("weekData")) || Array(7).fill(0);

  week.forEach(val => {
    const bar = document.createElement("div");
    bar.className = "week-bar";

    const fill = document.createElement("div");
    fill.className = "week-fill";
    fill.style.height = `${val * 100}%`;

    bar.appendChild(fill);
    container.appendChild(bar);
  });
}
function renderMonth() {
  const grid = document.getElementById("monthGrid");
  grid.innerHTML = "";

  const monthData = JSON.parse(localStorage.getItem("monthData")) || {};
  const daysInMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  ).getDate();

  for (let d = 1; d <= daysInMonth; d++) {
    const box = document.createElement("div");
    box.className = "day-box";

    if (monthData[d] === "done") {
      box.classList.add("done");
      box.innerText = "✓";
    } else if (monthData[d] === "miss") {
      box.classList.add("miss");
      box.innerText = "×";
    }

    grid.appendChild(box);
  }
}
window.addEventListener("beforeunload", () => {
  const today = new Date();
  const day = today.getDay(); // 0–6
  const date = today.getDate();

  const ratio = todayCompletion();

  const week = JSON.parse(localStorage.getItem("weekData")) || Array(7).fill(0);
  week[day] = ratio;
  localStorage.setItem("weekData", JSON.stringify(week));

  const month = JSON.parse(localStorage.getItem("monthData")) || {};
  month[date] = ratio === 1 ? "done" : "miss";
  localStorage.setItem("monthData", JSON.stringify(month));
});
renderWeekly();
renderMonth();
