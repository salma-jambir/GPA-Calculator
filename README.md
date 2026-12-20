# GPA Calculator

A responsive web app that calculates your **semester GPA** and **cumulative GPA** on a 4.0 scale, and shows the average grade you need to reach a **target GPA**. Built with HTML, CSS and vanilla JavaScript, with no frameworks or build tools.

**Live demo:** https://salma-jambir.github.io/gpa-calculator/ (turn on GitHub Pages in the repo settings)

## Features
- Add and remove courses with credits and a letter grade (A to F, with plus and minus)
- Live semester and cumulative GPA, with a visual 0 to 4 scale
- Include previous GPA and credits for a cumulative result
- Target planner: the average grade you need in your next courses (and a clear message when it is not reachable)
- Saves your data in the browser (`localStorage`), nothing is sent anywhere
- Light and dark mode that follows your device setting
- Responsive layout, keyboard friendly, labelled form fields

## Grade scale
A 4.0, A- 3.7, B+ 3.3, B 3.0, B- 2.7, C+ 2.3, C 2.0, C- 1.7, D+ 1.3, D 1.0, F 0.0. Edit the `GRADES` object in `script.js` if your university uses a different scale.

## Formula
GPA = sum of (credits x grade points) / sum of credits

## Run it
Download or clone the repository and open `index.html` in a browser.

## Project structure
```
gpa-calculator/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Author
Salma Mohamoud, [GitHub](https://github.com/salma-jambir)
