export type MuscleGroup = "Chest" | "Back" | "Legs" | "Shoulders" | "Biceps" | "Triceps" | "Core" | "Cardio";
export type Equipment = "Bodyweight" | "Dumbbell" | "Barbell" | "Machine" | "Cable" | "Band" | "Kettlebell";
export type Location = "Home" | "Gym" | "Both";

export interface Exercise {
    id: string;
    name: string;
    muscle: MuscleGroup;
    equipment: Equipment;
    location: Location;
    instructionUrl?: string; // Path to local GIF, e.g. "/exercises/bench_press.gif"
    steps?: string[]; // Array of instruction steps
}

export const ALL_EXERCISES: Exercise[] = [
    // --- CHEST ---
    {
        id: "chest_bench_press",
        name: "Barbell Bench Press",
        muscle: "Chest",
        equipment: "Barbell",
        location: "Gym",
        instructionUrl: "/exercises/bench_press.png",
        steps: [
            "Lie back on a flat bench. Grip the bar slightly wider than shoulder-width.",
            "Lower the bar slowly to your mid-chest while keeping your elbows at a 45-degree angle.",
            "Press the bar back up explosively to the starting position."
        ]
    },
    {
        id: "chest_pushup",
        name: "Push Up",
        muscle: "Chest",
        equipment: "Bodyweight",
        location: "Home",
        instructionUrl: "/exercises/push_up.png",
        steps: [
            "Start in a high plank position with hands shoulder-width apart.",
            "Lower your body until your chest nearly touches the floor.",
            "Push yourself back up to the starting position, keeping your core tight."
        ]
    },
    { id: "chest_incline_bench", name: "Incline Barbell Bench", muscle: "Chest", equipment: "Barbell", location: "Gym" },
    { id: "chest_dumbbell_press", name: "Dumbbell Press", muscle: "Chest", equipment: "Dumbbell", location: "Both" },
    { id: "chest_incline_db_press", name: "Incline Dumbbell Press", muscle: "Chest", equipment: "Dumbbell", location: "Both" },
    { id: "chest_diamond_pushup", name: "Diamond Push Up", muscle: "Chest", equipment: "Bodyweight", location: "Home" },
    { id: "chest_cable_fly", name: "Cable Fly", muscle: "Chest", equipment: "Cable", location: "Gym" },
    { id: "chest_pec_deck", name: "Pec Deck Machine", muscle: "Chest", equipment: "Machine", location: "Gym" },
    { id: "chest_dips", name: "Chest Dips", muscle: "Chest", equipment: "Bodyweight", location: "Both" },
    { id: "chest_band_press", name: "Resistance Band Chest Press", muscle: "Chest", equipment: "Band", location: "Home" },

    // --- BACK ---
    {
        id: "back_deadlift",
        name: "Barbell Deadlift",
        muscle: "Back",
        equipment: "Barbell",
        location: "Gym",
        instructionUrl: "/exercises/deadlift.png",
        steps: [
            "Stand with feet hip-width apart, barbell over mid-foot.",
            "Bend at hips and knees to grab the bar. Keep back straight.",
            "Lift the bar by driving hips forward and standing up tall. Lower with control."
        ]
    },
    {
        id: "back_pullup",
        name: "Pull Up",
        muscle: "Back",
        equipment: "Bodyweight",
        location: "Both",
        instructionUrl: "/exercises/pull_up.png",
        steps: [
            "Grab the bar with palms facing away, slightly wider than shoulders.",
            "Pull yourself up until your chin clears the bar.",
            "Lower yourself all the way down with control."
        ]
    },
    { id: "back_chinup", name: "Chin Up", muscle: "Back", equipment: "Bodyweight", location: "Both" },
    { id: "back_lat_pulldown", name: "Lat Pulldown", muscle: "Back", equipment: "Machine", location: "Gym" },
    { id: "back_seated_row", name: "Seated Cable Row", muscle: "Back", equipment: "Cable", location: "Gym" },
    { id: "back_bent_over_row", name: "Bent Over Barbell Row", muscle: "Back", equipment: "Barbell", location: "Gym" },
    { id: "back_db_row", name: "One Arm Dumbbell Row", muscle: "Back", equipment: "Dumbbell", location: "Both" },
    { id: "back_superman", name: "Superman", muscle: "Back", equipment: "Bodyweight", location: "Home" },
    { id: "back_doorframe_row", name: "Doorframe Row", muscle: "Back", equipment: "Bodyweight", location: "Home" },
    { id: "back_band_pull_apart", name: "Band Pull Apart", muscle: "Back", equipment: "Band", location: "Home" },
    { id: "back_tbar_row", name: "T-Bar Row", muscle: "Back", equipment: "Machine", location: "Gym" },

    // --- LEGS ---
    {
        id: "legs_squat",
        name: "Barbell Squat",
        muscle: "Legs",
        equipment: "Barbell",
        location: "Gym",
        instructionUrl: "/exercises/squat.png",
        steps: [
            "Stand with feet shoulder-width apart, bar resting on upper back.",
            "Push hips back and bend knees to lower into a squat.",
            "Drive through heels to stand back up, keeping chest up."
        ]
    },
    { id: "legs_leg_press", name: "Leg Press", muscle: "Legs", equipment: "Machine", location: "Gym" },
    { id: "legs_leg_ext", name: "Leg Extension", muscle: "Legs", equipment: "Machine", location: "Gym" },
    { id: "legs_leg_curl", name: "Leg Curl", muscle: "Legs", equipment: "Machine", location: "Gym" },
    { id: "legs_lunge", name: "Walking Lunges", muscle: "Legs", equipment: "Bodyweight", location: "Home" },
    { id: "legs_bulgarian_split", name: "Bulgarian Split Squat", muscle: "Legs", equipment: "Dumbbell", location: "Both" },
    { id: "legs_goblet_squat", name: "Goblet Squat", muscle: "Legs", equipment: "Dumbbell", location: "Both" },
    { id: "legs_glute_bridge", name: "Glute Bridge", muscle: "Legs", equipment: "Bodyweight", location: "Home" },
    { id: "legs_calf_raise_seated", name: "Seated Calf Raise", muscle: "Legs", equipment: "Machine", location: "Gym" },
    { id: "legs_calf_raise_standing", name: "Standing Calf Raise", muscle: "Legs", equipment: "Bodyweight", location: "Home" },
    { id: "legs_box_jump", name: "Box Jump", muscle: "Legs", equipment: "Bodyweight", location: "Gym" },

    // --- SHOULDERS ---
    { id: "shoulders_ohp", name: "Overhead Barbell Press", muscle: "Shoulders", equipment: "Barbell", location: "Gym" },
    { id: "shoulders_db_press", name: "Seated Dumbbell Press", muscle: "Shoulders", equipment: "Dumbbell", location: "Both" },
    { id: "shoulders_lat_raise", name: "Lateral Raise", muscle: "Shoulders", equipment: "Dumbbell", location: "Both" },
    { id: "shoulders_front_raise", name: "Front Raise", muscle: "Shoulders", equipment: "Dumbbell", location: "Both" },
    { id: "shoulders_face_pull", name: "Face Pull", muscle: "Shoulders", equipment: "Cable", location: "Gym" },
    { id: "shoulders_pike_pushup", name: "Pike Push Up", muscle: "Shoulders", equipment: "Bodyweight", location: "Home" },
    { id: "shoulders_arnold_press", name: "Arnold Press", muscle: "Shoulders", equipment: "Dumbbell", location: "Both" },
    { id: "shoulders_handstand_pushup", name: "Handstand Push Up", muscle: "Shoulders", equipment: "Bodyweight", location: "Home" },
    { id: "shoulders_shrugs", name: "Dumbbell Shrugs", muscle: "Shoulders", equipment: "Dumbbell", location: "Both" },

    // --- BICEPS ---
    { id: "biceps_barbell_curl", name: "Barbell Curl", muscle: "Biceps", equipment: "Barbell", location: "Both" },
    { id: "biceps_db_curl", name: "Dumbbell Curl", muscle: "Biceps", equipment: "Dumbbell", location: "Both" },
    { id: "biceps_hammer_curl", name: "Hammer Curl", muscle: "Biceps", equipment: "Dumbbell", location: "Both" },
    { id: "biceps_preacher_curl", name: "Preacher Curl", muscle: "Biceps", equipment: "Machine", location: "Gym" },
    { id: "biceps_cable_curl", name: "Cable Curl", muscle: "Biceps", equipment: "Cable", location: "Gym" },
    { id: "biceps_conc_curl", name: "Concentration Curl", muscle: "Biceps", equipment: "Dumbbell", location: "Both" },
    { id: "biceps_band_curl", name: "Resistance Band Curl", muscle: "Biceps", equipment: "Band", location: "Home" },
    { id: "biceps_water_curl", name: "Water Bottle Curl", muscle: "Biceps", equipment: "Bodyweight", location: "Home" },

    // --- TRICEPS ---
    { id: "triceps_skullcrusher", name: "Skullcrusher", muscle: "Triceps", equipment: "Barbell", location: "Both" },
    { id: "triceps_pushdown", name: "Cable Pushdown", muscle: "Triceps", equipment: "Cable", location: "Gym" },
    { id: "triceps_overhead_ext", name: "Overhead Extension", muscle: "Triceps", equipment: "Dumbbell", location: "Both" },
    { id: "triceps_dip", name: "Tricep Dip (Bench)", muscle: "Triceps", equipment: "Bodyweight", location: "Home" },
    { id: "triceps_kickback", name: "Tricep Kickback", muscle: "Triceps", equipment: "Dumbbell", location: "Both" },
    { id: "triceps_close_grip_bench", name: "Close Grip Bench Press", muscle: "Triceps", equipment: "Barbell", location: "Gym" },

    // --- CORE ---
    { id: "core_plank", name: "Plank", muscle: "Core", equipment: "Bodyweight", location: "Home" },
    { id: "core_crunch", name: "Crunch", muscle: "Core", equipment: "Bodyweight", location: "Home" },
    { id: "core_leg_raise", name: "Hanging Leg Raise", muscle: "Core", equipment: "Bodyweight", location: "Gym" },
    { id: "core_russian_twist", name: "Russian Twist", muscle: "Core", equipment: "Bodyweight", location: "Home" },
    { id: "core_bicycle", name: "Bicycle Crunches", muscle: "Core", equipment: "Bodyweight", location: "Home" },
    { id: "core_cable_crunch", name: "Cable Crunch", muscle: "Core", equipment: "Cable", location: "Gym" },
    { id: "core_ab_roller", name: "Ab Wheel Rollout", muscle: "Core", equipment: "Bodyweight", location: "Home" },
    { id: "core_mountain_climber", name: "Mountain Climber", muscle: "Core", equipment: "Bodyweight", location: "Home" },

    // --- CARDIO ---
    { id: "cardio_treadmill", name: "Treadmill Run", muscle: "Cardio", equipment: "Machine", location: "Gym" },
    { id: "cardio_elliptical", name: "Elliptical", muscle: "Cardio", equipment: "Machine", location: "Gym" },
    { id: "cardio_rowing", name: "Rowing Machine", muscle: "Cardio", equipment: "Machine", location: "Gym" },
    { id: "cardio_stairmaster", name: "Stairmaster", muscle: "Cardio", equipment: "Machine", location: "Gym" },
    { id: "cardio_jump_rope", name: "Jump Rope", muscle: "Cardio", equipment: "Bodyweight", location: "Home" },
    { id: "cardio_burpee", name: "Burpees", muscle: "Cardio", equipment: "Bodyweight", location: "Home" },
    { id: "cardio_run_outdoor", name: "Outdoor Run", muscle: "Cardio", equipment: "Bodyweight", location: "Home" },
    { id: "cardio_jumping_jacks", name: "Jumping Jacks", muscle: "Cardio", equipment: "Bodyweight", location: "Home" },
    { id: "cardio_high_knees", name: "High Knees", muscle: "Cardio", equipment: "Bodyweight", location: "Home" },
    { id: "cardio_kettlebell_swing", name: "Kettlebell Swing", muscle: "Cardio", equipment: "Kettlebell", location: "Both" },
];
