# Your Own ChatGPT

A simple ChatGPT-style web app built for a university assignment. It uses Next.js, TypeScript, Tailwind CSS, the App Router, and a Next.js API route to call the OpenAI API securely on the server side.

## Features

- Model selector dropdown
- Editable system prompt
- API parameter controls for `temperature` and `max_tokens`
- Streaming responses from server to client
- Short-term conversation memory using React state
- Clean, responsive interface for a quick 3-minute demo
- No database and no authentication

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- OpenAI Node SDK

## Project Structure

```text
.
├─ app/
│  ├─ api/
│  │  └─ chat/
│  │     └─ route.ts
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
│  ├─ chat-app.tsx
│  ├─ chat-controls.tsx
│  ├─ chat-input.tsx
│  └─ message-list.tsx
├─ lib/
│  ├─ models.ts
│  ├─ openai.ts
│  └─ types.ts
├─ .env.example
├─ .gitignore
├─ README.md
├─ eslint.config.mjs
├─ next-env.d.ts
├─ next.config.ts
├─ package.json
├─ postcss.config.mjs
└─ tsconfig.json
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env.local
```

3. Put your OpenAI API key into `.env.local`:

```env
OPENAI_API_KEY=your_real_key_here
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`

## How It Works

### Frontend

- The page UI is built in `components/chat-app.tsx`
- Conversation memory is stored in React state
- When the user sends a new message, the app sends:
  - the selected model
  - the current system prompt
  - the full short-term chat history
  - the selected `temperature`
  - the selected `max_tokens`
- The frontend reads the streamed response and updates the assistant message live

### Backend

- The API route is `app/api/chat/route.ts`
- It reads `OPENAI_API_KEY` from environment variables on the server
- It validates incoming data
- It prepends the system prompt
- It calls the OpenAI Chat Completions API with `stream: true`
- It streams plain text chunks back to the browser
- The API key is never exposed to the frontend

## Assignment Requirement Mapping

1. User can choose different LLM models
   - Implemented with the model selector dropdown in `components/chat-controls.tsx`

2. User can customize the system prompt
   - Implemented with the system prompt textarea in `components/chat-controls.tsx`

3. User can customize common API parameters
   - Implemented with `temperature` and `max_tokens` controls

4. The app supports streaming responses
   - The backend streams tokens from OpenAI and the frontend renders them live

5. The app supports short-term conversation memory
   - Conversation history is stored in React state and sent with each new request

## Local Verification Checklist

- `npm run lint`
- `npm run build`
- Send a message and confirm the assistant response appears gradually
- Change the model and send another message
- Change the system prompt and observe different assistant behavior
- Adjust `temperature` and `max_tokens`
- Ask a follow-up question and confirm the assistant remembers the previous turn
- Refresh the page and confirm the history is cleared

## Vercel Deployment

1. Push the project to GitHub
2. Import the repository into Vercel
3. In the Vercel project settings, add this environment variable:

```env
OPENAI_API_KEY=your_real_key_here
```

4. Deploy

Vercel will automatically detect Next.js and build the project.

## Security Note

- The OpenAI API key is used only inside the server route
- Do not place the API key inside client components
- Do not commit `.env.local` to GitHub

## 3-Minute Demo Outline

1. Show the main page and explain the assignment goal
2. Point out the model selector, system prompt, and API parameter controls
3. Send a message and show streaming output in real time
4. Ask a follow-up question to demonstrate short-term memory
5. Change the system prompt or model and show different behavior
6. Mention that the API key stays on the server and deployment works on Vercel
