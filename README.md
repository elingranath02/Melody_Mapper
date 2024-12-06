# **Melody Mapper**

Melody Mapper is an engaging and interactive game where players guess an artist's origin based on one of their top songs. As the song plays, a world map is displayed for the player to place a pin on the guessed location. Scores are calculated based on the distance between the guessed pin and the actual origin.

---

## **Table of Contents**
1. [Project Overview](#project-overview)
2. [Current Progress](#current-progress)
3. [Planned Features](#planned-features)
4. [File Structure](#file-structure)
    - [Overview of Directories](#overview-of-directories)
    - [Key Files](#key-files)
5. [Technologies Used](#technologies-used)

---

## **Project Overview**

Melody Mapper provides a unique blend of music and geography, offering players an entertaining way to explore global music culture. The game combines music APIs, an intuitive UI, and Firebase authentication for a seamless user experience.

---

## **Current Progress**

We have completed the following:
- Implemented all required pages for the application.
- Set up navigation using **React Router** to enable smooth transitions between pages.
- Basic UI elements and structure are in place.

---

## **Planned Features**

The following features are planned for future implementation:
- **API Integration**: Combine various APIs to bring the core gameplay to life.
- **Login Functionality**: Use **Firebase** to enable account creation, login, and session persistence.
- **Enhanced UI**: Finalize and polish the user interface for a more engaging experience.
- **CMS Integration**: Migrate static JSON data files to a CMS for dynamic content management.

---

## **File Structure**

Our project follows a modular structure typical of **React** applications. Below is an overview of the directories and their purposes:

### **Overview of Directories**
- **`src`**: Contains the core application code.
  - **`components`**: Imported components from the third-party library `shadcn/ui`.
  - **`img`**: Stores images and icons used in the app.
  - **`layouts`**: Holds layout files for consistent elements across pages, such as `RootLayout.jsx` for the navbar.
  - **`lib`**: Contains utility files. Currently includes the auto-generated `utils.js` file from the TailwindCSS setup.
  - **`presenters`**: Presenter components manage data and events, bridging the gap between views and backend logic.
  - **`views`**: Core UI components for displaying content and interacting with the user.
- **Other Files**: Include various configurations, utilities, and data.

### **Key Files**
- **`firebaseConfig.js`**: Configuration for connecting to Firebase.
- **`firebaseSource.js`**: Handles Firebase logic such as user authentication (signup, login, logout).
- **`index.css`**: Imports and integrates TailwindCSS into the project.
- **`index.jsx`**: Connects React.js to the HTML entry point in `index.html`.
- **`App.jsx`**: Manages the React Router and renders pages based on the route.

---

## **Technologies Used**
- **Frontend**: React.js, TailwindCSS
- **Backend/Authentication**: Firebase
- **Third-Party Libraries**: shadcn/ui
- **APIs**: Google Maps API, Spotify API, Wikimedia API

---

*Melody Mapper: Bringing music and geography together, one guess at a time.*

---