# Social Support Portal

A government social support portal front-end built with **React + Vite**, featuring a 3-step application form wizard with AI-assisted text writing, English/Arabic (RTL) internationalization, and local-storage persistence.

---

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 3** — utility-first styling
- **React Hook Form** + **Yup** — form state and validation
- **react-i18next** + **i18next** — EN/AR i18n
- **Axios** — HTTP client for OpenAI API
- **React Router v7** — client-side routing

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the OpenAI API key

Copy the example env file and add your key:

```bash
cp .env.example .env
```

Then open `.env` and replace the placeholder:

```
VITE_OPENAI_API_KEY=sk-...your-key-here...
```

> **Note:** The "Help Me Write" AI buttons in Step 3 will show an error if this key is missing or invalid. All other form functionality works without a key.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production

```bash
npm run build
npm run preview
```

---

## Architecture Notes

- **Form state** lives in `FormContext` and is written to `localStorage` on every step advance, so users can close the tab and resume.
- **AI prompts** are generated from the user's Step 2 data (employment, income, housing, dependents), making suggestions contextually relevant.
- **RTL support** is handled by toggling `dir` on `<html>` and using Tailwind's logical properties (`ps-*`, `pe-*`, `ms-*`, `me-*`) so layout flips automatically.
- **Validation** runs only on submit (not on blur by default), keeping the UX clean. Errors appear inline below each field with `aria-live="polite"` for screen readers.
- **AbortController** cancels in-flight OpenAI requests if the modal is closed early, preventing stale state updates.

---

## Environment Variables

| Variable              | Required        | Description                    |
| --------------------- | --------------- | ------------------------------ |
| `VITE_OPENAI_API_KEY` | For AI features | Your OpenAI API key (`sk-...`) |

All Vite env vars must be prefixed with `VITE_` to be accessible in the browser bundle.
