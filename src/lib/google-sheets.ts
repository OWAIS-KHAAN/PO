import { google } from "googleapis";

type SheetSubmission = {
  id: string;
  timestamp: string;
  fullName: string;
  email: string;
  subject: string;
  company: string;
  message: string;
  status: "New";
};

function getCredentials(): { client_email: string; private_key: string } {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("Google Sheets is not configured.");
  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object" || !("client_email" in parsed) || !("private_key" in parsed)) {
    throw new Error("Google service account credentials are invalid.");
  }
  const credentials = parsed as { client_email: string; private_key: string };
  if (typeof credentials.client_email !== "string" || typeof credentials.private_key !== "string") {
    throw new Error("Google service account credentials are invalid.");
  }
  return credentials;
}

export async function appendContactSubmission(submission: SheetSubmission): Promise<void> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const range = process.env.GOOGLE_SHEETS_RANGE || "Sheet1!A:H";
  if (!spreadsheetId) throw new Error("Google Sheets is not configured.");

  const auth = new google.auth.GoogleAuth({
    credentials: getCredentials(),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const result = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [[
        submission.id,
        submission.timestamp,
        submission.fullName,
        submission.email,
        submission.subject,
        submission.company,
        submission.message,
        submission.status,
      ]],
    },
  });

  if (result.status !== 200 || (result.data.updates?.updatedRows ?? 0) < 1) {
    throw new Error("Google Sheets did not confirm the submission.");
  }
}
