import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

export const firebaseConfig = {
	// apiKey: "AIzaSyDvAlB0P41VYFiYCY601qN-Sl1Q6vxqhWY",
	apiKey: 'AIzaSyBOltZT1V-R6F8jo8hGmVf78ShKViWZTaI',
	authDomain: 'speakup-3e376.firebaseapp.com',
	projectId: 'speakup-3e376',
	storageBucket: 'speakup-3e376.appspot.com',
	messagingSenderId: '204489533421',
	appId: '1:204489533421:web:26aafbc43c88271e0ea9e4',
	measurementId: 'G-P3LZRRQ5V4',
};

let app;
if (firebase.apps.length === 0) {
	app = firebase.initializeApp(firebaseConfig);
} else {
	app = firebase.app();
}

const auth = firebase.auth();
const store = firebase.firestore();

export { auth, store, app };
