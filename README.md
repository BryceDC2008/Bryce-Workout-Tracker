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
