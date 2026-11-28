# BeraTest

Built with Agent Bera on BERAHOST from the prompt:

> Build BeraTest — an online code playground where developers write code in the browser and see a live preview instantly. Implement exactly these resources: (1) users — name, email, password, phone; POST /api/users to register, POST /api/users/login to log in, GET /api/users (list), GET /api/users/1 (one), DELETE /api/users/1. (2) snippets — title, html, css, js, ownerEmail; POST /api/snippets to save a snippet, GET /api/snippets (list), GET /api/snippets/1 (one), PUT /api/snippets/1 to update, DELETE /api/snippets/1. (3) enquiries — name, phone, message; POST /api/enquiries, GET /api/enquiries (list). The page is a dark developer theme (dark slate background, green accent, monospace code font): a header showing the BeraTest name, an API online/offline indicator and the signed-in user; an editor section with three labelled code panes (HTML, CSS, JS textareas) prefilled with a small working demo; a big Run button that instantly renders the combined HTML+CSS+JS into a live preview iframe beside the editor, auto-running on page load; a snippet title field and Save button that stores the current code through the API; a My Snippets list loaded from the API where clicking a snippet loads it back into the editor and each has a delete button; working register and login forms; and a feedback form posting to the enquiries API. Responsive: editor and preview side by side on desktop, stacked on mobile.

## API

- `GET /api/health`
- `GET /api/users`
- `GET /api/users/1`
- `POST /api/users`
- `POST /api/users/login`
- `DELETE /api/users/1`
- `GET /api/snippets`
- `GET /api/snippets/1`
- `POST /api/snippets`
- `PUT /api/snippets/1`
- `DELETE /api/snippets/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
