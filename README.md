# **Melody Mapper**

---

## **Table of Contents**
1. [Project Overview](#project-overview)
2. [How to setup project](#project-setup)
5. [Technologies Used](#technologies-used)
6. [Third-Party Components](#third-party-components)

---

## **Project Overview**

Melody Mapper is a game where players guess an artist's origin by listening to one of their top songs on Spotify. As the song plays, a world map is displayed for the player to move a pin on the guessed location. Scores are calculated based on the distance between the guessed pin and the actual origin.

---

## **How to setup project**

- **Installation**: Clone the repository to your own machine.
- **  **: In 

---

## **Technologies Used**
- **Frontend**: ReactJS, TailwindCSS, Vite JS
- **Backend/Authentication**: Firebase, node.js
- **Third-Party Libraries**: shadcn/ui
- **APIs**: Google Maps API, Spotify API, Wikidata API

---

## **Third-Party Components**
- **Carousel**: Used in `howToPlayView.jsx` to show three cards at once on big screen and one card on small screens. When pressing the arrows the cards slide like a carousel to fit more in the same row
- **Card**: Used together with the carousel in `howToPlayView.jsx` to create the containers in the carousel.
- **Button**: Used together with the carousel to create the previous and next buttons in `carousel.jsx`  
- **Popover**: Used in `aboutView` to create a rectangle pop up when pressing one of the images or names of the project members. The popovers are used to display the links to each members GitHub and LinkedIn.
- **Data-Table**: Used in `leaderboardView.jsx` to create all three leaderboards. This table makes integration of UI and scoring functionality seamless. This components includes `table.jsx` and `columns.jsx` where table is the foundation component that builds the data table adjusted to our needs.
- **Columns**: Used together with data-table with our custom names of the columns. 
- **Form**: Used in `signUpView.jsx` and `signInView.jsx` to create all boxes for the user to fill out. 
- **Input**: Used together with form to recieve the information written in the form.
- **Label**: Used together with dialog to create a label for the textbox. 
- **Dialog**: Used in `changeUsernameView.jsx` that creates a navigation in navbar in rootlayout to be able to change your username when logged in. 

---

*Melody Mapper: Bringing music and geography together, one guess at a time.*

---
