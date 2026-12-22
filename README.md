# Password Generator — React

A password generator built with React that generates two cryptographically secure random passwords with a configurable length.

This project is a React rebuild of my original vanilla JavaScript Password Generator, developed to strengthen my understanding of React hooks, component architecture, state management and browser APIs.

## Features

- Generate two random passwords simultaneously.
- Configure password length between 8 and 32 characters.
- Generate passwords containing uppercase letters, lowercase letters, numbers and special characters.
- Validate password length in real time.
- Disable password generation when the length is invalid.
- Copy either password to the clipboard by clicking on it.
- Display independent copy confirmation messages for two seconds.
- Generate cryptographically secure random values.
- Eliminate modulo bias using rejection sampling.
- Clean, dark-themed user interface.

## Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- ESLint
- Web Crypto API
- Clipboard API
- Google Fonts

## React Concepts Practised

| Concept | Implementation |
|---|---|
| `useState` | Managing passwords, password length and copy feedback. |
| `useRef` | Storing timer IDs across renders without triggering re-renders. |
| `useEffect` | Cleaning up active timers when components unmount. |
| Props | Passing generated passwords from parent to child components. |
| Controlled inputs | Managing password length through React state. |
| Derived state | Calculating password length validity without additional state. |
| Conditional rendering | Displaying validation errors and copy confirmations. |
| State colocation | Managing copy feedback independently within each component. |
| Reusable components | Using a single PasswordDisplay component for both passwords. |
| Event handling | Handling password generation, input changes and clipboard operations. |

## Secure Password Generation

Unlike the original implementation, which used `Math.random()`, this version uses the Web Crypto API's `crypto.getRandomValues()` method to generate cryptographically secure random integers.

The implementation uses:

- `Uint32Array` to store unsigned 32-bit random integers.
- Rejection sampling to eliminate modulo bias.
- The remainder operator to convert accepted random integers into valid character indices.
- A reusable typed array to avoid unnecessary memory allocations.

This ensures that each character in the available character set has an equal probability of being selected.

## Project Structure

```text
password-generator/
├── src/
│   ├── component/
│   │   ├── PasswordDisplay.jsx
│   │   └── PasswordDisplay.css
│   ├── utils/
│   │   └── generatePassword.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

## Getting Started

### Clone the repository

```bash
git clone -b react https://github.com/PROG-01/password-generator.git
cd password-generator
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Run ESLint

```bash
npm run lint
```

### Create a production build

```bash
npm run build
```

## Usage

1. Enter a password length between 8 and 32.
2. Click the Generate Password button.
3. Two randomly generated passwords will appear.
4. Click either password to copy it to the clipboard.
5. A confirmation message will appear for two seconds.

Clipboard functionality requires a supported browser and a secure context, such as HTTPS or localhost.

## Branches

- `main` — Original vanilla JavaScript implementation.
- `react` — Rebuilt application using React.

## Learning Objectives

The primary objective of this project was to deepen my understanding of React while improving the functionality and security of an existing JavaScript application.

The project also provided practical experience with asynchronous programming, component lifecycle management, timer cleanup, cryptographically secure randomness and separation of concerns.

The interface was intentionally kept simple to prioritise functionality and React fundamentals.

## Author

**Protus Gana**

GitHub: [PROG-01](https://github.com/PROG-01)
