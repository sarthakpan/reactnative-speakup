import React, { useState } from "react";
import {
	StyleSheet,
	Text,
	View,
	Image,
	ToastAndroid,
	TextInput,
	TouchableOpacity,
} from "react-native";
import ScreenContainer from "../screens/ScreenContainer";
import COLORS from "../constants/colors";
import ROUTES from "../constants/routes";
import OTPInputView from "@twotalltotems/react-native-otp-input";

const VerifyMobileNumber = ({ navigation }) => {
	const [clearInput, setclearInput] = useState(false);
	const [code, setCode] = useState();

	const buttonClickedHandler = () => {
		console.log("Resend OTP");
	};

	const validtateOTP = async (code) => {
		console.log(`OTP: ${code}`);
		if (code == "000000") {
			// navigation.navigate("RootStack");
      console.log("Navigate to Dashboard");
		} else {
			ToastAndroid.show("Invalid OTP", ToastAndroid.SHORT);
			setCode("");
			setclearInput(true);
		}
	};

	return (
		<ScreenContainer>
			<View style={styles.containerTop}>
				<Image
					source={require("../../assets/ic_handshake.png")}
					style={styles.Image}
				/>
				<Text style={styles.textHead}>VERIFY MOBILE NUMBER</Text>
				<Text style={styles.textInfo}>
					OTP has been sent to you on your mobile number. Please enter
					it below.
				</Text>
				<OTPInputView
					code={code}
					onCodeChanged={(code) => {
						setCode(code);
						setclearInput(false);
					}}
					clearInputs={clearInput}
					onCodeFilled={(code) => validtateOTP(code)}
					style={{ width: "80%", height: 200 }}
					pinCount={6}
					autoFocusOnLoad
					// secureTextEntry
					codeInputFieldStyle={styles.underlineStyleBase}
					codeInputHighlightStyle={styles.underlineStyleHighLighted}
				/>
			</View>
			<View style={styles.containerBottom}>
				<Text style={styles.lightText}>Remaining Time</Text>
				<Text style={styles.timeText}>00:00</Text>
				<TouchableOpacity
					onPress={buttonClickedHandler}
					style={styles.button}
				>
					<Text style={styles.buttonText}>Resend OTP</Text>
				</TouchableOpacity>
			</View>
		</ScreenContainer>
	);
};

export default VerifyMobileNumber;

const styles = StyleSheet.create({
	containerTop: {
		flex: 1.5,
		backgroundColor: COLORS.GREEN,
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
	Image: { width: 80, height: 80, marginTop: "15%" },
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
	underlineStyleBase: {
		width: 30,
		height: 45,
		borderWidth: 0,
		borderBottomWidth: 3,
		fontSize: 35,
		fontWeight: "bold",
	},

	underlineStyleHighLighted: {
		borderColor: COLORS.WHITE,
	},
	secureText: {
		fontSize: 25,
	},
});
