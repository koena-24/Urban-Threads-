const firebaseConfig = {
  apiKey: "AIzaSyChAD_dbPxusYOV0QbGgzSZVGKUX3WFoFo",
  authDomain: "urbanthreadsstore-e3ca0.firebaseapp.com",
  projectId: "urbanthreadsstore-e3ca0",
  storageBucket: "urbanthreadsstore-e3ca0.appspot.com",
  messagingSenderId: "325823943016",
  appId: "1:325823943016:web:34cb176f4565e995de46dd"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();