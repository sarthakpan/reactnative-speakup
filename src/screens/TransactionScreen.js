import React, { useEffect, useState, useContext } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableWithoutFeedback, Alert, TouchableHighlight } from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import { Dimensions } from 'react-native';
import COLORS from '../constants/colors';
import ROUTES from '../constants/routes';
import { store } from '../constants/firebase';
import firebase from 'firebase/compat/app';
import { AuthContext } from '../constants/context';

// const checkStatus = (paymentResponse, order_id, bookingDetails) => {
// 	// const [status,setStatus]= useState(false);
// 	if (paymentResponse['razorpay_payment_id']) {
// 		store
// 			.collection('appointments')
// 			.add({
// 				deptName: bookingDetails.deptName,
// 				docName: bookingDetails.docName,
// 				docId: bookingDetails.docId,
// 				aptTime: bookingDetails.aptTime,
// 				userId: bookingDetails.userId,
// 				paymentId: paymentResponse['razorpay_payment_id'],
// 				orderId: order_id,
// 			})
// 			.then((ref) => {
// 				console.log('Appointment Id', ref.id);
// 				store
// 					.collection('users')
// 					.doc(bookingDetails.userId)
// 					.update({
// 						appointment: firebase.firestore.FieldValue.arrayUnion(store.doc('appointments/' + ref.id)),
// 					});
// 				store
// 					.collection('users')
// 					.doc(bookingDetails.userId)
// 					.get()
// 					.then((res) => {
// 						setUserDetails(res.data());
// 						// console.log(userDetails);
// 					});

// 				// navigation.navigate(ROUTES.Dashboard);
// 			})
// 			.then(() => {
// 				Alert.alert('Payment Success');
// 				// setStatus(true);
// 			});
// 	} else {
// 		Alert.alert('Payment Failed');
// 	}
// };

const TransactionScreen = ({ navigation, route }) => {
	// const { setUserDetails } = useContext(AuthContext);
	// const [status, setStatus] = useState(false);
	// console.log("Inside Transaction Status");
	// console.log(route.params);
	// const paymentResponse = route.params.paymentResponse;
	// const order_id = route.params.order_id;
	// const bookingDetails = route.params.bookingDetails;
	// useEffect(() => {
	// 	if (paymentResponse['razorpay_payment_id']) {

	// 		store
	// 			.collection('appointments')
	// 			.add({
	// 				deptName: bookingDetails.deptName,
	// 				docName: bookingDetails.docName,
	// 				docId: bookingDetails.docId,
	// 				aptTime: bookingDetails.aptTime,
	// 				userId: bookingDetails.userId,
	// 				paymentId: paymentResponse['razorpay_payment_id'],
	// 				orderId: order_id,
	// 			})
	// 			.then((ref) => {
	// 				console.log('Appointment Id', ref.id);
	// 				store
	// 					.collection('users')
	// 					.doc(bookingDetails.userId)
	// 					.update({
	// 						appointment: firebase.firestore.FieldValue.arrayUnion(store.doc('appointments/' + ref.id)),
	// 					});
	// 				store
	// 					.collection('users')
	// 					.doc(bookingDetails.userId)
	// 					.get()
	// 					.then((res) => {
	// 						setUserDetails(res.data());
	// 						// console.log(userDetails);
	// 					});

	// 				// navigation.navigate(ROUTES.Dashboard);
	// 			})
	// 			.then(() => {
	// 				// Alert.alert('Payment Success');
	// 				// navigation.reset({
	// 				// 	index: 0,
	// 				// 	routes: [{ name: 'transaction' }],
	// 				// });
	// 				setStatus(true);
	// 			});
	// 	} else {
	// 		// Alert.alert('Payment Failed');
	// 	}
	// 	// checkStatus(route.params.paymentResponse, route.params.order_id, route.params.bookingDetails);
	// }, [status]);
	useEffect(() => {
		const unsubscribe = navigation.addListener('beforeRemove', (e) => {
			e.preventDefault(); // Prevent default action
			unsubscribe(); // Unsubscribe the event on first call to prevent infinite loop
			navigation.navigate(ROUTES.Dashboard); // Navigate to your desired screen
		});
	}, []);

	return (
		<ScreenContainer>
			<View style={styles.container}>
				<Text style={styles.title}>{route.params.status ? 'Success' : 'Failed'}</Text>
			</View>
			<TouchableHighlight style={styles.button} onPress={()=>{navigation.navigate(ROUTES.Dashboard)}}>
				<Text style={styles.buttonText}>Done</Text>
			</TouchableHighlight>
		</ScreenContainer>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		// margin: '10%',
		// padding: '2%',
		backgroundColor: 'white',
	},
	buttonText: {
		color: COLORS.WHITE,
		fontSize: 18,
	},
	gradient: {
		// flex: 0.4,
		justifyContent: 'center',
		alignItems: 'center',
		borderRadius: 100,
		height: Dimensions.get('window').width / 2.6,
		width: Dimensions.get('window').width / 2.6,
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
	title: {
		fontSize: 18,
		textAlign: 'center',
		width: '100%',
		color: COLORS.GREEN,
		fontWeight: 'bold',
		// color: 'white',
	},
	header: {
		fontSize: 18,
		textAlign: 'center',
		width: '100%',
		fontWeight: 'bold',
		// color: COLORS.GREY,
		color: 'black',
	},
	listItem: {
		height: Dimensions.get('window').width / 2.6,
		width: Dimensions.get('window').width / 2.6,
		// backgroundColor: COLORS.GREEN,
		// borderColor: COLORS.GREEN,
		// borderWidth: 2,
		borderRadius: 100,
		margin: 18,
		alignItems: 'center',
		justifyContent: 'center',
	},
	list: {
		alignItems: 'center',
	},
	elevation: {
		elevation: 10,
		shadowColor: COLORS.GREEN,
	},
});

export default TransactionScreen;
