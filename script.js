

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
