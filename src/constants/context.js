import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { store } from '../constants/firebase';
import * as SecureStore from 'expo-secure-store';

export const AuthContext = createContext({});
export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [userDetails, setUserDetails] = useState(null);
	const [confirm, setConfirm] = useState(null);
	const [loggedIn, setLoggedin] = useState(null);

	// useEffect(() => {
	// 	if (user != null) {
	// 	console.log('Set User: ', user == null);
	// 	// console.log('User: ', user != null);
	// 	// console.log(JSON.stringify(user));
	// 	AsyncStorage.setItem('userData', JSON.stringify(user));
	// 	}
	// }, [user]);
	useEffect(() => {
		SecureStore.getItemAsync('userData').then((value) => {
			// console.log(value);
			if (value) {
				setUser(JSON.parse(value));
				// console.log('Get User: ', user == null, value == 'null');
			}
		});
		SecureStore.getItemAsync('userDetails').then((value) => {
			// console.log(value);
			if (value) {
				setUserDetails(JSON.parse(value));
				// console.log('Get User: ', user == null, value == 'null');
			}
		});
		// AsyncStorage.getItem('userData').then((value) => {
		// 	// console.log(value);
		// 	if (value) {
		// 		setUser(JSON.parse(value));
		// 		// console.log('Get User: ', user == null, value == 'null');
		// 	}
		// });
		// AsyncStorage.getItem('userDetails').then((value) => {
		// 	// console.log(value);
		// 	if (value) {
		// 		setUserDetails(JSON.parse(value));
		// 		// console.log(userDetails);
		// 		// console.log('Get UserDetails: ', userDetails == null, value == 'null');
		// 	}
		// });
	}, []);

	return (
		<AuthContext.Provider
			value={{
				user,
				setUser,
				userDetails,
				setUserDetails,
				confirm,
				setConfirm,
				loggedIn,
				setLoggedin,
				// login: async (email, password) => {
				// 	try {
				// 		await auth().signInWithEmailAndPassword(
				// 			email,
				// 			password
				// 		);
				// 	} catch (e) {
				// 		console.log(e);
				// 	}
				// },
				// register: async (email, password) => {
				// 	try {
				// 		await auth().createUserWithEmailAndPassword(
				// 			email,
				// 			password
				// 		);
				// 	} catch (e) {
				// 		console.log(e);
				// 	}
				// },
				// logout: async () => {
				// 	try {
				// 		await auth().signOut();
				// 	} catch (e) {
				// 		console.error(e);
				// 	}
				// },
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};
