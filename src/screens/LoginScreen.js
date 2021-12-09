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
import COLORS from "../constants/colors";
import ROUTES from '../constants/routes';

const LoginScreen = ({ navigation }) => {
	const { signIn } = useContext(AuthContext);
	const [number, onChangeNumber] = React.useState(null);
	const login = () => {
		console.log("Loggin Triggered "+String(number));
		navigation.navigate(ROUTES.Verify);
	};
	const signup = () => {
		console.log("SignUp Triggered");
	};
	return (
		<ScreenContainer>
			<View style={styles.containerTop}>
				<Image
					style={styles.Image}
					source={require("../../assets/ic_handshake.png")}
				/>
				<Text style={styles.text}>Speak Up </Text>
				<TextInput
					style={styles.input}
					onChangeText={onChangeNumber}
					value={number}
					placeholder="Phone"
					keyboardType="numeric"
				/>
				{/* {console.log(number)} */}
			</View>
			<TouchableOpacity
				onPress={() => login()}
				style={styles.LoginButton}
			>
				<Text style={styles.LoginText}>Login</Text>
			</TouchableOpacity>
			<View style={styles.containerBottom}>
				<Text style={styles.textLight}>Don't have an account?</Text>
				<TouchableOpacity
					onPress={() => navigation.navigate(ROUTES.Register)}
					style={styles.SignupButton}
				>
					<Text style={styles.LoginText}>SignUp</Text>
				</TouchableOpacity>
			</View>
		</ScreenContainer>
	);
};

export default LoginScreen;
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
	LoginButton: {
		backgroundColor: COLORS.WHITE,
		borderColor: COLORS.GREEN,
		borderWidth: 3,
		width: 125,
		height: 125,
		borderRadius: 125,
		position: "absolute",
		alignItems: "center",
		justifyContent: "center",
		zIndex: 100,
		flex: 1,
		right:"35%",
		top: "51%",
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
		textAlign: "center",
	},
});
