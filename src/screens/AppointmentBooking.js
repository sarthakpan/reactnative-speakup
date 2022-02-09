import React, { useState, useEffect, useContext } from 'react';
import { TouchableOpacity } from 'react-native';
import { StyleSheet, Text, View, ScrollView, ToastAndroid } from 'react-native';
import ROUTES from '../constants/routes';
import ScreenContainer from '../screens/ScreenContainer';
import { Dropdown } from 'react-native-element-dropdown';
import { store } from '../constants/firebase';
import DateTimePicker from '@react-native-community/datetimepicker';
import COLORS from '../constants/colors';
import { AuthContext } from '../constants/context';
import moment from 'moment';
import firebase from 'firebase/compat/app';

import RazorpayCheckout from 'react-native-razorpay';

const AppointmentBookingScreen = ({ navigation }) => {
	const [doctors, setDoctors] = useState([]);
	const [dept, setDept] = useState(null);
	const [docName, setDocName] = useState(null);
	const [docId, setDocId] = useState(null);
	const [userId, setUserId] = useState(null);
	const [date, setDate] = useState(new Date());
	const [dateofapt, setDateOfApt] = useState();
	const [timeofapt, setTimeOfApt] = useState();
	const [aptTimestamp, setAptTimestamp] = useState();
	const [show, setShow] = useState(false);
	const [bookedSlots, setBookedSlots] = useState();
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
							// console.log(val.id);
							const temp = val.data();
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
						// <TouchableWithoutFeedback
						// 	key={index}
						// 	value={formatDate(newDate)}
						// 	// onPress={this.onChangeTabs.bind(this, item.value)}
						// >
						<View style={styles.wrap}>
							<View style={styles.period}>
								<Text style={styles.periodTextBold}>{dow}</Text>
								<Text style={styles.periodText}>{formatDate(newDate)}</Text>
							</View>
							<View style={styles.time}>{time}</View>
						</View>
						// {/* </TouchableWithoutFeedback> */}
						// <TouchableWithoutFeedback
						// 	key={index}
						// 	value={time}
						// 	// onPress={this.onChangeTabs.bind(this, item.value)}
						// >
						// 	<View style={styles.period}>
						// 		<Text style={styles.periodText}>{time}</Text>
						// 	</View>
						// </TouchableWithoutFeedback>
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

	return (
		<ScreenContainer>
			<View style={styles.container}>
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
						setDocName(item.Name);
						setDocId(item.id);
						setDateOfApt(null);
						setTimeOfApt(null);
					}}
				/>
				<TouchableOpacity onPress={showMode} style={styles.dropdown}>
					<Text>Choose Appointment Date</Text>
					<Text>{formatDate(date)}</Text>
				</TouchableOpacity>
				{show && (
					<DateTimePicker
						// testID="dateTimePicker"
						value={date}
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
				)}

				{docName && (
					<View>
						<Text>{docName}</Text>
					</View>
				)}
				<ScrollView style={styles.scrollView}>{getSlots()}</ScrollView>
				<TouchableOpacity
					style={styles.button}
					onPress={() => {
						// if (dept && docName && aptTimestamp) {
						// 	console.log(dept, docName, docId, aptTimestamp, user.user.uid);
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
						// } else {
						// 	ToastAndroid.show('Invalid Entry', ToastAndroid.SHORT);
						// }
						var options = {
							// description: 'Credits towards consultation',
							// image: 'https://i.imgur.com/3g7nmJC.png',
							currency: 'INR',
							key: 'rzp_test_nYF9iayMKqcyla', // Your api key
							amount: '1',
							name: 'foo',
							prefill: {
								email: 'void@razorpay.com',
								contact: '9191919191',
								name: 'Razorpay Software',
							},
							theme: { color: '#F37254' },
						};
						RazorpayCheckout.open(options)
							.then((data) => {
								// handle success
								alert(`Success: ${data.razorpay_payment_id}`);
							})
							.catch((error) => {
								// handle failure
								alert(`Error: ${error.code} | ${error.description}`);
							});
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
});
