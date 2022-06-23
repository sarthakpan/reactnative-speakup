import React, { useState, useEffect, useContext, useMemo, WebView } from 'react';
import { TouchableOpacity } from 'react-native';
import { StyleSheet, Text, View, ScrollView, ToastAndroid } from 'react-native';
import { Avatar } from 'react-native-elements';
import ROUTES from '../constants/routes';
import ScreenContainer from '../screens/ScreenContainer';
import { Dropdown } from 'react-native-element-dropdown';
import { store } from '../constants/firebase';
import DateTimePicker from '@react-native-community/datetimepicker';
import COLORS from '../constants/colors';
import { AuthContext } from '../constants/context';
import moment from 'moment';
import { LinearGradient } from 'expo-linear-gradient';
// import { Rating } from 'react-native-elements';
// import { Rating } from 'react-native-ratings';
import StarRating from 'react-native-star-rating';

const AppointmentBookingScreen = ({ navigation }) => {
	const [doctors, setDoctors] = useState([]);
	const [dept, setDept] = useState(null);
	const [docName, setDocName] = useState(null);
	const [docId, setDocId] = useState(null);
	const [docInfo, setDocInfo] = useState(null);
	const [date, setDate] = useState(new Date());
	const [dateofapt, setDateOfApt] = useState();
	const [timeofapt, setTimeOfApt] = useState();
	const [aptTimestamp, setAptTimestamp] = useState();
	const [show, setShow] = useState(false);
	const [bookedSlots, setBookedSlots] = useState();
	const [docfee, setDocFee] = useState();
	const { user, userDetails, setUserDetails } = useContext(AuthContext);

	const getBookedSlots = () => {
		let temp = [];
		store
			.collection('appointments')
			.where('docName', '==', docName)
			.get()
			.then((res) => {
				res.forEach((each) => {
					temp.push(new Date(each.data().aptTime).toString());
				});
				setBookedSlots(temp);
			});
		// console.log(bookedSlots);
		// return bookedSlots;
	};

	useEffect(() => {
		store
			.collection('departments')
			.get()
			.then((res) => {
				// console.log('Total doctors: ', res.size);

				// setDoctors(res.data)
				// res.forEach((doc) => {
				// 	// console.log('User ID: ', doc.id, doc.data());
				// 	doctorList.push({ dept: doc.id, doctors: doc.data() });
				// });
				const docList = [];
				res.forEach((dept) => {
					// console.log(dept.id);
					let doc = dept.data();
					const doctorList = [];
					doc.doctor.forEach((each) => {
						each.get().then((val) => {
							// setDoctors([...doctors, { dept: dept.id, doctors: val.data() }]);
							const temp = val.data();
							// console.log(val.data());
							temp['id'] = val.id;
							doctorList.push(temp);
							// console.log(dept.id, val.data());
							// console.log(doctorList);
						});
					});
					docList.push({ dept: dept.id, doctors: doctorList });
				});

				setDoctors(docList);
				// console.log(doctors);
				// console.log(doctorList.map(each=>each.dept));
				// console.log(
				// 	doctors
				// 		.filter((each) => each.dept == dept)
				// 		.map((each) => each.doctors.doctor)[0]
				// 		.find((value) => value.Name == docName)
				// );
			});
	}, []);

	const getSlots = () => {
		// console.log('Selected',Object.values(
		// doctors
		// 	?.filter((each) => each.dept == dept)
		// 	?.map((each) => each.doctors)[0]
		// 	?.find((value) => value.Name == docName
		// 		// console.log('Selected',value.Available);
		// 	)?.Available)
		// 	);
		// setTimeout(() => {
		useEffect(() => {
			getBookedSlots();
		}, [bookedSlots]);
		// }, 1000);
		if (docName != null && dept != null) {
			try {
				// console.log(bookedSlots);
				const data = doctors
					.filter((each) => each.dept == dept)
					.map((each) => each.doctors)[0]
					.find((value) => value.Name == docName).Available;
				// console.log(data);

				return Object.entries(data).map((slot, index) => {
					// console.log(Object.keys(slot),Object.values(slot));
					// console.log("each",slot[0],slot[1]);
					const dow = slot[0];
					const time = [];
					const days = {
						Mon: 1,
						Tue: 2,
						Wed: 3,
						Thu: 4,
						Fri: 5,
						Sat: 6,
						Sun: 0,
					};
					const newDate = new Date(date);
					newDate.setDate(newDate.getDate() + ((days[dow] + (7 - newDate.getDay())) % 7));
					slot[1].forEach((value) => {
						newDate.setHours(value.split(':')[0], value.split(':')[1], 0);
						// console.log(bookedSlots," - ",newDate.toString());
						// console.log(bookedSlots.includes(newDate.toString()));
						if (bookedSlots.includes(newDate.toString())) {
							// console.log('Booked on ', newDate);
						} else {
							time.push(
								<TouchableOpacity
									key={newDate}
									onPress={() => {
										setTimeOfApt(value);
										setDateOfApt(formatDate(newDate));
										newDate.setHours(value.split(':')[0], value.split(':')[1], 0);
										setAptTimestamp(newDate.valueOf());
										// console.log(value, newDate.toString(), formatDate(newDate), aptTimestamp);
									}}
									style={
										timeofapt === value && dateofapt === formatDate(newDate)
											? styles.slotTimeTextSelected
											: styles.slotTimeText
									}
								>
									<Text
										style={
											timeofapt === value && dateofapt === formatDate(newDate)
												? styles.TextSelected
												: styles.Text
										}
									>
										{value}
									</Text>
								</TouchableOpacity>
							);
						}
					});

					// console.log(
					// 	formatDate(date),
					// 	newDate.setDate(newDate.getDate() + ((days[dow] + (7 - newDate.getDay())) % 7)),
					// 	formatDate(newDate),
					// );
					return (
						<View style={styles.wrap}>
							<View style={styles.period}>
								<Text style={styles.periodTextBold}>{dow}</Text>
								<Text style={styles.periodText}>{formatDate(newDate)}</Text>
							</View>
							<View style={styles.time}>{time}</View>
						</View>
					);
				});
			} catch (error) {
				// console.log(error);
				setDocName(null);
			}
		}
	};

	const showMode = () => {
		setShow(!show);
	};

	const formatDate = (date) => {
		const year = date.getFullYear();
		// const month = date.getMonth() + 1;
		const month = moment(date).format('MMM');
		const day = date.getDate();

		const dateString = `${day}-${month}-${year}`;
		return dateString;
	};

	// const changeSelectedDate = (event, selectedDate) => {
	// 	const currentDate = selectedDate || date;

	// 	showMode();
	// 	setDate(currentDate);
	// };
	const getOrderID = () => {
		var url = 'https://api.razorpay.com/v1/orders';

		var xhr = new XMLHttpRequest();
		xhr.open('POST', url);

		xhr.setRequestHeader('content-type', 'application/json');
		xhr.setRequestHeader('Authorization', 'Basic cnpwX3Rlc3RfbllGOWlheU1LcWN5bGE6OFZPMmtETDRueEplSVd2RzFKdDhGM0pZ');

		xhr.onreadystatechange = function () {
			if (xhr.readyState === 4) {
				// console.log(xhr.status);
				// console.log(JSON.parse(xhr.responseText));
				console.log(JSON.parse(xhr.responseText)['id']);
				navigation.navigate(ROUTES.Payment, { orderId: JSON.parse(xhr.responseText)['id'] });
				// setOrderID(JSON.parse(xhr.responseText)['id']);
			}
		};

		var data =
			'{  "amount": 50000,  "currency": "INR",  "receipt": "receipt#1",  "notes": {    "key1": "value3",    "key2": "value2"  }}';

		xhr.send(data);
	};

	return (
		<ScreenContainer>
			<View style={styles.container}>
				<View>
					<Dropdown
						style={styles.dropdown}
						placeholderStyle={styles.placeholderStyle}
						selectedTextStyle={styles.selectedTextStyle}
						inputSearchStyle={styles.inputSearchStyle}
						data={doctors}
						search
						maxHeight={300}
						labelField="dept"
						valueField="dept"
						placeholder="Department"
						searchPlaceholder="Search..."
						value={dept}
						onChange={(item) => {
							setDept(item.dept);
							setDocName(null);
							setDateOfApt(null);
							setTimeOfApt(null);
						}}
					/>
				</View>
				<Dropdown
					style={styles.dropdown}
					placeholderStyle={styles.placeholderStyle}
					selectedTextStyle={styles.selectedTextStyle}
					inputSearchStyle={styles.inputSearchStyle}
					// data={console.log(doctors.filter((each) => each.dept == dept).map((each) => each.doctors))}
					data={doctors.filter((each) => each.dept == dept).map((each) => each.doctors)[0]}
					search
					maxHeight={300}
					labelField="Name"
					valueField="Name"
					placeholder="Doctor"
					searchPlaceholder="Search..."
					value={docName}
					onChange={(item) => {
						// console.log(item.Fee);
						setDocName(item.Name);
						setDocId(item.id);
						setDocFee(item.Fee);
						setDocInfo(item);
						setDateOfApt(null);
						setTimeOfApt(null);
					}}
				/>
				<TouchableOpacity onPress={showMode} style={styles.dropdown}>
					<Text>Choose Appointment Date</Text>
					<Text>{formatDate(date)}</Text>
				</TouchableOpacity>
				{React.useMemo(() => {
					return (
						show && (
							<DateTimePicker
								value={new Date()}
								mode={'date'}
								display="default"
								minimumDate={new Date()}
								onChange={(event, selectedDate) => {
									console.log(selectedDate);
									const currentDate = selectedDate || date;
									setDate(currentDate);
									showMode();
									setDateOfApt(null);
									setTimeOfApt(null);
								}}
							/>
						)
					);
				}, [show])}

				{docName && (
					<View style={[styles.docInfoCard, styles.elevation]}>
						<LinearGradient
							colors={['#66a1e3', '#5a8be6', '#3862f0']}
							start={{ x: 0, y: 1 }}
							end={{ x: 1, y: 0 }}
							style={styles.background}
						/>
						<View style={{ flex: 1, flexDirection: 'row' }}>
							<Avatar
								rounded
								size={100}
								source={user.user.photoURL ? user.user.photoURL : require('../../assets/user.png')}
								avatarStyle={{
									borderWidth: 3,
									borderColor: 'white',
									borderRadius: 100,
								}}
								containerStyle={{
									justifyContent: 'center', //Centered horizontally
								}}
							/>
							<View style={{ marginLeft: 25 }}>
								<Text style={{ fontWeight: 'bold', color: 'white' }}>Dr. {docInfo.Name}</Text>
								<Text style={{ color: 'white' }}>{docInfo.Degree}</Text>
								<StarRating
									disabled={true}
									maxStars={5}
									rating={2.5}
									halfStarEnabled={true}
									starSize={20}
									emptyStar={'heart-outline'}
									fullStar={'heart'}
									halfStar={'heart-half'}
									fullStarColor={COLORS.RED}
									emptyStarColor={COLORS.RED}
									halfStarColor={COLORS.RED}
									iconSet={'Ionicons'}
								/>
								<Text style={{ color: 'white' }}>Experience: 10 yrs</Text>
								<View>
									<Text style={{ color: 'white' }}>Fees: ₹{docInfo.Fee / 100}</Text>
								</View>
							</View>
						</View>
					</View>
				)}
				<ScrollView style={styles.scrollView}>{getSlots()}</ScrollView>
				<TouchableOpacity
					style={styles.button}
					onPress={() => {
						// console.log(
						// 	dept,
						// 	docInfo.Name,
						// 	docInfo.id,
						// 	docInfo.Fee,
						// 	aptTimestamp,
						// 	user.user.uid,
						// 	userDetails.name,
						// 	userDetails.phone,
						// 	userDetails.email
						// );
						if (dept && docName && aptTimestamp) {
							navigation.navigate(ROUTES.Payment, {
								bookingDetails: {
									deptName: dept,
									docName: docInfo.Name,
									docId: docInfo.id,
									docFee: docInfo.Fee,
									aptTime: aptTimestamp,
									userId: user.user.uid,
									userName: userDetails.name,
									userPhone: userDetails.phone,
									userEmail: userDetails.email,
								},
							});
							// 	const apt = store
							// 		.collection('appointments')
							// 		.add({
							// 			deptName: dept,
							// 			docName: docName,
							// 			docId: docId,
							// 			aptTime: aptTimestamp,
							// 			userId: user.user.uid,
							// 		})
							// 		.then((ref) => {
							// 			console.log('Appointment Id', ref.id);
							// 			store
							// 				.collection('users')
							// 				.doc(user.user.uid)
							// 				.update({
							// 					appointment: firebase.firestore.FieldValue.arrayUnion(
							// 						store.doc('appointments/' + ref.id)
							// 					),
							// 				});
							// 			store
							// 				.collection('users')
							// 				.doc(user.user.uid)
							// 				.get()
							// 				.then((res) => {
							// 					setUserDetails(res.data());
							// 					// console.log(userDetails);
							// 				});

							// 			navigation.navigate(ROUTES.Dashboard);
							// 		});
						} else {
							ToastAndroid.show('Invalid Entry', ToastAndroid.SHORT);
						}
					}}
				>
					<Text style={styles.buttonText}>Confirm Appointment</Text>
				</TouchableOpacity>
			</View>
		</ScreenContainer>
	);
};

