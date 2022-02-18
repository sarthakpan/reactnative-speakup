import React, { useState, useEffect, useContext, useRef } from 'react';
import { StyleSheet, Text, View, Image, ToastAndroid, TouchableOpacity, KeyboardAvoidingView } from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import COLORS from '../constants/colors';
import ROUTES from '../constants/routes';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { Dimensions } from 'react-native';
import { AuthContext } from '../constants/context';
import { auth, store, firebaseConfig } from '../constants/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const VerifyMobileNumber = ({ route }) => {
	const [clearInput, setclearInput] = useState(false);
	const [code, setCode] = useState();
	const [seconds, setSeconds] = useState('15');
	const [isActive, setIsActive] = useState(true);
	const [isDisabled, setIsDisabled] = useState(true);
	const { setUser, confirm, user, userDetails, setUserDetails, setConfirm } = useContext(AuthContext);
	const recaptchaVerifier = useRef(null);

	function reset() {
		setSeconds('15'); //59
		setIsActive(true);
		setIsDisabled(true);
	}

	useEffect(() => {
		let interval = null;
		let val_sec = Number(seconds);
		if (isActive) {
			if (val_sec == 0) {
				clearInterval(interval);
				setIsActive(false);
				setIsDisabled(false);
			}
			interval = setInterval(() => {
				var s = String(val_sec - 1).length == 1 ? '0' + String(val_sec - 1) : String(val_sec - 1);
				setSeconds((seconds) => s);
			}, 1000);
		}
		return () => clearInterval(interval);
	}, [isActive, seconds]);

	// useEffect(() => {
	// 	if (userDetails != null) {
	// 		console.log('Set UserDetails: ', userDetails == null);
	// 		// console.log('User: ', user != null);
	// 		console.log(JSON.stringify(userDetails));
	// 		AsyncStorage.setItem('userDetails', JSON.stringify(userDetails));
	// 	}
	// }, [userDetails]);

	const resendOTP = () => {
		// console.log('Resend OTP');
		auth.signInWithPhoneNumber(route.params.Phone, recaptchaVerifier.current).then((confirmResult) => {
			setConfirm(confirmResult);
		});
		// console.log(confirm);
		ToastAndroid.show('OTP Sent', ToastAndroid.SHORT);
		setclearInput(true);
		reset();
	};

	const validtateOTP = async (code) => {
		// console.log(`OTP: ${code}`);
		// console.log(confirm);

		confirm
			.confirm(code)
			.then((user) => {
				setUser(user);
				// AsyncStorage.setItem('userData', JSON.stringify(user));
				SecureStore.setItemAsync('userData', JSON.stringify(user));
				store
					.collection('users')
					.doc(user.user.uid)
					.get()
					.then((res) => {
						// console.log(res.data(), res.exists);
						if (res.exists) {
							// store
							// 	.collection('users')
							// 	.where('number', '==', user.user.phoneNumber)
							// 	.get()
							// 	.then((querySnapshot) => {
							// 		// console.log('Total users: ', querySnapshot.size);

							// 		querySnapshot.forEach((documentSnapshot) => {
							// 			setUserDetails(documentSnapshot.data());
							// 			console.log('User ID: ', documentSnapshot.id, documentSnapshot.data());
							// 		});
							// 	})
							// 	.catch((err) => {
							// 		console.log('error\n' + err);
							// 	});
							// AsyncStorage.setItem('userDetails', JSON.stringify(res.data()));
							const temp = res.data();
							delete temp.appointment;
							SecureStore.setItemAsync('userDetails', JSON.stringify(temp));
							setUserDetails(temp);
							// console.log('User Already Exists');
						} else {
							// console.log(route.params);
							store
								.collection('users')
								.doc(user.user.uid)
								.set({
									name: route.params.Name,
									age: route.params.Age,
									gender: route.params.Gender == 1 ? 'Male' : 'Female',
									phone: route.params.Phone,
								});
							// AsyncStorage.setItem(
							// 	'userDetails',
							// 	JSON.stringify({
							// 		name: route.params.Name,
							// 		age: route.params.Age,
							// 		gender: route.params.Gender == 1 ? 'Male' : 'Female',
							// 		phone: route.params.Phone,
							// 	})
							// );
							SecureStore.setItemAsync(
								'userDetails',
								JSON.stringify({
									name: route.params.Name,
									age: route.params.Age,
									gender: route.params.Gender == 1 ? 'Male' : 'Female',
									phone: route.params.Phone,
								})
							);
							setUserDetails({
								name: route.params.Name,
								age: route.params.Age,
								gender: route.params.Gender == 1 ? 'Male' : 'Female',
								phone: route.params.Phone,
							});
							// console.log('New User Added');
						}
						// setTimeout(() => {
						// 	if (userDetails != null) {
						// 	console.log('Set UserDetails: ', userDetails == null);
						// 	// console.log('User: ', user != null);
						// 	console.log(JSON.stringify(userDetails));
						// 	AsyncStorage.setItem('userDetails', JSON.stringify(userDetails));
						// }
						// }, 1000);
					})
					.catch((error) => {
						console.log(error);
					});
				ToastAndroid.show('Validated', ToastAndroid.SHORT);
				// console.log('Navigate to Dashboard');
				// console.log('User Details from OTP Page ', JSON.stringify(user));
			})
			.catch((error) => {
				ToastAndroid.show('Invalid OTP', ToastAndroid.SHORT);
				console.log(error);
			});
	};

	return (
		<ScreenContainer>
			<KeyboardAvoidingView behavior="padding">
				<View style={styles.containerTop}>
					<FirebaseRecaptchaVerifierModal ref={recaptchaVerifier} firebaseConfig={firebaseConfig} />
					<Image source={require('../../assets/icon.png')} style={styles.Image} />
					<Text style={styles.textHead}>VERIFY MOBILE NUMBER</Text>
					<Text style={styles.textInfo}>
						OTP has been sent to you on your mobile number. Please enter it below.
					</Text>
					<OTPInputView
						code={code}
						onCodeChanged={(code) => {
							setCode(code);
							setclearInput(false);
						}}
						clearInputs={clearInput}
						onCodeFilled={(code) => validtateOTP(code)}
						style={{ width: '80%', height: 200 }}
						pinCount={6}
						autoFocusOnLoad
						secureTextEntry
						codeInputFieldStyle={styles.underlineStyleBase}
						codeInputHighlightStyle={styles.underlineStyleHighLighted}
					/>
				</View>
				<View style={styles.containerBottom}>
					<Text style={styles.lightText}>Remaining Time</Text>
					<Text style={styles.timeText}>00:{seconds}</Text>
					<TouchableOpacity
						onPress={resendOTP}
						style={isDisabled ? styles.buttonDisabled : styles.button}
						disabled={isDisabled}
					>
						<Text style={styles.buttonText}>Resend OTP</Text>
					</TouchableOpacity>
				</View>
			</KeyboardAvoidingView>
		</ScreenContainer>
	);
};

