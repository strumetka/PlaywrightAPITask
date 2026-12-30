# Bookstore API tests

The Playwright API suite covers Books and Authors independently. It uses API
objects, analogous to page objects, with Playwright fixtures. The API objects
and a single JSON data file for each resource are in separate folders under
`tests/api`.
The Books tests are in the Books folder, and the Authors tests are in
`tests/authors.spec.ts`. Add entries to the JSON arrays to run the same tests
with additional data.

The Playwright configuration exposes an `api` project, so API
tests can be selected in VS Code without running them as browser projects.
The existing browser tests are not included when running the API project.

## Run

Install Node.js and the project dependencies with `npm ci`, then run:

```powershell
npm run test:api
npm run test:api:report
```

The default server is `https://fakerestapi.azurewebsites.net`. Set
`$env:API_BASE_URL` before running the suite to target a compatible server.
The API tests do not require browser binaries.

Each suite covers list, get, create, update and delete, plus nonexistent IDs,
invalid route IDs, and invalid field types on writes. Responses and status
codes reflect the demo API's behavior: successful writes return HTTP 200.
The demo simulates writes rather than persisting changes, so tests verify write
responses independently and do not expect a subsequent GET to reflect them.
Generated HTML reports are saved in `playwright-report`.
