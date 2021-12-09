import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native'
import { color } from 'react-native-reanimated';
import COLORS from "../constants/colors";
const SplashScreen = () => {
  return (
		<View style={styles.container}>
			<Image
				style={styles.Thumbnail}
				source={require("../../assets/ic_handshake.png")}
			/>
			<Text style={styles.Text}>Speak Up </Text>
			<Text style={styles.TextBottom}>Initiated by BRG</Text>
		</View>
  );
}

export default SplashScreen

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.GREEN,
		alignItems: "center",
		justifyContent: "center",
	},
	Thumbnail: {
		width: 150,
		height: 150,
	},
	Text: {
		fontWeight: "bold",
		color: COLORS.WHITE,
		fontSize: 30,
		marginTop: 35,
	},
	TextBottom: {
		color: COLORS.WHITE,
		fontSize: 18,
		position: "absolute",
		bottom: 40
  }
});
