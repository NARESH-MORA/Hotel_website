# Hotel RR Residency Website

A responsive, single-hotel website built with **React + Vite**. It is a frontend-only project: there is no login, dashboard, database, backend, or online payment flow.

Guests can view the hotel, rooms, facilities, gallery and contact details, then contact the hotel directly by phone or WhatsApp.

## 1. Requirements

Install these on your computer:

- **Node.js** (Node.js 20 or newer recommended)
- **npm** (installed automatically with Node.js)
- **Visual Studio Code** (recommended editor)

Check that Node.js and npm are installed. Open Command Prompt or the VS Code terminal and run:

```bash
node -v
npm -v
```

If both commands show version numbers, continue.

## 2. Extract and open the project

1. Download the ZIP file.
2. Right-click it and choose **Extract All**.
3. Open the extracted `hotel-rr-residency` folder in VS Code.
4. In VS Code, open **Terminal → New Terminal**.

Make sure the terminal is inside the folder that contains `package.json`.

## 3. Install project dependencies

Run this command once:

```bash
npm install
```

Wait until npm finishes installing the packages.

## 4. Add the hotel's actual photographs

Inside the project, open:

```text
public/
  images/
```

Copy your real hotel photographs into the `images` folder and use these exact filenames:

| Filename | Suggested photo |
|---|---|
| `hotel-exterior.jpg` | Outside view of the hotel |
| `hotel-interior.jpg` | Lobby or interior |
| `standard-room.jpg` | Standard room |
| `deluxe-room.jpg` | Deluxe room |
| `hero-room.jpg` | Another room photo |
| `bathroom.jpg` | Bathroom |
| `food.jpg` | Food served through room service |

The website will show a neutral photo placeholder if an image is missing. You can use `.png` or `.webp` too, but if you do, update the matching image path in `src/App.jsx` so the extension matches.

**Important:** The project does not include real hotel photographs. Add the hotel's own approved photos before publishing.

## 5. Run the website locally

In the VS Code terminal, run:

```bash
npm run dev
```

Vite will show a local address, usually:

```text
http://localhost:5173/
```

Hold `Ctrl` and click the address in the terminal, or copy it into your browser.

To stop the local server, click the terminal and press `Ctrl + C`.

## 6. Create a production build

When you are ready to check the production version, run:

```bash
npm run build
```

Vite creates the optimized website in the `dist/` folder.

To preview that build locally:

```bash
npm run preview
```

Open the local URL shown in the terminal.

## 7. Project folder structure

```text
hotel-rr-residency/
├── public/
│   └── images/
│       └── README.md
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 8. Hotel information currently configured

- **Hotel:** Hotel RR Residency
- **Address:** Mustafa Nagar, Khammam, Telangana – 507001, India
- **Phone / WhatsApp:** +91 91002 58268
- **Standard Room displayed price:** ₹1,500
- **Deluxe Room displayed price:** ₹2,500
- **Facilities:** AC, free Wi-Fi, room cleaning and food room service

The room prices are displayed as indicative amounts. The website asks guests to contact the hotel to confirm the applicable tariff and availability. Confirm the pricing and any stay-duration terms with the hotel before publishing.

## 9. Change hotel details

Open `src/App.jsx`.

- Phone number: update the `PHONE` and `WHATSAPP` constants near the top.
- Address and map search: update `MAP_URL` and the address text in the Contact section.
- Room names and prices: update the `rooms` array.
- Facilities: update the Facilities section.
- Text and headings: edit the relevant JSX text.

After saving, Vite normally refreshes the browser automatically.

## 10. Common issues

### `npm` is not recognized

Install or reinstall Node.js, then close and reopen VS Code. Check `node -v` and `npm -v` again.

### `package.json` not found

Your terminal is probably in the wrong folder. Use `cd` to move into the extracted `hotel-rr-residency` folder, then run `npm install`.

### Images are not appearing

Check all three things:
1. Images are inside `public/images/`.
2. The filename and extension exactly match the paths in `src/App.jsx`.
3. The image file opens normally on your computer.

### Port 5173 is already in use

Vite may offer another local address, such as `http://localhost:5174/`. Open the address printed in your terminal.

### Website changes are not showing

Save the file, refresh the browser, and check that you are editing the project folder currently running in the terminal.

## 11. Before publishing

- Add and review the actual hotel photographs.
- Confirm room prices, availability wording and contact number.
- Confirm the Google Maps location is the correct hotel listing. The current map link performs a Google Maps search and is not a verified exact pin.
- Test all phone and WhatsApp links on a mobile phone.
- Run `npm run build` and make sure it completes without errors.

---

**Technology:** React, Vite, plain CSS and Lucide icons.  
**Project type:** Static frontend website.