export default AppointmentBookingScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		margin: 15,
	},
	dropdown: {
		marginBottom: 10,
		height: 50,
		backgroundColor: 'white',
		borderRadius: 12,
		padding: 12,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.2,
		shadowRadius: 1.41,
		elevation: 2,
	},
	placeholderStyle: {
		fontSize: 16,
	},
	selectedTextStyle: {
		fontSize: 16,
	},
	inputSearchStyle: {
		height: 40,
		fontSize: 16,
	},
	period: {
		width: 80,
		borderRadius: 5,
		// borderColor: COLORS.GREEN,
		// borderWidth: 1,
		marginBottom: 10,
		padding: 5,
		fontSize: 16,
	},
	periodActive: {
		backgroundColor: '#333',
	},
	periodText: {
		fontSize: 16,
	},
	periodTextBold: {
		fontSize: 16,
		fontWeight: 'bold',
	},
	slotTimeText: {
		width: 50,
		borderRadius: 5,
		borderColor: COLORS.GREEN,
		borderWidth: 1,
		padding: 5,
		margin: 5,
		fontSize: 16,
		alignItems: 'center',
	},
	slotTimeTextSelected: {
		width: 50,
		borderRadius: 5,
		backgroundColor: COLORS.GREEN,
		color: COLORS.WHITE,
		padding: 5,
		margin: 5,
		fontSize: 16,
		alignItems: 'center',
	},
	wrap: {
		flexWrap: 'wrap',
		alignItems: 'flex-start',
		flexDirection: 'row',
	},
	time: {
		flex: 1,
		flexWrap: 'wrap',
		alignItems: 'flex-start',
		flexDirection: 'row',
		margin: 5,
	},
	scrollView: {
		flexGrow: 0,
		height: 240,
	},
	button: {
		position: 'absolute',
		bottom: 0,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: COLORS.GREEN,
		width: '100%',
		height: 50,
	},
	Text: {
		color: COLORS.BLACK,
	},
	TextSelected: {
		color: COLORS.WHITE,
	},
	buttonText: {
		color: COLORS.WHITE,
		fontSize: 18,
	},
	heading: {
		fontSize: 18,
		fontWeight: '600',
		marginBottom: 13,
	},
	docInfoCard: {
		// backgroundColor: COLORS.GREEN,
		borderRadius: 8,
		padding: '5%',
		width: '100%',
		height: 140,
		marginVertical: 10,
		paddingHorizontal: 50,
		// alignItems:'center',
	},
	elevation: {
		elevation: 10,
		shadowColor: COLORS.GREEN,
	},
	rating: {
		width: '30%',
	},
	background: {
		position: 'absolute',
		left: 0,
		right: 0,
		top: 0,
		height: 140,
		borderRadius: 12,
	},
});
