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
