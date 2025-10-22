# Firebase Setup Guide

## Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "autocal-website"
4. Enable Google Analytics (optional)
5. Create project

## Step 2: Enable Services

### Firestore Database
1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location close to your users

### Authentication
1. Go to "Authentication" in Firebase Console
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Save changes

## Step 3: Get Configuration
1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Web" icon to add web app
4. Register app with name "autocal-website"
5. Copy the configuration object

## Step 4: Environment Variables
Create a `.env` file in your project root with:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

## Step 5: Security Rules (Production)

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all documents
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow write access only to authenticated users
    match /posts/{postId} {
      allow write: if request.auth != null;
    }
    
    match /careers/{careerId} {
      allow write: if request.auth != null;
    }
    
    match /siteContent/{contentId} {
      allow write: if request.auth != null;
    }
  }
}
```

### Authentication Rules
- Only allow email/password authentication
- Consider implementing email verification for production

## Step 6: Create Admin User
1. Start your development server: `npm run dev`
2. Go to `/admin` page
3. Create an account with username "admin"
4. Set a strong password
5. Login and start managing content

## Production Deployment

### Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize hosting: `firebase init hosting`
4. Build project: `npm run build`
5. Deploy: `firebase deploy`

### Environment Variables for Production
- Set environment variables in your hosting platform
- Never commit `.env` file to version control
- Use production Firebase project for live site

## Troubleshooting

### Common Issues
1. **CORS Errors**: Make sure Firebase project is properly configured
2. **Authentication Issues**: Check if email/password is enabled
3. **Database Access**: Verify Firestore rules allow read access
4. **Build Errors**: Ensure all environment variables are set

### Support
- Firebase Documentation: https://firebase.google.com/docs
- React Firebase: https://firebase.google.com/docs/web/learn-more
- Contact: autocalsystemsmed@gmail.com
