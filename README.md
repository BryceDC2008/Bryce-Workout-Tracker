<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Workout Tracker</title>

    <!-- Connect external CSS and JavaScript -->
    <link rel="stylesheet" href="styles.css">
    <script src="script.js" defer></script>
</head>

<body>

    <header>
        <h1>WORKOUT <span>TRACKER</span></h1>
        <p>Track your workouts. Measure your progress.</p>
    </header>

    <main class="container">

        <!-- Workout Statistics -->
        <section class="stats">
            <h2>Total Exercises</h2>
            <p id="totalExercises">0</p>
        </section>

        <!-- Add Exercise Form -->
        <section class="panel">
            <h2>Add New Exercise</h2>

            <form id="workoutForm">

                <label for="exerciseName">Exercise Name</label>
                <input type="text" id="exerciseName"
                    placeholder="Example: Bench Press" required>

                <label for="muscleGroup">Muscle Group</label>
                <select id="muscleGroup" required>
                    <option value="">Select Muscle Group</option>
                    <option value="Chest">Chest</option>
                    <option value="Back">Back</option>
                    <option value="Shoulders">Shoulders</option>
                    <option value="Arms">Arms</option>
                    <option value="Legs">Legs</option>
                    <option value="Abs">Abs</option>
                    <option value="Cardio">Cardio</option>
                </select>

                <label for="weight">Weight (lbs)</label>
                <input type="number" id="weight"
                    placeholder="185" min="0" required>

                <label for="sets">Sets</label>
                <input type="number" id="sets"
                    placeholder="3" min="1" required>

                <label for="reps">Reps</label>
                <input type="number" id="reps"
                    placeholder="10" min="1" required>

                <button type="submit">+ Add Exercise</button>

            </form>
        </section>

        <!-- Workout History -->
        <section class="panel">

            <h2>Workout History</h2>

            <label for="filterGroup">Filter by Muscle Group</label>

            <select id="filterGroup">
                <option value="All">All Exercises</option>
                <option value="Chest">Chest</option>
                <option value="Back">Back</option>
                <option value="Shoulders">Shoulders</option>
                <option value="Arms">Arms</option>
                <option value="Legs">Legs</option>
                <option value="Abs">Abs</option>
                <option value="Cardio">Cardio</option>
            </select>

            <div id="workoutList">
                <p class="empty-message">No workouts added yet.</p>
            </div>

        </section>

    </main>

    <footer>
        <p>WORKOUT TRACKER | Stay Consistent. Get Stronger.</p>
    </footer>

</body>
</html>


// Store workouts in an array
let workouts = [];

// Get HTML elements
const workoutForm = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");
const totalExercises = document.getElementById("totalExercises");
const filterGroup = document.getElementById("filterGroup");

// Add a workout when the form is submitted
workoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get information from the form
    let name = document.getElementById("exerciseName").value;
    let group = document.getElementById("muscleGroup").value;
    let weight = Number(document.getElementById("weight").value);
    let sets = Number(document.getElementById("sets").value);
    let reps = Number(document.getElementById("reps").value);

    // Check that the information is valid
    if (name === "" || group === "" ||
        weight < 0 || sets < 1 || reps < 1) {

        alert("Please enter valid workout information.");
        return;
    }

    // Create a workout object
    let workout = {
        name: name,
        group: group,
        weight: weight,
        sets: sets,
        reps: reps
    };

    // Add workout to the array
    workouts.push(workout);

    // Clear the form
    workoutForm.reset();

    // Display updated workouts
    displayWorkouts();

});

