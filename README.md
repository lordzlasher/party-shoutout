<<<<<<< HEAD
# Party Shoutout

A lightweight, real-time shoutout website for DJ sets, parties, and live events. Guests can send messages from their phones, while an admin selects which message appears on a fullscreen display.

Built with **HTML, CSS, JavaScript, Netlify Functions, and Netlify Blobs** — no SQL database required.

## Features

### Public submission page
- Clean, dark-mode interface for guests.
- Guests can submit their name and shoutout message.
- Multiple submissions are allowed.

### Admin dashboard
- Separate **Messages** and **Display Appearance** workspaces.
- Browse, search, and filter incoming messages.
- Display any message instantly, including messages that have already been displayed.
- Delete individual messages.
- Clear the active display without deleting the message.
- Clear all stored messages when needed.
- Live Preview shows the message currently active on the display.

### Display customization
- Fullscreen display designed for event screens and LED walls.
- Background presets: green, blue, black, and white, plus a custom color picker.
- Custom text color and font selection.
- Adjustable message and sender font sizes.
- Text shadow controls, including blur, opacity, distance, and angle.
- Text case options: normal, uppercase, lowercase, and capitalize each word.
- Settings are saved and remain active until the admin changes them.

### Emoji support
- Supported emoji are rendered with Twemoji.
- Unsupported emoji are hidden so broken or missing-glyph symbols do not appear on the display; the surrounding message text remains visible.
- Emoji rendering uses an external CDN, so the display device needs an internet connection to load emoji assets.

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Public shoutout submission page |
| `/admin` | Admin dashboard |
| `/display` | Fullscreen event display |

## Tech stack

- HTML, CSS, and vanilla JavaScript
- Netlify Functions for serverless API endpoints
- Netlify Blobs for message and display-settings storage
- Twemoji for emoji rendering
- Netlify for hosting and deployment

## Run locally

### Requirements
- Node.js (LTS recommended)
- A Netlify account
- Netlify CLI

### Setup

1. Clone this repository:

   ```bash
   git clone <your-repository-url>
   cd party-shoutout
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Log in to Netlify:

   ```bash
   npx netlify login
   ```

4. Link the local project to your Netlify site:

   ```bash
   npx netlify link
   ```

5. Start the local development server:

   ```bash
   npx netlify dev
   ```

6. Open the local URL printed by the Netlify CLI.

Netlify Blobs relies on Netlify site context. Linking the local project to your Netlify site allows local development to use the appropriate site environment.

## Deploy to Netlify

1. Push the project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect GitHub and select this repository.
4. Use the following build settings:
   - **Build command:** leave empty
   - **Publish directory:** `.`
   - **Functions directory:** `netlify/functions` (also configured in `netlify.toml`)
5. Deploy the site.
6. Confirm that Netlify Blobs is available for the site.
7. Open the deployed site and test message submission, admin actions, and the display page.

The project includes a `netlify.toml` file with the publish directory, Functions directory, and route redirects.

## Important security notice

**The current admin login is only a client-side interface check. It is not real authentication or access control.**

The demo credentials are present in the browser-side JavaScript, and admin Netlify Function endpoints are not protected by server-side authorization. Visitors may be able to inspect the credentials or call admin endpoints directly.

Do not use this version on a public website if unauthorized users must not be able to manage messages or control the display. Before using it for a public event, implement server-side authentication and authorization for every admin endpoint (or add equivalent access protection at the hosting/platform level).

Changing the username or password in the frontend JavaScript does not secure the API.

## Notes

- Message and display settings are stored using Netlify Blobs; no SQL database is used.
- The display polls for updates so changes made in the admin dashboard appear on the display shortly afterward.
- The admin dashboard and display should remain open during an event.
- The current input validation allows names up to 100 characters and messages up to 5,000 characters.

## Credits

Developed by [PRMN](https://github.com/lordzlasher).
=======
# party-shoutout
A real-time DJ &amp; event shoutout website. Collect messages from guests, manage them through an admin dashboard, and display live shoutouts on LED screens. Built with Netlify Functions and Netlify Blobs — no SQL database required.
>>>>>>> 840e71e16b2c48a52cd7d5f80ea5644b766eff20
