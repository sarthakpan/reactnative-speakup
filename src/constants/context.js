import React, { createContext, useState } from "react";

export const AuthContext = createContext({});
export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [userDetails, setUserDetails] = useState(null);
	const [confirm, setConfirm] = useState(null);
	const [loggedIn, setLoggedin] = useState(null);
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