// Display workouts
function displayWorkouts() {

    // Clear previous workouts
    workoutList.innerHTML = "";

    // Get selected muscle group
    let selectedGroup = filterGroup.value;

    // Keep track of how many workouts are displayed
    let displayedWorkouts = 0;

    // Loop through workouts
    for (let i = 0; i < workouts.length; i++) {

        // Check the selected muscle group
        if (selectedGroup === "All" ||
            workouts[i].group === selectedGroup) {

            displayedWorkouts++;

            // Create workout container
            let item = document.createElement("div");
            item.className = "workout-item";

            // Create workout information
            let info = document.createElement("div");

            let title = document.createElement("h3");
            title.textContent = workouts[i].name;

            let details = document.createElement("p");
            details.textContent = workouts[i].weight +
                " lbs | " + workouts[i].sets +
                " sets x " + workouts[i].reps + " reps";

            let group = document.createElement("p");
            group.className = "muscle-tag";
            group.textContent = workouts[i].group;

            // Create delete button
            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            // Delete selected workout
            deleteButton.addEventListener("click", function() {
                deleteWorkout(i);
            });

            // Add information to container
            info.appendChild(title);
            info.appendChild(details);
            info.appendChild(group);

            item.appendChild(info);
            item.appendChild(deleteButton);

            // Add workout to the page
            workoutList.appendChild(item);
        }
    }

    // Display message if no workouts exist
    if (displayedWorkouts === 0) {

        let message = document.createElement("p");
        message.textContent = "No workouts found. Add your first exercise!";
        message.className = "empty-message";

        workoutList.appendChild(message);
    }

    // Update total exercises
    totalExercises.textContent = calculateTotal();

}

// Delete a workout
function deleteWorkout(index) {

    // Remove workout from array
    workouts.splice(index, 1);

    // Refresh workout history
    displayWorkouts();

}

// Calculate total exercises
function calculateTotal() {

    return workouts.length;

}

// Update list when filter changes
filterGroup.addEventListener("change", function() {

    displayWorkouts();

});

// Display the initial page
displayWorkouts();





/* General page styling */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #111318;
    color: white;
    line-height: 1.5;
}

/* Header */

header {
    background-color: #191d25;
    padding: 30px;
    text-align: center;
    border-bottom: 2px solid #2563eb;
}

header h1 {
    font-size: 28px;
    letter-spacing: 2px;
}

header span {
    color: #3b82f6;
}

header p {
    color: #9ca3af;
}

/* Main container */

.container {
    max-width: 800px;
    margin: 30px auto;
    padding: 0 20px;
}

/* Statistics */

.stats {
    background-color: #1c212b;
    padding: 20px;
    border-radius: 10px;
    margin-bottom: 20px;
    text-align: center;
}

.stats h2 {
    color: #9ca3af;
    font-size: 18px;
}

.stats p {
    color: #3b82f6;
    font-size: 30px;
    font-weight: bold;
}

/* Panels */

.panel {
    background-color: #1c212b;
    padding: 25px;
    border-radius: 10px;
    margin-bottom: 20px;
    border: 1px solid #303744;
}

.panel h2 {
    margin-bottom: 20px;
}

/* Form */

label {
    display: block;
    margin-top: 12px;
    margin-bottom: 5px;
    color: #d1d5db;
}

input, select {
    width: 100%;
    padding: 12px;
    background-color: #111827;
    border: 1px solid #374151;
    border-radius: 6px;
    color: white;
    font-size: 14px;
}

/* Buttons */

button {
    cursor: pointer;
    border: none;
    border-radius: 6px;
    padding: 12px;
    font-size: 14px;
    margin-top: 15px;
}

button[type="submit"] {
    width: 100%;
    background-color: #2563eb;
    color: white;
    font-weight: bold;
}

button[type="submit"]:hover {
    background-color: #1d4ed8;
}

/* Workout history */

.workout-item {
    background-color: #111827;
    border: 1px solid #374151;
    border-radius: 8px;
    padding: 15px;
    margin-top: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

.workout-item h3 {
    margin-bottom: 5px;
}

.workout-item p {
    color: #9ca3af;
    font-size: 13px;
}

.muscle-tag {
    color: #60a5fa;
    font-size: 12px;
}

.delete-button {
    background-color: #7f1d1d;
    color: white;
    padding: 9px 12px;
}

.delete-button:hover {
    background-color: #b91c1c;
}

.empty-message {
    text-align: center;
    color: #9ca3af;
    padding: 20px;
}

/* Footer */

footer {
    text-align: center;
    padding: 25px;
    color: #6b7280;
    font-size: 12px;
    border-top: 1px solid #303744;
}

/* Mobile styling */

@media (max-width: 600px) {

    .container {
        padding: 0 12px;
    }

    .panel {
        padding: 18px;
    }

    .workout-item {
        align-items: flex-start;
    }

}
