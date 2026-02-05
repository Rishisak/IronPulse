# IronPulse Implementation Plan

## Goal Description
Build "IronPulse", a mobile-first gym companion web app.
Features: Dashboard, Workout Logger, Tools (BMI, 1RM, Timer), Nutrition Tracker.
Tech Stack: Next.js 15 (App Router), Tailwind CSS, shadcn/ui, Lucide React, LocalStorage.
Design: Dark mode default, high contrast, gym aesthetic.

## User Review Required
> [!IMPORTANT]
> Data persistence will be strictly **LocalStorage** for this MVP. Data will not sync across devices.

## Proposed Changes

### Project Structure
- `app/`: Next.js App Router structure
    - `page.tsx`: Dashboard
    - `workout/page.tsx`: Logger
    - `tools/`: Tools section
        - `bmi/page.tsx`
        - `orm/page.tsx`
        - `timer/page.tsx`
    - `nutrition/page.tsx`: Nutrition Tracker
    - `layout.tsx`: Main layout with mobile navigation
- `components/`:
    - `ui/`: shadcn/ui components
    - `shared/`: Reusable components (Navbar, Cards, etc.)
    - `features/`: Feature-specific components (WorkoutCard, BMICalculator, etc.)
- `lib/`:
    - `storage.ts`: LocalStorage helpers
    - `types.ts`: TypeScript definitions
    - `utils.ts`: Utility functions

### Data Models (Types)
```typescript
interface Exercise {
  id: string;
  name: string;
  sets: Set[];
}

interface Set {
  id: string;
  reps: number;
  weight: number;
  completed: boolean;
}

interface Workout {
  id: string;
  date: string; // ISO string
  exercises: Exercise[];
  durationSeconds: number;
}

interface UserStats {
  streak: number;
  lastWorkoutDate: string;
  workoutsThisWeek: number;
}

interface NutritionDay {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}
```

### UI/UX Design
- **Theme**: Dark mode forced/default. Slate/Zinc palette with a primary accent color (e.g., Electric Blue or Neon Green).
- **Navigation**: Bottom tab bar for mobile easy access.
- **Typography**: Inter (default) or aggressive headers.

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure no type errors.
- Run `npm run lint` to enforce code quality.

### Manual Verification
- **Dashboard**: Check if streak updates after logging a workout.
- **Logger**: Add an exercise, save data, refresh page to verify persistence.
- **Tools**: accurately calculate BMI and 1RM. Timer counts down correctly.
- **Responsiveness**: Use browser dev tools to simulate mobile view (iPhone 12/14 Pro).
