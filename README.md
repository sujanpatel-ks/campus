# SmartCampus ERP

SmartCampus is a React and TypeScript demo of a campus portal. Switch between student, faculty and admin views to explore attendance, events and fees using sample data.

## Run locally

Use Node.js 24 and npm. From the repository root, run the following commands with `GEMINI_API_KEY` unset. The walkthrough needs no account or API key.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite, normally [http://127.0.0.1:3000](http://127.0.0.1:3000). The page loads Tailwind styles and fonts from external services.

## Try all three roles

Keep the prefilled demo values, choose a role under **Select Role (Demo Mode)** and click **Sign In**. Use **Sign Out** in the sidebar before trying another role.

| Role | Walkthrough |
| --- | --- |
| **STUDENT** | Open **My Events** to browse campus events. In **Fees & Payments**, find **Transaction History**. Open **Attendance** to try the check-in below. |
| **FACULTY** | Open **Student Attendance** to see the same **Smart Attendance** screen. The dashboard currently shares the student view, including its “Welcome back, Student” greeting. |
| **ADMIN** | Find **Total Students** on the dashboard. Open **Events Management** to see the **Create Event** button, then **Finance Overview** to inspect the sample transactions. |

The [sign-in form](components/Auth.tsx) simulates a delay and accepts the selected role without checking credentials. [App.tsx](App.tsx) keeps the session in browser storage (`sc_auth` and `sc_role`). Reloading retains the role. Signing out clears both entries. The role controls the interface only. **Class Schedule** and **User Management** have no routes yet, and **Create Event** is a placeholder.

## Try a simulated check-in

On **Smart Attendance**, choose **Scan QR Code** only if you want to grant camera access. You can skip this step and explore the rest of the demo.

1. Allow the camera to start the preview. No QR code is needed.
2. After about three seconds the preview stops and **Verifying Location...** appears.
3. About 1.5 seconds later, look for **Checked In!** and **Location Verified**. Reload to reset the check-in while staying signed in.

The [attendance screen](components/Attendance.tsx) uses timers and fixed coordinates. It does not decode an image, read GPS or save an attendance record.

## AI configuration

The student dashboard tries to generate an academic insight from sample attendance and fee data. If the request fails, **AI Academic Assistant** displays an unavailable message and the other screens remain usable.

Keep private keys out of this app. The [Vite configuration](vite.config.ts) substitutes the Gemini key into browser code used by the [AI client](services/geminiService.ts). Even a key set in a local environment file can end up in the built JavaScript. A hosted integration would need to keep the key and provider call on a server.

## Verify the production build

```sh
npm exec -- tsc --noEmit
npm run build
npx playwright install --only-shell chromium
npm test
```

The [startup test](tests/startup.spec.ts) launches a preview of the build on port 4173 and checks that all three role buttons appear. Use the walkthrough above to check the signed-in screens.
