# React & Laravel Drag-and-Drop Form Builder UI

A premium, fully functional, and highly interactive drag-and-drop form builder built with React, TypeScript, and integrated into a Laravel directory footprint. 

This application allows users to build custom HTML forms visually by dragging elements from a palette of 18 fields (ranging from inputs, choices, layout spacers, to compound location selections) into a central canvas. Placed fields are fully configurable, reorderable via move handles, duplicatable, and removable.

---

## 🚀 Setup & Run Instructions

This project is pre-compiled and configured to run inside a Laravel application shell out-of-the-box.

### Option A: Serve via Laravel Artisan (Recommended)
No frontend compilation or PHP database configuration is required. The production-ready React assets are pre-bundled inside the `public/` directory.

1. **Start the Laravel Server**:
   ```bash
   php artisan serve
   ```
   *The server will boot at `http://127.0.0.1:8000/`.*

### Option B: Run Frontend Development Server
If you want to edit the React source code and see hot-reloaded changes:

1. **Install Node Packages**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   *Serves the hot-reloaded builder at `http://localhost:5173/`.*

3. **Rebuild Assets**:
   ```bash
   npm run build
   ```
   *Compiles React source files and outputs direct bundles to Laravel's `/public` folder.*

---

## 🛠️ Tech Stack & Library Decisions

### 1. Drag & Drop Architecture
* **Choice**: Native **HTML5 Drag and Drop API**
* **Rationale**: 
  - **Zero External Dependencies**: Avoids bloated NPM packages, keeping the final javascript load light.
  - **Snappy Performance**: Uses native browser events executing at 60fps with zero layout rendering lag.
  - **No Compatibility Issues**: Avoids React 18 compatibility conflicts (common with libraries like `react-beautiful-dnd` or older packages).
  - **Custom Indicators**: Renders highly targeted insertion indicator guidelines (blue neon guides) dynamically.

### 2. Styling System
* **Choice**: **Vanilla CSS / CSS Custom Properties** in `src/index.css`
* **Rationale**: 
  - Allows full glassmorphic styling, glowing focus boundaries, custom scrollbars, and full responsive adjustments down to `1024px` viewports.

---

## 💡 Key Assumptions & Architectural Details

1. **Laravel Blade Components Integration**:
   - Clean, standard Laravel Blade components are placed inside [resources/views/components/](file:///Users/mac157/Desktop/assignment/resources/views/components/) representing `input`, `textarea`, and `select` wrappers.
   - The React Form Builder serves as the visual visualizer tool that produces a serialized schema mapped to these exact parameters.

2. **Cascading Location Fields (Indian Cities/States)**:
   - Customized default options to support Indian States and Indian Cities out-of-the-box (e.g. Karnataka, Maharashtra, Delhi, Uttar Pradesh, Gujarat).
   - Standing states, cities, and cascading combined fields are fully customizable in the configs choices editor panel.

3. **Autosave and Undo/Redo Timeline**:
   - Reorders, additions, duplications, and deletions push to the history stack immediately.
   - Text editing keystrokes are debounced at 450ms before committing to the history stack to avoid filling history.

---

## 📄 Sample JSON Output

Below is a copy of what the **Next** button alerts and logs to the browser console. It contains the serialized form meta and fields array:

```json
{
  "title": "Registration & Location Info",
  "submissionUrl": "/api/submit/registration",
  "fields": [
    {
      "id": "field_z1b9a2c4",
      "type": "title",
      "label": "Personal Information",
      "required": false,
      "cssClass": "section-header"
    },
    {
      "id": "field_h2a8j9z1",
      "type": "text",
      "label": "Full Name",
      "placeholder": "Enter your first and last name",
      "required": true,
      "cssClass": "w-full",
      "defaultValue": "",
      "minChars": 3,
      "maxChars": 60
    },
    {
      "id": "field_m1b8k2p4",
      "type": "email",
      "label": "Email Address",
      "placeholder": "name@example.com",
      "required": true,
      "cssClass": "w-full",
      "defaultValue": ""
    },
    {
      "id": "field_u7n2k3j9",
      "type": "dropdown",
      "label": "How did you find us?",
      "required": true,
      "cssClass": "",
      "options": [
        "Search Engine",
        "Social Media",
        "Friend Referral"
      ]
    },
    {
      "id": "field_c4v9o2m8",
      "type": "state_city",
      "label": "Current Location Info",
      "required": true,
      "cssClass": "location-block",
      "options": [
        "Karnataka: Bengaluru, Mysuru, Mangaluru, Hubli",
        "Maharashtra: Mumbai, Pune, Nagpur, Nashik",
        "Delhi: New Delhi, Dwarka, Rohini, Connaught Place",
        "Uttar Pradesh: Lucknow, Kanpur, Noida, Ghaziabad",
        "Gujarat: Ahmedabad, Surat, Vadodara, Rajkot"
      ]
    },
    {
      "id": "field_x2q9a1z7",
      "type": "file",
      "label": "Upload Resume",
      "required": false,
      "cssClass": "file-drop"
    }
  ]
}
```
