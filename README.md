# CodeAlpha_Calculator

A responsive calculator built for **Task 2** of the CodeAlpha Frontend Development Internship.

## Description
This project is a basic calculator that runs in the browser. It supports addition, subtraction, multiplication and division, shows the result in real time on a display screen, and can be used with both the mouse and the keyboard.

## Features
- All arithmetic operations: `+`, `−`, `×`, `÷`
- Display screen with two lines (the current expression and the number being typed)
- Clear (`C`), backspace (`⌫`) and percent (`%`) buttons
- Decimal support (prevents multiple dots in one number)
- Chained calculations (for example, `5 + 3 ×` shows `8` first)
- Divide-by-zero handling with an error message
- Floating-point fix (`0.1 + 0.2` shows `0.3`)
- Keyboard support
- Responsive design for desktop and mobile
- Button hover and press animations

## Keyboard Shortcuts
| Key | Action |
|---|---|
| `0` – `9` | Enter digits |
| `+` `-` `*` `/` | Operators |
| `.` | Decimal point |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last digit |
| `Esc` or `C` | Clear everything |
| `%` | Percent |

## Technologies Used
- HTML5
- CSS3 (Flexbox and Grid)
- JavaScript (vanilla, no `eval()`)

## Project Structure
```
CodeAlpha_Calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run
1. Download or clone this repository:
   ```
   git clone https://github.com/YOUR_USERNAME/CodeAlpha_Calculator.git
   ```
2. Open the folder in VS Code.
3. Open `index.html` in your browser, or use the **Live Server** extension.

## How It Works
The calculator keeps track of three values:
- `current`: the number being typed
- `previous`: the number entered before the operator
- `operator`: the selected operation

Each button updates these values and refreshes the display. A `switch` statement performs the calculation instead of `eval()`, which is safer and easier to understand.

## Screenshots
Add your screenshots here:

![Calculator Screenshot](screenshot.png)

## Live Demo
[View the live project](https://YOUR_USERNAME.github.io/CodeAlpha_Calculator/)

## Author
**V Sai Kowshtub**
Frontend Development Intern, CodeAlpha
Student ID: CA/DF1/446761

## Acknowledgement
Created as part of the CodeAlpha Frontend Development Internship (1 December 2026 – 30 December 2026).
