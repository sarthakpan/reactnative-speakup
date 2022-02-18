import React from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';

const ScreenContainer = ({ children }) => (
	<View style={styles.container}>
		<StatusBar barStyle="dark-content" hidden={false} translucent={true} />
		{children}
	</View>
);

export default ScreenContainer;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		// backgroundColor: 'white',
		// backgroundColor: "#848688"
	},
});
