import React, { useContext, useEffect, useState } from 'react';
import { Alert, StyleSheet,View,Text } from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import { WebView } from 'react-native-webview';
import COLORS from '../constants/colors';
import firebase from 'firebase/compat/app';
import { store } from '../constants/firebase';
import { AuthContext } from '../constants/context';
import ROUTES from '../constants/routes';

const Cat = () => {
	return (
		<View>
			<WebView
				style={styles.container}
				onMessage={(e) => {
					const paymentResponse = JSON.parse(e.nativeEvent.data);

					console.log(paymentResponse);
					setFlag(false);
					navigation.navigate(ROUTES.Transaction, { paymentResponse, order_id, bookingDetails });
				}}
				source={{
					html: `<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
						<script>
							var options = {
								"key": "rzp_test_nYF9iayMKqcyla",
								"amount": "${bookingDetails.docFee}",
								"currency": "INR",
								"name": "Speak Up",
								"description": "Consultation Fee",
								"image": "https://example.com/your_logo",
								"order_id": "${order_id}",
								"handler": async function (response){
										window.ReactNativeWebView.postMessage(JSON.stringify(response));
									},
									"prefill": {
										"name": "${bookingDetails.userName}",
										"email": "${bookingDetails.userEmail}",
										"contact": "${bookingDetails.userPhone}"
										},
									"notes": {
										"address": "Razorpay Corporate Office"
									},
									"theme": {
										"color": "${COLORS.GREEN}"
									}};
							var rzp1 = new Razorpay(options);
							rzp1.on("payment.failed", function (response)
							{
								window.ReactNativeWebView.postMessage(JSON.stringify(response));
							});
							rzp1.open();
						</script>`,
				}}
			/>
		</View>
	);
};
const PaymentScreen = ({ navigation, route }) => {
	// shouldComponentUpdate = () => false;
	// const [ flag, setFlag ] = useState(true);
	const { setUserDetails } = useContext(AuthContext);
	// console.log('ROUTER PARAMS', route.params.bookingDetails);
	const bookingDetails = route.params.bookingDetails;
	let order_id = '';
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
				order_id = JSON.parse(xhr.responseText)['id'];
				// console.log(JSON.parse(xhr.responseText)['id']);
			}
		};

		var data = `{  "amount": ${bookingDetails.docFee},  "currency": "INR"}`;

		xhr.send(data);
	};
	const Render = () => {
		// console.log(flag);
		// if (flag == true) {
			getOrderID();
			// console.log('Inside Payment', order_id);
			return (
				<WebView
					style={styles.container}
					onMessage={(e) => {
						const paymentResponse = JSON.parse(e.nativeEvent.data);

						// console.log(paymentResponse);
						// setFlag(false);
						if (paymentResponse['razorpay_payment_id']) {
							store
								.collection('appointments')
								.add({
									deptName: bookingDetails.deptName,
									docName: bookingDetails.docName,
									docId: bookingDetails.docId,
									aptTime: bookingDetails.aptTime,
									userId: bookingDetails.userId,
									paymentId: paymentResponse['razorpay_payment_id'],
									orderId: order_id,
								})
								.then((ref) => {
									console.log('Appointment Id', ref.id);
									store
										.collection('users')
										.doc(bookingDetails.userId)
										.update({
											appointment: firebase.firestore.FieldValue.arrayUnion(
												store.doc('appointments/' + ref.id)
											),
										});
									store
										.collection('users')
										.doc(bookingDetails.userId)
										.get()
										.then((res) => {
											setUserDetails(res.data());
											// console.log(userDetails);
										});
									// navigation.navigate(ROUTES.Dashboard);
								})
								.then(() => {
									// Alert.alert('Payment Success');
									// navigation.reset({
									// 	index: 0,
									// 	routes: [{ name: 'transaction' }],
									// });
									// setStatus(true);
									navigation.navigate(ROUTES.Transaction, { status: true });
								});
						}
						else{
							navigation.navigate(ROUTES.Transaction, { status: false });
						}
						// navigation.navigate(ROUTES.Transaction, { paymentResponse, order_id, bookingDetails });
					}}
					source={{
						html: `<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
						<script>
							var options = {
								"key": "rzp_test_nYF9iayMKqcyla",
								"amount": "${bookingDetails.docFee}",
								"currency": "INR",
								"name": "Speak Up",
								"description": "Consultation Fee",
								"image": "https://example.com/your_logo",
								"order_id": "${order_id}",
								"handler": async function (response){
										window.ReactNativeWebView.postMessage(JSON.stringify(response));
									},
									"prefill": {
										"name": "${bookingDetails.userName}",
										"email": "${bookingDetails.userEmail}",
										"contact": "${bookingDetails.userPhone}"
										},
									"notes": {
										"address": "Razorpay Corporate Office"
									},
									"theme": {
										"color": "${COLORS.GREEN}"
									}};
							var rzp1 = new Razorpay(options);
							rzp1.on("payment.failed", function (response)
							{
								window.ReactNativeWebView.postMessage(JSON.stringify(response));
							});
							rzp1.open();
						</script>`,
					}}
				/>
			);
		// }
		// else{
		// 	return (<View></View>)
		// }
	};

	return (
		<ScreenContainer>
			<Render />
		</ScreenContainer>
	);
};

export default PaymentScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
});
//success
// alert(response.razorpay_payment_id);	\
// alert(response.razorpay_order_id);	\
// alert(response.razorpay_signature)	\

//error
// alert(response.error.code);       \
// alert(response.error.description);	\
// alert(response.error.source);	\
// alert(response.error.step);	\
// alert(response.error.reason);	\
// alert(response.error.metadata.order_id);	\
// alert(response.error.metadata.payment_id);	\
