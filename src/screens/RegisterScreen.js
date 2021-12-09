import React, { useContext } from "react";
import {
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	Image,
	TextInput,
} from "react-native";
import ScreenContainer from "../screens/ScreenContainer";
import { AuthContext } from "../constants/context";

const RegisterScreen = () => {
	const { signUp } = useContext(AuthContext);
  const [number, onChangeNumber] = React.useState(null);
  const SignUp = () => {
		console.log("Register Triggered " + String(number));
		navigation.navigate(ROUTES.Verify);
  };

	return (
		<ScreenContainer>
			<View style={styles.containerTop}>
				<Image
					style={styles.Image}
					source={require("../../assets/ic_handshake.png")}
				/>
				<Text style={styles.text}>Register </Text>
				<TextInput
					style={styles.input}
					onChangeText={onChangeNumber}
					value={number}
					placeholder="Name"
				/>
				<TextInput
					style={styles.input}
					onChangeText={onChangeNumber}
					value={number}
					placeholder="Age"
					keyboardType="numeric"
				/>
				<TextInput
					style={styles.input}
					onChangeText={onChangeNumber}
					value={number}
					placeholder="Gender"
					keyboardType="numeric"
				/>
				<TextInput
					style={styles.input}
					onChangeText={onChangeNumber}
					value={number}
					placeholder="Phone"
					keyboardType="numeric"
				/>
				{/* {console.log(number)} */}
			</View>
			<View style={styles.containerBottom}>
				<Text style={styles.lightText}>Have an Accont?</Text>
				<TouchableOpacity
					onPress={() => navigation.navigate(ROUTES.Register)}
					style={styles.SignupButton}
				>
					<Text style={styles.LoginText}>SignIn</Text>
				</TouchableOpacity>
				<TouchableOpacity onPress={SignUp} style={styles.button}>
					<Text style={styles.buttonText}>Register</Text>
				</TouchableOpacity>
			</View>
		</ScreenContainer>
	);
};

export default RegisterScreen;
const styles = StyleSheet.create({
	containerTop: {
		flex: 1.5,
		backgroundColor: COLORS.GREEN,
		// zIndex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	containerBottom: {
		flex: 1,
		backgroundColor: COLORS.WHITE,
		alignItems: "center",
		justifyContent: "center",
		// borderColor: "#4655ff",
		// borderWidth: 10,
	},
	textLight: {
		color: COLORS.GREY,
		fontSize: 15,
	},
	text: {
		fontWeight: "bold",
		color: COLORS.WHITE,
		fontSize: 25,
		bottom: "10%",
	},
	LoginText: {
		color: COLORS.GREEN,
		fontSize: 18,
	},
	SignupButton: {
		fontWeight: "bold",
		color: COLORS.GREEN,
		fontSize: 25,
	},
	Image: {
		width: 80,
		height: 80,
		bottom: "15%",
	},
	input: {
		width: "80%",
		height: "10%",
		borderRadius: 100,
		backgroundColor: COLORS.WHITE,
		top: "10%",
    margin: 10,
		textAlign: "center",
	},
	button: {
		backgroundColor: "grey",
		borderRadius: 30,
		width: "75%",
		height: 50,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: COLORS.GREEN,
		top: "20%",
	},
	buttonText: {
		fontSize: 25,
		color: COLORS.WHITE,
	},
	timeText: {
		color: "grey",
		fontSize: 20,
		color: COLORS.GREEN,
		bottom: "20%",
	},
	lightText: {
		color: COLORS.TEXT_BODY,
		fontSize: 20,
		bottom: "20%",
		justifyContent: "center",
		alignItems: "center",
	},
	textHead: {
		fontSize: 25,
		color: COLORS.WHITE,
		justifyContent: "center",
		alignItems: "center",
		textAlign: "center",
		paddingTop: 15,
	},
	textInfo: {
		width: "75%",
		fontSize: 18,
		color: COLORS.WHITE,
		textAlign: "center",
		paddingTop: 15,
	},
});
