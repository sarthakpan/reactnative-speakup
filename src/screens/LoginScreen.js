import React, { useContext, useRef, useState } from 'react';
import {
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	Image,
	TextInput,
	KeyboardAvoidingView,
	ToastAndroid,
} from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import { AuthContext } from '../constants/context';
import COLORS from '../constants/colors';
import ROUTES from '../constants/routes';
import { Dimensions } from 'react-native';
import { auth, firebaseConfig, store, app } from '../constants/firebase';
import { FirebaseRecaptchaVerifierModal, FirebaseRecaptchaBanner } from 'expo-firebase-recaptcha';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const LoginScreen = ({ navigation }) => {
	const [number, onChangeNumber] = useState(null);
	const [countrycode, onChangeCountryCode] = useState('+91');
	const { setConfirm } = useContext(AuthContext);
	const recaptchaVerifier = useRef(null);
	const attemptInvisibleVerification = true;

	const validatePhoneNumber = (phone) => {
		var regexp = /^\+[0-9]?()[0-9](\s|\S)(\d[0-9]{8,16})$/;
		return regexp.test(phone);
	};
	const login = (phone) => {
		console.log('Loggin Triggered ' + String(phone));
		if (validatePhoneNumber(phone)) {
			store
				.collection('users')
				.where('phone', '==', phone)
				.get()
				.then((res) => {
					if (res.empty) {
						ToastAndroid.show('User Not Registered', ToastAndroid.SHORT);
					} else {
						auth.signInWithPhoneNumber(phone, recaptchaVerifier.current)
							.then((confirmResult) => {
								// console.log(confirmResult);
								setConfirm(confirmResult);
								navigation.navigate(ROUTES.Verify, { Phone: phone });
							})
							.catch((error) => {
								alert(error.message);
								console.log(error);
							});
					}
				});

			// auth.verifyPhoneNumber(phno).then((confirmResult) => {
			// 	console.log(confirmResult);
			// });
		} else {
			ToastAndroid.show('Invalid Phone Number', ToastAndroid.SHORT);
		}
	};

	return (
		<ScreenContainer>
			<KeyboardAvoidingView behavior="padding">
				<View style={styles.containerTop}>
					<Image style={styles.Image} source={require('../../assets/icon.png')} />
					<Text style={styles.text}>Speak Up </Text>
					<View style={styles.inputview}>
						<TextInput
							style={styles.inputCountry}
							onChangeText={onChangeCountryCode}
							value={countrycode}
							placeholder="Country Code"
							keyboardType="phone-pad"
						/>
						<TextInput
							style={styles.input}
							onChangeText={onChangeNumber}
							value={number}
							placeholder="Phone"
							keyboardType="phone-pad"
							maxLength={10}
						/>
					</View>
					{/* {console.log(number)} */}
				</View>
				{/* <View> */}
				<FirebaseRecaptchaVerifierModal
					ref={recaptchaVerifier}
					firebaseConfig={app.options}
					attemptInvisibleVerification={attemptInvisibleVerification}
					androidHardwareAccelerationDisabled={true}
				/>

				<TouchableOpacity onPress={() => login(countrycode + number)} style={styles.LoginButton}>
					<Text style={styles.LoginText}>Login</Text>
				</TouchableOpacity>
				{/* </View> */}

				<View style={styles.containerBottom}>
					<Text style={styles.textLight}>Don't have an account?</Text>
					<TouchableOpacity onPress={() => navigation.navigate(ROUTES.Register)} style={styles.SignupButton}>
						<Text style={styles.LoginText}>SignUp</Text>
					</TouchableOpacity>
				</View>
				{attemptInvisibleVerification && <FirebaseRecaptchaBanner />}
			</KeyboardAvoidingView>
		</ScreenContainer>
	);
};

export default LoginScreen;
const styles = StyleSheet.create({
	containerTop: {
		// flex: 1.5,
		backgroundColor: COLORS.GREEN,
		// zIndex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		// borderColor: "#4655ff",
		// borderWidth: 10,
		height: windowHeight * 0.7,
	},
	containerBottom: {
		// flex: 1,
		backgroundColor: COLORS.WHITE,
		alignItems: 'center',
		justifyContent: 'center',
		// borderColor: "#4655ff",
		// borderWidth: 10,
		height: windowHeight * 0.3,
	},
	textLight: {
		color: COLORS.GREY,
		fontSize: 15,
	},
	text: {
		fontWeight: 'bold',
		color: COLORS.WHITE,
		fontSize: 25,
		bottom: '10%',
	},
	LoginText: {
		color: COLORS.GREEN,
		fontSize: 18,
	},
	SignupButton: {
		fontWeight: 'bold',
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
		position: 'absolute',
		alignItems: 'center',
		justifyContent: 'center',
		zIndex: 100,
		flex: 1,
		right: windowWidth * 0.35,
		top: windowHeight * 0.62,
	},
	Image: {
		width: 80,
		height: 80,
		bottom: '15%',
	},
	inputview: {
		flexDirection: 'row',
		height: '10%',
	},
	inputCountry: {
		width: '20%',
		borderBottomLeftRadius: 50,
		borderTopLeftRadius: 50,
		backgroundColor: COLORS.WHITE,
		textAlign: 'center',
		borderRightColor: COLORS.TEXT_BODY,
		borderRightWidth: 0.2,
	},
	input: {
		width: '70%',
		borderTopRightRadius: 50,
		borderBottomRightRadius: 50,
		backgroundColor: COLORS.WHITE,
		textAlign: 'center',
	},
});
