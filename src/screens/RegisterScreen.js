import { useRef, useState, useContext } from 'react';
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
import { Dimensions } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { auth, firebaseConfig } from '../constants/firebase';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const RegisterScreen = ({ navigation }) => {
	const [name, onChangeName] = useState(null);
	const [age, onChangeAge] = useState(null);
	const [gender, onChangeGender] = useState(null);
	const [number, onChangeNumber] = useState(null);
	const [countrycode, onChangeCountryCode] = useState('+91');
	const { setConfirm } = useContext(AuthContext);
	const recaptchaVerifier = useRef(null);

	const validatePhoneNumber = (phno) => {
		var regexp = /^\+[0-9]?()[0-9](\s|\S)(\d[0-9]{8,16})$/;
		return regexp.test(phno);
	};
	const SignUp = () => {
		console.log(
			`Registration Triggered- Name:${name}, Age:${age}, Gender:${gender}, Nunber:${countrycode + number}`
		);

		if (validatePhoneNumber(countrycode + number)) {
			auth.signInWithPhoneNumber(countrycode + number, recaptchaVerifier.current)
				.then((confirmResult) => {
					// console.log(confirmResult);
					setConfirm(confirmResult);
					navigation.navigate(ROUTES.Verify, {
						Name: name,
						Age: age,
						Gender: gender,
						Phno: countrycode + number,
					});
				})
				.catch((error) => {
					alert(error.message);
					console.log(error);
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
					<Image style={styles.Image} source={require('../../assets/ic_handshake.png')} />
					<Text style={styles.text}>Register </Text>
					<TextInput style={styles.input} onChangeText={onChangeName} value={name} placeholder="Name" />
					<TextInput
						style={styles.input}
						onChangeText={onChangeAge}
						value={age}
						placeholder="Age"
						keyboardType="numeric"
					/>
					{/* <ModalDropdown
						options={['Female', 'Male  ']}
						defaultValue="Gender"
						onSelect={onChangeGender}
						style={styles.input}
						textStyle={styles.itemtext}
						itemStyle={styles.item}
						dropdownStyle={styles.dropdownContainer}
						dropdownTextStyle={styles.item}
					/> */}
					<Dropdown
						style={styles.input}
						placeholderStyle={styles.item}
						selectedTextStyle={styles.selectedTextStyle}
						containerStyle={styles.dropdown}
						data={[
							{ label: 'Male', value: 'Male' },
							{ label: 'Female', value: 'Female' },
						]}
						maxHeight={100}
						labelField="label"
						valueField="value"
						placeholder="Gender"
						value={gender}
						onChange={(item) => {
							onChangeGender(item.value);
						}}
					/>
					<View style={styles.inputview}>
						<TextInput
							style={styles.inputCountry}
							onChangeText={onChangeCountryCode}
							value={countrycode}
							placeholder="Country Code"
							keyboardType="phone-pad"
						/>
						<TextInput
							style={styles.inputNumber}
							onChangeText={onChangeNumber}
							value={number}
							placeholder="Phone"
							keyboardType="phone-pad"
							maxLength={10}
						/>
					</View>
					{/* {console.log(number)} */}
				</View>
				<View style={styles.containerBottom}>
					<Text style={styles.lightText}>Have an Accont?</Text>
					<TouchableOpacity onPress={() => navigation.navigate(ROUTES.Login)} style={styles.SignupButton}>
						<Text style={styles.LoginText}>SignIn</Text>
					</TouchableOpacity>
					<TouchableOpacity onPress={SignUp} style={styles.button}>
						<FirebaseRecaptchaVerifierModal ref={recaptchaVerifier} firebaseConfig={firebaseConfig} />
						<Text style={styles.buttonText}>Register</Text>
					</TouchableOpacity>
				</View>
			</KeyboardAvoidingView>
		</ScreenContainer>
	);
};

export default RegisterScreen;
const styles = StyleSheet.create({
	containerTop: {
		// flex: 1.5,
		backgroundColor: COLORS.GREEN,
		// zIndex: 1,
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
	},
	textLight: {
		color: COLORS.GREY,
		fontSize: 15,
	},
	text: {
		fontWeight: 'bold',
		color: COLORS.WHITE,
		fontSize: 25,
		marginTop: 10,
		marginBottom: 60,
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
	Image: {
		width: 80,
		height: 80,
	},
	inputCountry: {
		width: '20%',
		borderBottomLeftRadius: 50,
		borderTopLeftRadius: 50,
		backgroundColor: COLORS.WHITE,
		textAlign: 'center',
		borderRightColor: COLORS.TEXT_BODY,
		borderRightWidth: 0.2,
		fontSize: 16,
	},
	inputNumber: {
		width: '80%',
		borderTopRightRadius: 50,
		borderBottomRightRadius: 50,
		backgroundColor: COLORS.WHITE,
		textAlign: 'center',
		fontSize: 16,
	},
	input: {
		width: '80%',
		height: '10%',
		borderRadius: 100,
		backgroundColor: COLORS.WHITE,
		marginTop: 10,
		marginBottom: 10,
		textAlign: 'center',
		alignItems: 'center',
		justifyContent: 'center',
		fontSize: 16,
	},
	inputview: {
		flexDirection: 'row',
		width: '80%',
		height: '10%',
		marginTop: 10,
		marginBottom: 10,
	},
	dropdown: {
		borderRadius: 10,
		backgroundColor: COLORS.WHITE,
		fontSize: 16,
		padding: 5
	},
	selectedTextStyle: {
		color: 'black',
		textAlign: 'center',
		alignItems: 'center',
		justifyContent: 'center',
		fontSize: 16,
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
		justifyContent: 'center',
		alignItems: 'center',
	},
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
	item: {
		fontSize: 15,
		color: COLORS.TEXT_BODY,
		textAlign: 'center',
		width: windowWidth * 0.5,
	},
	itemtext: {
		color: 'black',
		fontSize: 15,
	},
});