export default VerifyMobileNumber;

const styles = StyleSheet.create({
	containerTop: {
		// flex: 1.5,
		backgroundColor: COLORS.GREEN,
		alignItems: 'center',
		justifyContent: 'center',
		height: windowHeight * 0.7,
	},
	containerBottom: {
		// flex: 1,
		backgroundColor: COLORS.WHITE,
		alignItems: 'center',
		justifyContent: 'center',
		height: windowHeight * 0.3,
		// borderColor: "#4655ff",
		// borderWidth: 10,
	},
	button: {
		backgroundColor: 'grey',
		borderRadius: 30,
		width: '75%',
		height: 50,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: COLORS.GREEN,
		top: windowHeight * 0.05,
	},
	buttonDisabled: {
		backgroundColor: 'grey',
		borderRadius: 30,
		width: '75%',
		height: 50,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: COLORS.GREY,
		top: windowHeight * 0.05,
	},
	buttonText: {
		fontSize: 25,
		color: COLORS.WHITE,
	},
	timeText: {
		color: 'grey',
		fontSize: 20,
		color: COLORS.GREEN,
		// bottom: "20%",
	},
	lightText: {
		color: COLORS.TEXT_BODY,
		fontSize: 20,
		// bottom: "20%",
		justifyContent: 'center',
		alignItems: 'center',
	},
	Image: { width: 80, height: 80, marginTop: '15%' },
	textHead: {
		fontSize: 25,
		color: COLORS.WHITE,
		justifyContent: 'center',
		alignItems: 'center',
		textAlign: 'center',
		paddingTop: 15,
	},
	textInfo: {
		width: '75%',
		fontSize: 18,
		color: COLORS.WHITE,
		textAlign: 'center',
		paddingTop: 15,
	},
	underlineStyleBase: {
		width: 30,
		height: 45,
		borderWidth: 0,
		borderBottomWidth: 3,
		fontSize: 35,
		fontWeight: 'bold',
	},

	underlineStyleHighLighted: {
		borderColor: COLORS.WHITE,
	},
	secureText: {
		fontSize: 25,
	},
});
