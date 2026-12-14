# Google Sheets contact form setup

The contact endpoint writes server-side with a Google service account. It returns success only after the Sheets API confirms an appended row.

## 1. Create the spreadsheet

The contact form is configured for the spreadsheet you supplied. Its `Sheet1` header row is now:

| ID | Timestamp | Full Name | Email | Subject | Company | Message | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

The default range is `Sheet1!A:H`. If the tab has a different name, set `GOOGLE_SHEETS_RANGE` to that tab, followed by `!A:H` (for example, `Messages!A:H`). The spreadsheet ID is prefilled in `.env.example` and `.env.local`.

## 2. Create a service account

1. In Google Cloud Console, create or select a project.
2. Enable the Google Sheets API for that project.
3. Create a service account and generate a JSON key.
4. Copy the service account's `client_email` from the key file.
5. Share the spreadsheet with that email address and grant Editor access.

Keep the JSON key private. Do not put it in `public/`, `NEXT_PUBLIC_*` variables, or source control.

## 3. Configure the app

Copy `.env.example` to `.env.local` and set:

```env
GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id
GOOGLE_SHEETS_RANGE=Sheet1!A:H
GOOGLE_SERVICE_ACCOUNT_JSON={"type":"service_account","project_id":"...","private_key_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n","client_email":"...","client_id":"..."}
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Put the entire service account JSON on one line. Preserve the `\n` sequences inside `private_key`. Vercel environment variables can use the same JSON value. Restart the local server after editing `.env.local`.

## 4. Verify

Submit the contact form with a test message. A successful response means the Sheets API returned an append result with at least one updated row. Confirm the row appears with status `New`, then remove the test row if desired. If credentials or sharing are wrong, the form reports an error and does not display success.

The route validates and sanitizes fields, ignores an unfilled honeypot field, and limits each client address to five attempts per 15-minute window per running process. The current limit store is in-memory; use a shared KV or Redis store for consistent limits across multiple production instances.
