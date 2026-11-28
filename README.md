# web

A three-column task board (To Do, In Progress, Done). Add tasks, tick a checkbox to mark them Done (unticking returns them to To Do), and remove tasks.

## Run

    API_URL=http://localhost:4000 npm start

The server listens on PORT (default 3000), serves `public/`, and forwards `/api/*` to `API_URL` with the prefix stripped. `GET /health` reports readiness.
