## Deploy

This project can be deployed to Vercel or Firebase Hosting.

Vercel:

1. Import the repository in Vercel.
2. Set necessary environment variables (if using Firebase, set `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, etc.) in the Vercel project settings.
3. Use the default build command: `npm run build` and start command `npm start`.

Firebase (optional):

1. Configure `firebase.json` and `firebaserc` following Firebase Hosting docs.
2. Ensure Firebase environment variables are configured in your build environment.
3. Deploy with `firebase deploy --only hosting`.
