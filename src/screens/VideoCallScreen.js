import React, { useEffect, useState, useContext } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableWithoutFeedback, Alert, TouchableHighlight, TouchableOpacity } from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import { Dimensions } from 'react-native';
import COLORS from '../constants/colors';
import ROUTES from '../constants/routes';
import { store } from '../constants/firebase';
import firebase from 'firebase/compat/app';
import { AuthContext } from '../constants/context';


const VideoCallScreen = ({ navigation, route }) => {

	runActivity = () => {
		console.log('clicked');
	}

	return (
		<ScreenContainer>
			<View style={styles.container}>
				<TouchableOpacity onPress={runActivity} style={styles.button}>
					<Text>Start meet activity</Text>
				</TouchableOpacity>
			</View>
		</ScreenContainer>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 0.9,
		alignItems: 'center',
		justifyContent: 'center',
	},
	button: {
		borderRadius: 10,
		width: 250,
		height: 50,
		padding: 10,
		margin: 10,
		borderWidth: 2,
		borderColor: 'gray',
		justifyContent: 'center',
		alignItems: 'center',
	},
});

export default VideoCallScreen;
