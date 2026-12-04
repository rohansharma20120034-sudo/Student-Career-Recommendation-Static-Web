# Student Career Recommendation System

This interactive web assessment evaluates user preferences using RIASEC trait weights, calculates profile scores, and ranks career matches with match percentages and trait breakdowns for printable reports.

## Tools Required

* Modern web browser (Google Chrome, Microsoft Edge)
* Code or text editor (VS Code, Notepad)

## Technologies

* HTML5
* CSS3 
* JavaScript 
* CSV (career data) 

## Algorithm Used

* **RIASEC Weighted Trait Scoring:** Accumulates scores across Realistic (R), Investigative (I), Artistic (A), Social (S), Enterprising (E), and Conventional (C) traits from user-selected quiz responses and normalizes the peak trait score to a percentage.
* **Closest-Match Ranking:** Sorts catalog careers by the smallest absolute difference between each career's match percentage and the user's calculated score (breaking ties by higher match percentage), returning the top career recommendations with RIASEC trait reasoning.
