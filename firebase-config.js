// assets/js/firebase-config.

const firebaseConfig = {
   apiKey: "AIzaSyDbboQCm6iP3cD-6b8piHRsp1PG4MP7WqQ",

  authDomain: "skillbridge-e990b.firebaseapp.com",

  projectId: "skillbridge-e990b",

  storageBucket: "skillbridge-e990b.firebasestorage.app",

  messagingSenderId: "875573627925",

  appId: "1:875573627925:web:01e5bbdc8022bc18b4121c",

  measurementId: "G-NLEPNN9FE9"

};

// Initialize Firebase
const db = firebase.firestore();
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

const storage = firebase.storage();