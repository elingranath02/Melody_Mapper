# **Melody Mapper**

---

## **Table of Contents**
1. [Project Overview](#project-overview)
2. [How to setup project](#project-setup)
5. [Technologies Used](#technologies-used)
6. [Third-Party Components](#third-party-components)

---

## **Project Overview**

**Melody Mapper** is a game where players guess an artist's origin by listening to one of their top songs on Spotify. As the song plays, a world map is displayed for the player to move a pin on the guessed location. Scores are calculated based on the distance between the guessed pin and the actual origin.

The final result can be viewed here:  
[https://melodymapper-236fb.web.app](https://melodymapper-236fb.web.app)


---

## **How to setup project**

### **1. Clone the Repository**
Clone the repository to your own machine using the following command:  
```bash
git clone https://gits-15.sys.kth.se/iprog-students/egrana-ekali-floral-sicar-HT24-Project
```

### **2. Installation**
Navigate to the repository's root folder and run the following command:  
```bash
npm install && npm run dev
```

#### **Backend Setup**
To ensure everything works when self-hosting:  
- Set up a **Firebase app** with authentication and real-time database.  
- Connect the configuration files to your newly created Firebase app.  
- Use your own **API keys**.

### **3. Go to the Webpage**
Open a browser and navigate to:  
[http://localhost:8080](http://localhost:8080)  
(Default port is 8080; it may vary on your machine.)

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
