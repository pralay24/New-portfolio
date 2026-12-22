<<<<<<< HEAD
# PRALAY — Developer Portfolio Website

A clean, modern, responsive personal developer portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** using a dark obsidian (`#101010`) and vibrant orange (`#ff6900`) design system.

## Project Structure

```text
.
├── index.html                  # Main HTML structure
├── css/
│   └── style.css               # Complete responsive styling, colors, and animations
├── js/
│   ├── data.js                 # Editable personal info, social links, skills, and projects
│   └── script.js               # Dynamic rendering, filter logic, scroll animations, validation
├── assets/
│   ├── images/                 # Placeholder portraits and project preview thumbnails
│   ├── icons/                  # Site favicon
│   └── cv/                     # Placeholder CV PDF
└── README.md                   # Project documentation & beginner customization guide
```

## How to Run Locally

Because this website uses pure HTML, CSS, and JavaScript, no build tools or Node dependencies are required.

### Option 1: VS Code Live Server (Recommended)
1. Open this folder in **Visual Studio Code**.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python Local Server (Terminal)
Run inside this folder:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## Beginner Customization Guide

Almost everything personal can be edited in **`js/data.js`** without touching HTML or CSS.

### 1. Edit Your Name, Role & Bio
Open `js/data.js` and edit `personal`:
- `brandName`: Text shown in the top-left navbar logo and footer.
- `fullName`, `roleTitle`, `heroBio`: Shown in the Hero section.
- `aboutBio`: Paragraph shown in the About Me section.
- `stats`: Update `Experience`, `Projects Completed`, and `Happy Clients` values.

### 2. Replace Placeholder Portrait Images
1. Put your own portrait photos in `assets/images/` (for example, `my-photo.jpg`).
2. Open `js/data.js` and update `heroPortrait` and `aboutPortrait`:
   ```js
   heroPortrait: "assets/images/my-photo.jpg",
   aboutPortrait: "assets/images/my-photo.jpg",
   ```
   Square or vertical chest-up photos work best (`object-fit: cover` automatically crops cleanly).

### 3. Replace the Placeholder CV
1. Save your real resume PDF inside `assets/cv/` (for example, `assets/cv/Pralay-Halder-CV.pdf`).
2. If you use a different filename, update `cvFilePath` and `cvDownloadName` in `js/data.js`.

### 4. Add Your Social Media Links
In `js/data.js`, find `socialLinks` and paste your real profile URLs inside `url`:
```js
{
  name: "GitHub",
  iconClass: "fa-brands fa-github",
  url: "https://github.com/your-username",
  ariaLabel: "GitHub profile",
},
```

### 5. Edit Skills & Percentages
In `js/data.js`, edit `skills` to add, remove, or change percentages (`0`–`100`):
```js
{
  name: "JavaScript",
  percentage: 85,
  iconClass: "fa-brands fa-js",
},
```

### 6. Replace Placeholder Projects
1. Add project screenshots to `assets/images/`.
2. Edit the `projects` array in `js/data.js`:
   - Set `title`, `category` (`"Website Design"`, `"Web Development"`, `"App Design"`, or `"Others"`), `image`, and `description`.
   - Set `isPlaceholder: false` once it represents a real project.
   - Add your live site URL in `liveUrl` and repository link in `githubUrl`.

### 7. Make the Contact Form Send Real Emails
By default, the contact form validates every field and displays an honest demo confirmation with an **Open in Email App** button (no backend required).  
To receive submissions directly in your inbox:
1. Create a free form endpoint on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
2. Paste your endpoint URL into `contact.formEndpoint` in `js/data.js`.
3. Update `personal.contactEmail` with your real email address.
=======
# New-portfolio
>>>>>>> 34436588538d7568f2bd7c272a6bf3737e365635
