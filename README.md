# Password Generator

This is a simple web-based password generator that creates two random passwords with a single click. The goal of the project is to practice basic JavaScript logic, DOM manipulation, and simple UI design.

## Features

* Generates two random passwords at the same time
* Each password is 15 characters long
* Uses a combination of:

  * Uppercase and lowercase letters
  * Numbers
  * Special characters
* Clean and minimal interface
* Runs entirely in the browser (no external dependencies)

## Technologies Used

* HTML
* CSS
* JavaScript

## Project Structure

```
/project-folder
│── index.html     # Main HTML file
│── index.css      # Styles
│── index.js       # JavaScript logic
```

## How It Works

When the user clicks the "Generate passwords" button, a JavaScript function runs that:

1. Loops 15 times
2. Picks random characters from a predefined array
3. Builds two separate password strings
4. Displays them inside the input fields on the page

## How to Run the Project

1. Download or clone the repository
2. Open the `index.html` file in your browser
3. Click the "Generate passwords" button

## Possible Improvements

Some ideas to extend this project:

* Let users choose the password length
* Add options to include/exclude symbols or numbers
* Add a copy-to-clipboard feature
* Show a password strength indicator
* Improve mobile responsiveness

## Notes

This project is intended as a beginner-friendly exercise to practice JavaScript fundamentals and working with the DOM.

## License

Free to use for learning and personal projects.
