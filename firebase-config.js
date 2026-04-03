// Replace these with your actual Firebase project settings
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "careflow-ai-YOUR_PROJECT.firebaseapp.com",
    projectId: "careflow-ai-YOUR_PROJECT",
    storageBucket: "careflow-ai-YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase only if the config values have been substituted,
// avoiding errors in the UI if left as placeholders.
try {
    if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
        firebase.initializeApp(firebaseConfig);
        const db = firebase.firestore();
        const auth = firebase.auth();
        console.log("Firebase initialized successfully");
        
        // This is where real-time DB listeners would attach
        // e.g. db.collection('patients').onSnapshot(...)
    } else {
        console.log("Firebase config not set. Using local JS mock data.");
    }
} catch (error) {
    console.warn("Firebase initialization error:", error);
}
