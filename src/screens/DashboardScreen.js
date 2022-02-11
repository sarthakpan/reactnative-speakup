import React, { useState, useContext, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Text, View, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import { AuthContext } from '../constants/context';
import { Agenda } from 'react-native-calendars';
import { Icon } from 'react-native-elements';
import COLORS from '../constants/colors';
import ROUTES from '../constants/routes';
import { store } from '../constants/firebase';
import moment from 'moment';

const DashboardScreen = ({ navigation }) => {
	const { user } = useContext(AuthContext);
	const [items, setItems] = useState({});
	const [displayItems, setDisplayItems] = useState({});
	const timeToString = (time) => {
		const date = new Date(time);
		return date.toISOString().split('T')[0];
	};

	useFocusEffect(
		useCallback(() => {
			store
				.collection('appointments')
				.where('userId', '==', user.user.uid)
				.get()
				.then((res) => {
					const apt = {};
					res.forEach((each) => {
						const data = each.data();
						if (apt[[moment(new Date(each.data().aptTime)).format('YYYY-MM-DD')]]) {
							apt[moment(new Date(each.data().aptTime)).format('YYYY-MM-DD')].push({
								dept: data.deptName,
								name: data.docName,
								start: String(moment(new Date(data.aptTime)).format('h:mm:ss a')),
								end: moment(new Date(data.aptTime)).add(15, 'minutes').format('h:mm:ss a'),
							});
						} else {
							apt[moment(new Date(each.data().aptTime)).format('YYYY-MM-DD')] = [
								{
									dept: data.deptName,
									name: data.docName,
									start: String(moment(new Date(data.aptTime)).format('h:mm:ss a')),
									end: moment(new Date(data.aptTime)).add(15, 'minutes').format('h:mm:ss a'),
								},
							];
						}

						// console.log(
						// 	moment(new Date(data.aptTime)).format('YYYY-MM-DD'),
						// 	data.deptName,
						// 	data.docName,
						// 	moment(new Date(data.aptTime)).format('h:mm:ss a'),
						// 	moment(new Date(data.aptTime)).add(15, 'minutes').format('h:mm:ss a')
						// );
					});
					Object.keys(apt).forEach((key) => {
						apt[key].sort(function (a, b) {
							return (
								new Date(
									moment(key + ' ' + a.start, 'YYYY-MM-DD h:m:s A')
										.utc()
										.format('YYYY-MM-DDTHH:mm:ss.000') + 'Z'
								) -
								new Date(
									moment(key + ' ' + b.start, 'YYYY-MM-DD h:m:s A')
										.utc()
										.format('YYYY-MM-DDTHH:mm:ss.000') + 'Z'
								)
							);
						});
					});
					setItems(apt);
					setDisplayItems(apt);
					// console.log(apt);
				});
		}, [])
	);

	// const [items, setItems] = useState({
	// 	'2021-12-06': [
	// 		{
	// 			name: 'Jeevan More',
	// 			start: '10:00 AM',
	// 			end: '10:30 AM',
	// 			type: 'Follow Up',
	// 		},
	// 		{
	// 			name: 'Seema More',
	// 			start: '10:30 AM',
	// 			end: '11:30 AM',
	// 			type: 'New Consult',
	// 		},
	// 	],
	// 	'2021-12-13': [
	// 		{
	// 			name: 'Pyush More',
	// 			start: '10:00 AM',
	// 			end: '10:30 AM',
	// 			type: 'Follow Up',
	// 		},
	// 		{
	// 			name: 'Hitesh Dubey',
	// 			start: '10:30 AM',
	// 			end: '11:30 AM',
	// 			type: 'New Consult',
	// 		},
	// 	],
	// 	'2022-02-02': [
	// 		{
	// 			name: 'Madhura Utekar',
	// 			start: '10:00 AM',
	// 			end: '11:00 AM',
	// 			type: 'Accute',
	// 		},
	// 		{
	// 			name: 'Aditya Utekar',
	// 			start: '12:00 PM',
	// 			end: '12:30 PM',
	// 			type: 'Follow Up',
	// 		},
	// 	],
	// });
	// console.log(items);

	const loadItems = (day) => {
		// setTimeout(() => {
		// console.log(day, { timestamp: new Date().getTime() });
		// console.log(displayItems);
		let newItems = displayItems;
		for (let i = 0; i < 90; i++) {
			const time = day.timestamp + i * 24 * 60 * 60 * 1000;
			const strTime = timeToString(time);
			if (!displayItems[strTime]) {
				newItems[strTime] = [];
			}
		}

		// Object.keys(displayItems).forEach((key) => {
		// 	items[key].sort(function (a, b) {
		// 		return (
		// 			new Date(
		// 				moment(key + ' ' + a.start, 'YYYY-MM-DD h:m:s A')
		// 					.utc()
		// 					.format('YYYY-MM-DDTHH:mm:ss.000') + 'Z'
		// 			) -
		// 			new Date(
		// 				moment(key + ' ' + b.start, 'YYYY-MM-DD h:m:s A')
		// 					.utc()
		// 					.format('YYYY-MM-DDTHH:mm:ss.000') + 'Z'
		// 			)
		// 		);
		// 	});
		// 	// console.log(items[key]);
		// newItems[key] = displayItems[key];
		// });
		setItems(newItems);
		// console.log(newItems);
		// }, 100);
	};
	// useEffect(() => {
	// 	loadItems({ timestamp: new Date(moment().format('YYYY-MM-DD')).getTime() });
	// }, [displayItems]);

	let markeditems = {};
	const FollowUp = { key: 'General Surgery', color: 'red' };
	const Accute = { key: 'Medicine', color: 'blue' };
	const NewConsult = { key: 'New Consult', color: 'green' };

	Object.keys(items).forEach((date) => {
		let dots = [];
		let markedData = {};
		items[date].forEach((value) => {
			if (value.dept == 'General Surgery') {
				dots.push(FollowUp);
			}
			if (value.dept == 'Medicine') {
				dots.push(Accute);
			}
			if (value.dept == 'New Consult') {
				dots.push(NewConsult);
			}
		});
		markedData['dots'] = dots;
		markeditems[date] = markedData;
	});
	// console.log(markeditems);
	// const renderItem = (item) => {
	// 	return (
	// 		<TouchableOpacity style={{ marginRight: 10, marginTop: 17 }}>
	// 			<Card>
	// 				<Card.Content>
	// 					<View
	// 						style={{
	// 							flexDirection: "row",
	// 							justifyContent: "space-between",
	// 							alignItems: "center",
	// 						}}
	// 					>
	// 						<Text>{item.name}</Text>
	// 						<Avatar.Text label="J" />
	// 					</View>
	// 				</Card.Content>
	// 			</Card>
	// 		</TouchableOpacity>
	// 	);
	// };

	const renderItem = (item) => {
		// console.log(item);
		return (
			<TouchableOpacity style={[styles.item, { height: item.height }]} onPress={() => Alert.alert(item.name)}>
				<View>
					<Text style={styles.timing}>
						{item.start} - {item.end}
					</Text>
					<Text style={styles.name}>{item.name}</Text>
					<Text style={styles.type}>{item.type}</Text>
				</View>
			</TouchableOpacity>
		);
	};

	return (
		<ScreenContainer>
			<Agenda
				items={displayItems}
				// loadItemsForMonth={loadItems}
				renderItem={renderItem}
				selected={new Date().toLocaleString()}
				pastScrollRange={6}
				futureScrollRange={2}
				markingType={'multi-dot'}
				markedDates={markeditems}
				// onRefresh={loadItems}
				// onDayChange={(day) => console.log(day.timestamp)}
				// renderEmptyDate={() => {
				// 	return (<View><Text>No appointments on this day</Text></View>);
				// }}
				theme={{
					'stylesheet.calendar.header': {
						dayTextAtIndex0: {
							color: 'red',
						},
					},
				}}
			/>
			<TouchableOpacity
				onPress={() => {
					navigation.navigate(ROUTES.Booking);
				}}
				style={{
					position: 'absolute',
					bottom: 10,
					right: 10,
				}}
			>
				<Icon raised reverse name="plus" type="font-awesome" size={25} color={COLORS.GREEN} />
			</TouchableOpacity>
		</ScreenContainer>
	);
};
const styles = StyleSheet.create({
	addbutton: {
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#f5f5f5',
	},
	item: {
		backgroundColor: 'white',
		flex: 1,
		borderRadius: 5,
		padding: 10,
		marginRight: 10,
		marginTop: 17,
	},
	name: {
		fontSize: 18,
		fontWeight: '600',
	},
	timing: {
		color: '#FF12FF',
	},
	type: {
		color: '#03A9F4',
	},
	emptyDate: {
		height: 15,
		flex: 1,
		paddingTop: 30,
	},
	modalContent: {
		flex: 1,
		marginTop: 20,
		alignItems: 'center',
	},
});
export default DashboardScreen;
