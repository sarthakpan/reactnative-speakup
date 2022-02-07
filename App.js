import React, { useState, useMemo, useEffect, useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { LogBox } from 'react-native';


import COLORS from "./src/constants/colors";

import { AuthContext, AuthProvider } from "./src/constants/context";
import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import VerifyMobileNumber from "./src/screens/VerifyMobileNumber";
import RegisterScreen from "./src/screens/RegisterScreen";
import ROUTES_TITLE from "./src/constants/routes_title";
import ROUTES from "./src/constants/routes";
import AppStack from "./src/navigation/AppStack";
import RootStackScreen from "./src/navigation/RootStack";

LogBox.ignoreLogs([
	'Setting a timer',
	'Clipboard has been extracted',
	'Encountered two children with the same key',
	'key',
]);

const Stack = createStackNavigator();

const globalScreenOptions = {
	headerStyle: { backgroundColor: COLORS.GREEN },
	headerTitleStyle: { color: COLORS.WHITE },
	headerTintColor: COLORS.WHITE, // icons
};

export default function App() {
	const [isLoading, setIsLoading] = useState(true);
//   const { user, setUser } = useContext(AuthContext);
	// const [userToken, setUserToken] = useState();

	// const authContext = useMemo(() => {
	// 	return {
  //     userToken,
  //     setUserToken,
	// 		signIn: () => {
	// 			// TODO :: get user token from firebase
	// 			setIsLoading(false);
	// 			setUserToken("user_token_firebase");
	// 		},
	// 		signUp: () => {
	// 			// TODO :: get user token from firebase
	// 			setIsLoading(false);
	// 			setUserToken("user_token_firebase");
	// 		},
	// 		signOut: () => {
	// 			setIsLoading(false);
	// 			setUserToken(null);
	// 		},
	// 	};
	// }, []);

	// TODO :: Delete this later when firebase authentication done
	useEffect(() => {
		setTimeout(() => {
			setIsLoading(false);
		}, 3000);
	}, []);

	if (isLoading) {
		return <SplashScreen />;
	}
//   console.log("context: ", user);
//   setUser("Sarthak");
//   console.log("useContext(context): ", user);
	return (
		<AuthProvider>
			<NavigationContainer>
				<RootStackScreen />
			</NavigationContainer>
		</AuthProvider>
	);
}
