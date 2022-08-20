var firebaseConfig = {
    apiKey: "AIzaSyAhb5ihmK6rbvaodk_tqA8QKzoLERDUlwM",
    authDomain: "backend-4c12f.firebaseapp.com",
    projectId: "backend-4c12f",
    storageBucket: "backend-4c12f.appspot.com",
    messagingSenderId: "1007172728299",
    appId: "1:1007172728299:web:aefd02eae976396fed55ae",
    measurementId: "G-SSRLEN6NFF"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);
firebase.analytics();
var db = firebase.firestore();