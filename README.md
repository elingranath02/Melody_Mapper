# **Melody Mapper**

---

## **Table of Contents**
1. [Project Overview](#project-overview)
2. [Current Progress](#current-progress)
3. [Planned Features](#planned-features)
4. [File Structure](#file-structure)
    - [Overview of Directories](#overview-of-directories)
    - [Key Files](#key-files)
5. [Technologies Used](#technologies-used)
6. [Third-Party Components](#third-party-components)

---

## **Project Overview**

Melody Mapper is a game where players guess an artist's origin by listening to one of their top songs on Spotify. As the song plays, a world map is displayed for the player to move a pin on the guessed location. Scores are calculated based on the distance between the guessed pin and the actual origin.

---

## **Current Progress**

We have completed the following:
- Implemented all required pages for the application.
- Set up navigation using **React Router** to enable transitions between pages.
- Basic UI elements and structure are in place.
- All APIs are working independently.
- Using **Firebase** to enable account creation, login and log out.

---

## **Planned Features**

The following features are planned for future implementation:
- **API Integration**: Combine various APIs to bring the core gameplay to life.
- **Login Functionality**: Enhance functionality to keep session persistence.
- **Enhanced UI**: Finalize and polish the user interface.

---

## **File Structure**

### **Overview of Directories**
- **`src`**: Contains the core application code.
  - **`components`**: Imported components from the third-party library `shadcn/ui`.
  - **`img`**: Stores images and icons used in the app.
  - **`layouts`**: Holds layout files for consistent elements across pages, such as `RootLayout.jsx` for the navbar.
  - **`lib`**: Contains utility files. Currently includes the auto-generated `utils.js` from TailwindCSS setup.
  - **`presenters`**: Presenter components manage data and events for its respective view.
  - **`views`**: UI components for displaying content and interacting with the user.
- **Other Files**: Include various configurations, utilities, and data.

### **`src` Files**
- **`firebaseConfig.js`**: Configuration for connecting to Firebase.
- **`firebaseSource.js`**: Handles Firebase logic such as user authentication (signup, login, logout).
- **`index.css`**: Imports and integrates TailwindCSS into the project.
- **`index.jsx`**: Connects React.js to the HTML in `index.html`.
- **`App.jsx`**: Manages the React Router and renders pages based on the route.
- **`SpotifyTestPres.jsx`**: Handles the log in for Spotify and derives the spotify token (API key) from the URL
- **`SpotifyPlayback.jsx`**: Makes all of the API calls from the game to Spotify
- **`gamePresenter.jsx`**: Managing the game's logic and interaction with the map and Wikidata Model
- **`googleMapsView.jsx`**: Displays a Google Map with an interactive draggable marker, logs position when "End" button is clicked
- **`artists.js`**: List of artists and their Spotify IDs
- **`wikiApiConfig.js`**: Defines endpoints and query parameters for interacting with the WikiData Api
- **`wikiModel.js`**: Object that manages states and operations for fetching and organizing data from the Wikidata Api and artistList
- **`wikiSource.js`**: Interacts with the Wikidata Api and fetches information about artists, their birthplace and coordinates
- **`resolveWikiPromise.js`**: Manages the state of a promise for Wikidata Api calls
- **`haversineFormula.js`**: Calculates the distance between two geographical points using the haversine formula
- **`aboutData.js`**: List of group members with name, image, GitHub link and linkedIn link
- **`howToPlayData.js`**: List of how to play steps with title, image and description

---

## **Technologies Used**
- **Frontend**: React.js, TailwindCSS
- **Backend/Authentication**: Firebase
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
