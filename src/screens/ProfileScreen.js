import React, { useContext, useState } from 'react';
import { ScrollView, Switch, StyleSheet, Text, View, ToastAndroid } from 'react-native';
import { Avatar, ListItem } from 'react-native-elements';
import { AuthContext } from '../constants/context';
import { auth } from '../constants/firebase';
import { Dimensions } from 'react-native';
import { Icon } from 'react-native-elements';
import ScreenContainer from '../screens/ScreenContainer';
import COLORS from '../constants/colors';
import ROUTES from '../constants/routes';
import * as FileSystem from 'expo-file-system';
import { store } from '../constants/firebase';
import { download } from '../constants/headless';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const ProfileScreen = ({ navigation }) => {
	const { user, userDetails, setUser, setUserDetails, setLoggedin } = useContext(AuthContext);

	// console.log(userDetails);
	// console.log(user.user.uid);
	// if(userDetails==null)
	// {
	// 	store
	// 		.collection('users')
	// 		.doc(user.user.uid)
	// 		.get()
	// 		.then((res) => {
	// 			console.log(res.data());
	// 			setUserDetails(res.data());
	// 		})
	// 		.catch((err) => {
	// 			console.log('error\n' + err);
	// 		});
	// 		console.log("inside"+userDetails);
	// }

	// const data = store.collection('users').get();
	// const data = store
	// 	.collection('users')
	// 	.get()
	// 	.then((querySnapshot) => {
	// 		console.log('Total users: ', querySnapshot.size);

	// 		querySnapshot.forEach((documentSnapshot) => {
	// 			console.log('User ID: ', documentSnapshot.id, documentSnapshot.data());
	// 		});
	// 	});

	// console.log(userDetails);
	const [allowNotification, setAllowNotification] = useState(true);
	const NotificationSwitch = () => {
		setAllowNotification((allowNotification) => !allowNotification);
		console.log('Notification Status Changed!');
	};
	const clearStorage = () => {
		FileSystem.deleteAsync(FileSystem.cacheDirectory + 'test.mp4');
		console.log('Storage cleared!');
		ToastAndroid.show('Storage cleared!', ToastAndroid.SHORT);
		download();
	};
	const SignOut = () =>
		auth.signOut().then(() => {
			console.log('User signed out!');

			// AsyncStorage.removeItem('userData');
			// AsyncStorage.removeItem('userDetails');
			SecureStore.deleteItemAsync('userData');
			SecureStore.deleteItemAsync('userDetails');

			setLoggedin(false);
			setUserDetails(null);
			// setUser(null);
		});

	const addDept = () => {
		store
			.collection('departments')
			.doc('Voice Problem')
			// .collection('doctors')
			.set({
				doctor: [store.doc('doctors/cR35Z4prfZrTxMSQ6gMi')],
				tasks: [
					{
						index: '1',
						doctor_name: 'General',
						duration: '4 mins',
						details: 'Excersise',
						status: 'In Progress',
						Title: 'Task1: General',
						Url: 'big_buck_bunny.mp4',
						Instructions:
							'General Awareness\n\t1.\tTry to understand & avoid consciously Vocal Abuse, Vocal Misuse & Vocal Overuse\n\t\tA.\tVocal Abuse – Shouting, coughing (Habit), smoking & constant clearing of throat etc.\n\t\tB.\tVocal Misuse – Speaking too loudly &/at an abnormally high or low pitch.\n\t\tC.\tVocal Overuse – Prolonged period of Speaking &/ consistence of abuse & misuse.\n\t2.\tMedical issues\n\t\tA.\tAcidity if any\n\t\tB.\tThyroid it any\n\t\tC.\tInjury or surgical issue\n\t\tD.\tDryness of mouth\n3.\tBreathing – Anxiety, short breathing may create stress to voice\n\t- Need to be calm during speaking\n4.\tVery fast speaking habit may create voice problem occasionally  \n5.\tIn combination of 2-3 factors, may exaggerate voice problem faster.\n\nActivities\n\t1.\tBreathing Ex practice\n\tDeep Breath  Hold  Exhale calmly\n\t2.\tTry to avoid abuse, misuse & overuse situation.\n\t3.\tTry to correct out Medical issues.\n\t4.\tTake sips of water in between conversation (need to hydrate properly)\n\t5.\tSpeak in slow pace & in short sentence length.\n\t6.\tAvoid excessive speaking (Speech Rest)\n\t7.\tMay use other forms of Communication\n\tLike,\n\t\t• Bell to call someone.\n\t\t• Righting pad / notepad in apps to express needs\n\t\t• Gestures etc.',
						badge_status: 'warning',
						color_id: 'yellow',
						type: 'video',
					},
				],
			});
		console.log('Dept Added');
	};
	const addDoctor = () => {
		store
			// .collection('departments')
			// .doc('General Surgery')
			.collection('doctors')
			.add({
				Name: 'Abhishek Choudhary',
				Degree: 'MBBS',
				Available: {
					Wed: ['12:30', '12:45', '13:00', '13:15'],
					Thu: ['14:30', '14:45', '15:00', '15:15', '15:30', '15:45', '16:00'],
				},
			});
		console.log('Doctor Added');
	};
	const showDoctors = () => {
		store
			.collection('departments')
			// .doc('General Surgery')
			.get()
			.then((res) => {
				res.forEach((dept) => {
					// console.log(dept.id);
					let doc = dept.data();
					doc.doctor.forEach((each) => {
						each.get().then((val) => {
							console.log(dept.id, val.data());
						});
					});
				});
			});
	};
	return (
		<ScreenContainer>
			<ScrollView style={styles.scroll}>
				<ListItem onPress={() => navigation.navigate(ROUTES.EditProfile)}>
					<Avatar
						rounded
						size="large"
						source={user.user.photoURL ? user.user.photoURL : require('../../assets/user.png')}
					/>
					<ListItem.Content>
						<Text style={{ fontSize: 16 }}>
							{userDetails.name ? userDetails.name : user.user.phoneNumber}
						</Text>
						<Text
							style={{
								color: 'gray',
								fontSize: 16,
							}}
						>
							{user.user.phoneNumber}
						</Text>
					</ListItem.Content>
					<ListItem.Chevron />
				</ListItem>
				<InfoText text="Account" />
				<View>
					<ListItem bottomDivider>
						<BaseIcon
							containerStyle={{
								backgroundColor: '#FFADF2',
							}}
							icon={{
								type: 'material',
								name: 'notifications',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Push Notifications</ListItem.Title>
						</ListItem.Content>
						<Switch value={allowNotification} onValueChange={NotificationSwitch} />
					</ListItem>
					<ListItem bottomDivider onPress={clearStorage}>
						<BaseIcon
							containerStyle={{ backgroundColor: '#FAD291' }}
							icon={{
								type: 'font-awesome-5',
								name: 'sd-card',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Clear Storage</ListItem.Title>
						</ListItem.Content>
					</ListItem>
					{/* <ListItem bottomDivider onPress={addDept}>
						<BaseIcon
							containerStyle={{ backgroundColor: '#AA00AA' }}
							icon={{
								type: 'font-awesome-5',
								name: 'plus',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Add Dept</ListItem.Title>
						</ListItem.Content>
					</ListItem> */}
					{/* <ListItem bottomDivider onPress={addDoctor}>
						<BaseIcon
							containerStyle={{ backgroundColor: '#AA00AA' }}
							icon={{
								type: 'font-awesome-5',
								name: 'plus',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Add Doctor</ListItem.Title>
						</ListItem.Content>
						</ListItem> */}
					{/* <ListItem bottomDivider onPress={showDoctors}>
						<BaseIcon
							containerStyle={{ backgroundColor: '#AA00AA' }}
							icon={{
								type: 'font-awesome-5',
								name: 'plus',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Show Doctor</ListItem.Title>
						</ListItem.Content>
					</ListItem> */}
					{/* <ListItem bottomDivider onPress={navigation.navigate(ROUTES.VideoCall)}>
						<BaseIcon
							containerStyle={{ backgroundColor: '#AA00AA' }}
							icon={{
								type: 'font-awesome-5',
								name: 'plus',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Video Call</ListItem.Title>
						</ListItem.Content>
					</ListItem> */}
					<ListItem
						bottomDivider
						onPress={() => {
							console.log('Payments Pressed');
							store
								.collection('users')
								.get()
								.then((querySnapshot) => {
									console.log('Total users: ', querySnapshot.size);

									querySnapshot.forEach((documentSnapshot) => {
										console.log('User ID: ', documentSnapshot.id, documentSnapshot.data());
									});
								})
								.catch((err) => {
									console.log('error\n' + err);
								});
						}}
					>
						<BaseIcon
							containerStyle={{ backgroundColor: '#57DCE7' }}
							icon={{
								type: 'font-awesome',
								name: 'money',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Payments</ListItem.Title>
						</ListItem.Content>
						<ListItem.Chevron />
					</ListItem>
					<ListItem bottomDivider onPress={SignOut}>
						<BaseIcon
							containerStyle={{ backgroundColor: '#FEA8A1' }}
							icon={{
								type: 'font-awesome-5',
								name: 'sign-out-alt',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Sign Out</ListItem.Title>
						</ListItem.Content>
					</ListItem>
				</View>
				<InfoText text="More" />
				<View>
					<ListItem
						bottomDivider
						onPress={() => {
							console.log('About Us Pressed');
						}}
					>
						<BaseIcon
							containerStyle={{ backgroundColor: '#A4C8F0' }}
							icon={{
								type: 'ionicon',
								name: 'md-information-circle',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>About Us</ListItem.Title>
						</ListItem.Content>
						<ListItem.Chevron />
					</ListItem>
					<ListItem
						bottomDivider
						onPress={() => {
							console.log('Terms and Policies Pressed');
						}}
					>
						<BaseIcon
							containerStyle={{ backgroundColor: '#C6C7C6' }}
							icon={{
								type: 'entypo',
								name: 'light-bulb',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Terms and Policies</ListItem.Title>
						</ListItem.Content>
						<ListItem.Chevron />
					</ListItem>
					<ListItem
						bottomDivider
						onPress={() => {
							console.log('Share our App Pressed');
						}}
					>
						<BaseIcon
							containerStyle={{
								backgroundColor: '#C47EFF',
							}}
							icon={{
								type: 'entypo',
								name: 'share',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Share our App</ListItem.Title>
						</ListItem.Content>
						<ListItem.Chevron />
					</ListItem>
					<ListItem
						bottomDivider
						onPress={() => {
							console.log('Rate Us Pressed');
						}}
					>
						<BaseIcon
							containerStyle={{
								backgroundColor: '#FECE44',
							}}
							icon={{
								type: 'entypo',
								name: 'star',
							}}
						/>
						<ListItem.Content>
							<ListItem.Title>Rate Us</ListItem.Title>
						</ListItem.Content>
						<ListItem.Chevron />
					</ListItem>
				</View>
			</ScrollView>
		</ScreenContainer>
	);
};

export default ProfileScreen;

const InfoText = ({ text }) => (
	<View style={styles.containerMenu}>
		<Text style={styles.infoText}>{text}</Text>
	</View>
);

const BaseIcon = ({ containerStyle, icon }) => (
	<View style={[styles.containerIcon, containerStyle]}>
		<Icon size={24} color="white" type="material" name="notifications" {...icon} />
	</View>
);

const Chevron = () => (
	<Icon name="chevron-right" type="entypo" color={COLORS.GREY} containerStyle={{ marginLeft: -15, width: 20 }} />
);

const styles = StyleSheet.create({
	scroll: {
		backgroundColor: 'white',
	},
	userRow: {
		alignItems: 'center',
		flexDirection: 'row',
		paddingBottom: 8,
		paddingLeft: 15,
		paddingRight: 15,
		paddingTop: 6,
	},
	userImage: {
		marginRight: 12,
	},

	containerMenu: {
		paddingTop: 20,
		paddingBottom: 12,
		backgroundColor: '#F4F5F4',
	},
	infoText: {
		fontSize: 16,
		marginLeft: 20,
		color: 'gray',
		fontWeight: '500',
	},
	containerIcon: {
		alignItems: 'center',
		backgroundColor: 'black',
		borderColor: 'transparent',
		borderRadius: 10,
		borderWidth: 1,
		height: 34,
		justifyContent: 'center',
		marginLeft: 10,
		marginRight: 18,
		width: 34,
	},
});
