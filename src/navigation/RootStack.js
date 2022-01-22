import React, { useContext, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthContext } from '../constants/context';
import ROUTES from '../constants/routes';
import AppStack from '../navigation/AppStack';
import AuthStack from '../navigation/AuthStack';
import { auth } from '../constants/firebase';
import * as FileSystem from 'expo-file-system';

const RootStack = createStackNavigator();

const RootStackScreen = () => {
	const download = () => {
		// console.log('Download Triggered');
		// const fileUri = `${FileSystem.cacheDirectory}test.mp4`;
		// FileSystem.downloadAsync('http://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', fileUri)
		// 	.then(({ uri }) => {
		// 		console.log('Finished downloading to ', uri);
		// 	})
		// 	.catch((error) => {
		// 		console.error(error);
		// 	});

		// if (downloadedFile.status != 200) {
		// 	console.log('Download Failed', downloadedFile.status, fileUri);
		// }
	};
	const { user } = useContext(AuthContext);
	const [loggedIn, setLoggedin] = useState(null);
	auth.onAuthStateChanged((user) => {
		if (user) {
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
