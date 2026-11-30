import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';

const firebaseConfig = {
    apiKey: 'AIzaSyAtP-8rDwngQW3g_12bxpbxvQw7xJ8oDvU',
    authDomain: 'examen-sleal.firebaseapp.com',
    projectId: 'examen-sleal',
    storageBucket: 'examen-sleal.firebasestorage.app',
    messagingSenderId: '265137868917',
    appId: '1:265137868917:web:bbd863d2b47ab965c7a83c'
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const db = firebase.firestore();

export { db };
export default firebase;