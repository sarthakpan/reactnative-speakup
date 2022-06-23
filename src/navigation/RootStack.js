import React, { useContext, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthContext } from '../constants/context';
import ROUTES from '../constants/routes';
import AppStack from '../navigation/AppStack';
import AuthStack from '../navigation/AuthStack';
import { auth } from '../constants/firebase';
// import * as FileSystem from 'expo-file-system';
import { download } from '../constants/headless';
const RootStack = createStackNavigator();

const RootStackScreen = () => {
	// const download = () => {
	// 	console.log('Download Function');
	// 	const path = FileSystem.cacheDirectory + 'test.mp4';
	// 	FileSystem.getInfoAsync(path).then((info) => {
	// 		if (!info.exists) {
	// 			console.log('Download Triggered', info);
	// 			FileSystem.downloadAsync('http://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', path)
	// 				.then(({ uri }) => {
	// 					console.log('Finished downloading to ', uri);
	// 				})
	// 				.catch((error) => {
	// 					console.error(error);
	// 				});
	// 		}
	// 	});
	// 	// if (downloadedFile.status != 200) {
	// 	// 	console.log('Download Failed', downloadedFile.status, fileUri);
	// 	// }
	// };
	const { user, userDetails, setLoggedin,loggedIn } = useContext(AuthContext);
	
	auth.onAuthStateChanged((usr) => {
		// console.log("Details: ",usr);
		// console.log("User: ",user);
		// console.log("UserDetails: ",userDetails);
		if (userDetails && user != null) {
			setLoggedin(true);
		} else {
			setLoggedin(false);
		}
	});
	download();
	return (
		<RootStack.Navigator screenOptions={{ headerShown: false }}>
			{loggedIn ? (
				<RootStack.Screen
					name={ROUTES.App}
					component={AppStack}
					options={{
						animationEnabled: false,
					}}
				/>
			) : (
				<RootStack.Screen
					name={ROUTES.Auth}
					component={AuthStack}
					options={{
						animationEnabled: false,
					}}
				/>
			)}
		</RootStack.Navigator>
	);
};

export default RootStackScreen;
