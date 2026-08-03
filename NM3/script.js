// Predefined activities
let activities = [
    {
        name: "HTML Basics",
        description: "Learn structure of web pages",
        status: "Pending"
    },
    {
        name: "CSS Styling",
        description: "Learn how to style websites",
        status: "Pending"
    },
    {
        name: "JavaScript Basics",
        description: "Learn JS fundamentals",
        status: "Pending"
    },
    {
        name: "Mini Project",
        description: "Build a small project",
        status: "Pending"
    }
];

// Display activities
function displayActivities() {
    let list = document.getElementById("activityList");
    list.innerHTML = "";

    activities.forEach((activity, index) => {
        let div = document.createElement("div");
        div.classList.add("activity");

        if (activity.status === "Completed") {
            div.classList.add("completed");
        }

        div.innerHTML = `
            <h3>${activity.name}</h3>
            <p>${activity.description}</p>
            <p>Status: ${activity.status}</p>
            ${
                activity.status === "Pending"
                ? `<button onclick="markCompleted(${index})">Mark as Completed</button>`
                : ""
            }
        `;

        list.appendChild(div);
    });

    updateProgress();
}

// Mark activity as completed
function markCompleted(index) {
    activities[index].status = "Completed";
    displayActivities();
}

// Update progress
function updateProgress() {
    let completed = activities.filter(a => a.status === "Completed").length;
    let total = activities.length;

    document.getElementById("progressText").innerText =
        `${completed} out of ${total} completed`;
}

// Initial load
displayActivities();