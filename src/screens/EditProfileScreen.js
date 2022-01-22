import React, { useContext, useState } from 'react';
import {
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	Image,
	ImageBackground,
	TextInput,
	KeyboardAvoidingView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import COLORS from '../constants/colors';
import { store } from '../constants/firebase';
// import BottomSheet from "reanimated-bottom-sheet";
// import Animated from "react-native-reanimated";

// import ImagePicker from "react-native-image-crop-picker";
import ScreenContainer from './ScreenContainer';
import { AuthContext } from '../constants/context';
import { Dimensions } from 'react-native';
import ModalDropdown from 'react-native-modal-dropdown';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const EditProfileScreen = ({ navigation }) => {
	const { user, userDetails, setUserDetails } = useContext(AuthContext);
	const [name, onChangeName] = useState(userDetails.name);
	const [age, onChangeAge] = useState(userDetails.age);
	const [gender, onChangeGender] = useState(userDetails.gender);
	const [number, onChangeNumber] = useState(userDetails.number);
	const [email, onChangeEmail] = useState(userDetails.email);
	const [country, onChangeCountry] = useState(userDetails.country);
	const [city, onChangeCity] = useState(userDetails.city);
	const [isActive, onChangeIsActive] = useState(false);
	const activateSubmit = () =>{
		onChangeIsActive(true);
	}

	const Submit = () => {
		console.log(name, age, gender, number, email, country);
		store.collection('users').doc(user.user.uid).update({
			name: name,
			age: age,
			gender: gender,
			number: number,
			email: email,
			country: country,
			city: city,
		});
		setUserDetails({
			name,
			age,
			gender,
			number,
			email,
			country,
			city,
		});
		navigation.navigate(ROUTES.Profile);
	};
	// const takePhotoFromCamera = () => {
	// 	ImagePicker.openCamera({
	// 		compressImageMaxWidth: 300,
	// 		compressImageMaxHeight: 300,
	// 		cropping: true,
	// 		compressImageQuality: 0.7,
	// 	}).then((image) => {
	// 		console.log(image);
	// 		setImage(image.path);
	// 		bs.current.snapTo(1);
	// 	});
	// };

	// const choosePhotoFromLibrary = () => {
	// 	ImagePicker.openPicker({
	// 		width: 300,
	// 		height: 300,
	// 		cropping: true,
	// 		compressImageQuality: 0.7,
	// 	}).then((image) => {
	// 		console.log(image);
	// 		setImage(image.path);
	// 		bs.current.snapTo(1);
	// 	});
	// };
	// renderInner = () => (
	// 	<View style={styles.panel}>
	// 		<View style={{ alignItems: "center" }}>
	// 			<Text style={styles.panelTitle}>Upload Photo</Text>
	// 			<Text style={styles.panelSubtitle}>
	// 				Choose Your Profile Picture
	// 			</Text>
	// 		</View>
	// 		<TouchableOpacity
	// 			style={styles.panelButton}
	// 			onPress={takePhotoFromCamera}
	// 		>
	// 			<Text style={styles.panelButtonTitle}>Take Photo</Text>
	// 		</TouchableOpacity>
	// 		<TouchableOpacity
	// 			style={styles.panelButton}
	// 			onPress={choosePhotoFromLibrary}
	// 		>
	// 			<Text style={styles.panelButtonTitle}>Choose From Library</Text>
	// 		</TouchableOpacity>
	// 		<TouchableOpacity
	// 			style={styles.panelButton}
	// 			onPress={() => bs.current.snapTo(1)}
	// 		>
	// 			<Text style={styles.panelButtonTitle}>Cancel</Text>
	// 		</TouchableOpacity>
	// 	</View>
	// );

	return (
		<KeyboardAvoidingView behavior="position">
			<View style={styles.container}>
				<View style={{ alignItems: 'center' }}>
					<TouchableOpacity
						onPress={() => {
							console.log('Here');
						}}
					>
						<View
							style={{
								height: 100,
								width: 100,
								borderRadius: 15,
								justifyContent: 'center',
								alignItems: 'center',
							}}
						>
							{/* <ImageBackground
								source={{
									uri: image,
								}}
								style={{ height: 100, width: 100 }}
								imageStyle={{ borderRadius: 15 }}
							>
								<View
									style={{
										flex: 1,
										justifyContent: "center",
										alignItems: "center",
									}}
								>
									<Icon
										name="camera"
										size={35}
										color="#fff"
										style={{
											opacity: 0.7,
											alignItems: "center",
											justifyContent: "center",
											borderWidth: 1,
											borderColor: "#fff",
											borderRadius: 10,
										}}
									/>
								</View>
							</ImageBackground> */}
						</View>
					</TouchableOpacity>
				</View>

				<View style={styles.action}>
					<FontAwesome name="user-o" color={'black'} size={20} />
					<TextInput
						placeholder="Name"
						placeholderTextColor="#666666"
						autoCorrect={false}
						onChangeText={onChangeName}
						onChange={activateSubmit}
						value={name}
						style={[
							styles.textInput,
							{
								color: 'black',
							},
						]}
					/>
				</View>
				<View style={styles.action}>
					<FontAwesome name="calendar-check-o" color={'black'} size={20} />
					<TextInput
						placeholder="Age"
						placeholderTextColor="#666666"
						autoCorrect={false}
						onChangeText={onChangeAge}
						value={userDetails.age}
						style={[
							styles.textInput,
							{
								color: 'black',
							},
						]}
					/>
				</View>
				<View style={styles.action}>
					<FontAwesome name="venus-mars" color={'black'} size={20} />
					<TextInput
						placeholder="Gender"
						placeholderTextColor="#666666"
						autoCorrect={false}
						onChangeText={onChangeGender}
						value={userDetails.gender}
						style={[
							styles.textInput,
							{
								color: 'black',
							},
						]}
					/>
				</View>
				<View style={styles.action}>
					<Feather name="phone" color={'black'} size={20} />
					<TextInput
						placeholder="Phone"
						placeholderTextColor="#666666"
						keyboardType="number-pad"
						autoCorrect={false}
						onChangeText={onChangeNumber}
						value={userDetails.number}
						style={[
							styles.textInput,
							{
								color: 'black',
							},
						]}
					/>
				</View>
				<View style={styles.action}>
					<FontAwesome name="envelope-o" color={'black'} size={20} />
					<TextInput
						placeholder="Email"
						placeholderTextColor="#666666"
						keyboardType="email-address"
						autoCorrect={false}
						onChangeText={onChangeEmail}
						value={userDetails.email}
						style={[
							styles.textInput,
							{
								color: 'black',
							},
						]}
					/>
				</View>
				<View style={styles.action}>
					<FontAwesome name="globe" color={'black'} size={20} />
					<TextInput
						placeholder="Country"
						placeholderTextColor="#666666"
						autoCorrect={false}
						onChangeText={onChangeCountry}
						value={userDetails.country}
						style={[
							styles.textInput,
							{
								color: 'black',
							},
						]}
					/>
				</View>
				<View style={styles.action}>
					<Icon name="map-marker-outline" color={'black'} size={20} />
					<TextInput
						placeholder="City"
						placeholderTextColor="#666666"
						autoCorrect={false}
						onChangeText={onChangeCity}
						value={userDetails.city}
						style={[
							styles.textInput,
							{
								color: 'black',
							},
						]}
					/>
				</View>

				<TouchableOpacity style={styles.commandButton} onPress={Submit} disabled={isActive}>
					<Text style={styles.panelButtonTitle}>Submit</Text>
				</TouchableOpacity>
			</View>
		</KeyboardAvoidingView>
	);
};

export default EditProfileScreen;
// const styles = StyleSheet.create({

// 	textLight: {
// 		color: "black",
// 		fontSize: 15,
// 	},
// 	text: {
// 		fontWeight: "bold",
// 		color: "black"E,
// 		fontSize: 25,
// 		marginTop: 10,
// 		marginBottom: 60,
// 	},
// 	LoginText: {
// 		color: "black"N,
// 		fontSize: 18,
// 	},
// 	SignupButton: {
// 		fontWeight: "bold",
// 		color: "black"N,
// 		fontSize: 25,
// 	},
// 	Image: {
// 		width: 80,
// 		height: 80,
// 	},
// 	input: {
// 		width: "80%",
// 		height: "10%",
// 		borderRadius: 100,
// 		backgroundColor: "black"E,
// 		marginTop: 10,
// 		marginBottom: 10,
// 		textAlign: "center",
// 		alignItems: "center",
// 		justifyContent: "center",
// 	},
// 	button: {
// 		backgroundColor: "grey",
// 		borderRadius: 30,
// 		width: "75%",
// 		height: 50,
// 		justifyContent: "center",
// 		alignItems: "center",
// 		backgroundColor: "black"N,
// 		top: windowHeight * 0.05,
// 	},
// 	buttonText: {
// 		fontSize: 25,
// 		color: "black"E,
// 	},
// 	timeText: {
// 		color: "grey",
// 		fontSize: 20,
// 		color: "black"N,
// 		// bottom: "20%",
// 	},
// 	lightText: {
// 		color: "black"_BODY,
// 		fontSize: 20,
// 		justifyContent: "center",
// 		alignItems: "center",
// 	},
// 	textHead: {
// 		fontSize: 25,
// 		color: "black"E,
// 		justifyContent: "center",
// 		alignItems: "center",
// 		textAlign: "center",
// 		paddingTop: 15,
// 	},
// 	textInfo: {
// 		width: "75%",
// 		fontSize: 18,
// 		color: "black"E,
// 		textAlign: "center",
// 		paddingTop: 15,
// 	},
// 	dropdownContainer: {
// 		height: 100,
// 		// width: windowWidth * 0.7,
// 		alignItems: "center",
// 		justifyContent: "center",
// 		position: "absolute",
// 		marginLeft: -(windowWidth * 0.2),
// 	},
// 	item: {
// 		fontSize: 15,
// 		color: "black"_BODY,
// 		textAlign: "center",
// 		width: windowWidth * 0.5,
// 	},
// 	itemtext: {
// 		color: "black",
// 		fontSize: 15,
// 	},
// });
const styles = StyleSheet.create({
	container: {
		margin: '10%',
	},
	commandButton: {
		padding: 15,
		borderRadius: 10,
		backgroundColor: COLORS.GREEN,
		alignItems: 'center',
		marginTop: 10,
	},
	panel: {
		padding: 20,
		backgroundColor: '#FFFFFF',
		paddingTop: 20,
		// borderTopLeftRadius: 20,
		// borderTopRightRadius: 20,
		// shadowColor: '#000000',
		// shadowOffset: {width: 0, height: 0},
		// shadowRadius: 5,
		// shadowOpacity: 0.4,
	},
	header: {
		backgroundColor: '#FFFFFF',
		shadowColor: '#333333',
		shadowOffset: { width: -1, height: -3 },
		shadowRadius: 2,
		shadowOpacity: 0.4,
		// elevation: 5,
		paddingTop: 20,
		borderTopLeftRadius: 20,
		borderTopRightRadius: 20,
	},
	panelHeader: {
		alignItems: 'center',
	},
	panelHandle: {
		width: 40,
		height: 8,
		borderRadius: 4,
		backgroundColor: '#00000040',
		marginBottom: 10,
	},
	panelTitle: {
		fontSize: 27,
		height: 35,
	},
	panelSubtitle: {
		fontSize: 14,
		color: 'gray',
		height: 30,
		marginBottom: 10,
	},
	panelButton: {
		padding: 13,
		borderRadius: 10,
		backgroundColor: '#FF6347',
		alignItems: 'center',
		marginVertical: 7,
	},
	panelButtonTitle: {
		fontSize: 17,
		fontWeight: 'bold',
		color: 'white',
		width: 80,
	},
	action: {
		flexDirection: 'row',
		marginTop: 10,
		marginBottom: 10,
		borderBottomWidth: 1,
		borderBottomColor: '#f2f2f2',
		paddingBottom: 5,
	},
	actionError: {
		flexDirection: 'row',
		marginTop: 10,
		borderBottomWidth: 1,
		borderBottomColor: '#FF0000',
		paddingBottom: 5,
	},
	textInput: {
		flex: 1,
		marginTop: Platform.OS === 'ios' ? 0 : -12,
		paddingLeft: 20,
		marginLeft: 20,
		color: '#05375a',
		borderRadius: 100,
		backgroundColor: COLORS.WHITE,
		height: 40,
	},
});
