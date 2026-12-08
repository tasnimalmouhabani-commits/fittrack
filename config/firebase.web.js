import { initializeApp, getApp, getApps } from 'firebase/app';

import { getAuth } from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';



const firebaseConfig = {
    apiKey: "AIzaSyAeD7ycUs4FXJIvQVYbGSkOCE76bFLs6U4",
    authDomain: "fittrack-254eb.firebaseapp.com",
    projectId: "fittrack-254eb",
    storageBucket: "fittrack-254eb.firebasestorage.app",
    messagingSenderId: "888691797169",
    appId: "1:888691797169:web:28d6961c88064620310690",
};

const app = getApps().length
    ? getApp()
    : initializeApp(firebaseConfig);


const auth = getAuth(app);
const db = getFirestore(app);
export { app, auth, db };

