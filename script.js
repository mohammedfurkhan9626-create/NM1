// Predefined list of activities
let activities = [
  { id: 1, name: "Read Chapter 1", description: "Introduction to HTML", status: "Pending" },
  { id: 2, name: "Complete Exercise 1", description: "HTML Basics", status: "Pending" },
  { id: 3, name: "Watch Tutorial", description: "CSS Flexbox Overview", status: "Pending" },
  { id: 4, name: "Practice Layouts", description: "Build a simple web page", status: "Pending" },
  { id: 5, name: "Submit Assignment", description: "HTML & CSS assignment", status: "Pending" }
];

// Load saved progress from localStorage
if (localStorage.getItem("activities")) {
  activities = JSON.parse(localStorage.getItem("activities"));
}

// DOM Elements
const homeSection = document.getElementById("home-section");
const activitySection = document.getElementById("activity-section");
const viewActivitiesBtn = document.getElementById("view-activities-btn");
const backHomeBtn = document.getElementById("back-home-btn");
const activityList = document.getElementById("activity-list");
const progressSummary = document.getElementById("progress-summary");

// Show activity section
viewActivitiesBtn.addEventListener("click", () => {
  homeSection.classList.add("hidden");
  activitySection.classList.remove("hidden");
  renderActivities();
});

// Back to home
backHomeBtn.addEventListener("click", () => {
  activitySection.classList.add("hidden");
  homeSection.classList.remove("hidden");
});

// Render activity list
function renderActivities() {
  activityList.innerHTML = "";
  activities.forEach(activity => {
    const card = document.createElement("div");
    card.className = "activity-card";
    if (activity.status === "Completed") card.classList.add("completed");

    card.innerHTML = `
      <h3>${activity.name}</h3>
      <p>${activity.description}</p>
      <p>Status: ${activity.status} 
        <button onclick="toggleStatus(${activity.id})">
          ${activity.status === "Pending" ? "Mark as Completed" : "Mark as Pending"}
        </button>
      </p>
    `;

    activityList.appendChild(card);
  });

  updateProgress();
}

// Toggle activity status
function toggleStatus(id) {
  activities = activities.map(a => {
    if (a.id === id) {
      a.status = a.status === "Pending" ? "Completed" : "Pending";
    }
    return a;
  });

  localStorage.setItem("activities", JSON.stringify(activities));
  renderActivities();
}

// Update progress summary
function updateProgress() {
  const completedCount = activities.filter(a => a.status === "Completed").length;
  progressSummary.textContent = `${completedCount} out of ${activities.length} activities completed`;
}