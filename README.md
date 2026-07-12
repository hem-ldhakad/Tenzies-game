## Tenzies
Built an interactive dice game in React where the goal is to make all ten dice show the same value by holding selected dice between rolls.

<img width="1251" height="882" alt="image" src="https://github.com/user-attachments/assets/f95dcfdc-2437-4696-a143-764d96d0b609" />

## Project Setup
Set up the React project and installed **nanoid** for unique IDs and **react-confetti** for the winning animation.

## Die Component
Created a reusable **Die** component to display individual dice and handle user interactions.

## Generate Random Dice
Generated an array of 10 dice objects, each containing a random value, hold status, and unique ID.

## Render Dice
Used the `map()` method to render all dice dynamically as React components.

## Roll Dice
Implemented logic to re-roll only the dice that are not held.

## Dice Objects
Stored each die as an object with `value`, `isHeld`, and `id` for easier state management.

## Hold Dice
Allowed users to hold or release individual dice by updating their `isHeld` state.

## Game Logic
Checked if all dice were held and had the same value to determine the winning condition.

## Lazy State Initialization
Used lazy initialization with `useState` to generate the dice only once during the initial render.
```
const [dice, setDice] =
    useState(() => generatedAllNewDice())
```
Runs the function only once during the initial render.

## New Game
Reset the game by generating a new set of random dice after winning.

## Accessibility Improvements
Improved accessibility by automatically focusing the **New Game** button after the game is won using `useRef` and `useEffect`.

**Learning Resource**: https://www.youtube.com/watch?v=x4rFhThSX04&t=15327s
<br/>
**Timespan**: 11:41:14 Section 5 – Tenzies Project
