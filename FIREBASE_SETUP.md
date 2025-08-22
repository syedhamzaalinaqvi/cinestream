# Firebase Setup Instructions for CineStream

## Issue: Domain Authorization Required

Your CineStream website cannot use Google Sign-In because the current domain is not authorized in your Firebase project. You need to add your Replit domain to the Firebase Console.

## Step-by-Step Solution:

### 1. Get Your Current Domain
Your current Replit domain should be something like: `https://your-repl-name.your-username.repl.co`

### 2. Add Domain to Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **movies-review-cbf8e**
3. Navigate to **Authentication** → **Settings** → **Sign-in method**
4. Scroll down to **Authorized domains**
5. Click **Add domain**
6. Add your Replit domain (without the path): `your-repl-name.your-username.repl.co`

### 3. Set Up Firestore Database Rules
1. In Firebase Console, go to **Firestore Database**
2. Click **Rules** tab
3. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write to reviews collection for authenticated users
    match /reviews/{reviewId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
      allow delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

### 4. Test the Setup
1. After adding the domain and updating Firestore rules, refresh your CineStream website
2. Click "Sign in with Google" on any movie detail page
3. You should now be able to sign in and leave reviews!

## Current Project Configuration:
- **Project ID**: movies-review-cbf8e  
- **App ID**: 1:78275821805:web:259765965c9b2b11eecce4
- **Auth Domain**: movies-review-cbf8e.firebaseapp.com

## Features Once Working:
- ✅ Google Authentication with user photos
- ✅ Star ratings (1-5 stars)
- ✅ Written reviews with 10 character minimum
- ✅ Edit/delete your own reviews
- ✅ Real-time review statistics
- ✅ Review sorting options
- ✅ Mobile responsive design

---

**Note**: The Firebase configuration is already set up in your code. You only need to authorize the domain and set database rules!