# Random Background Color Changer

A simple JavaScript project that changes the background color of the entire webpage to a random dark-themed color from a predefined list. The current color’s hex code is also displayed on the page.

## Features
- Randomly selects a color from an array of dark color hex codes.
- Applies the selected color to the entire screen’s background.
- Displays the hex code of the chosen color in real time.
- Fully responsive and covers the viewport without gaps.
- Uses a CSS reset to ensure consistent styling across browsers.

## How It Works
1. A predefined array `darkColorsArr` stores a set of dark hex color codes.
2. The `randomBackgroundColorChanger()` function:
   - Picks a random index from the array.
   - Applies the corresponding color to the `body` background.
   - Updates the text inside `#hex-code` to show the chosen color.
3. The function is triggered when the user clicks a button with the `.controls` class.
4. Optional: It can also run on page load to set an initial color.


## Usage
- Click the button with the `.controls` class to change the background color.
- The current hex color will be displayed in the element with `id="hex-code"`.
