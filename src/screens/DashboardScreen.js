import React, { useState, useContext, useCallback, useEffect } from 'react';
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
	const [markeditems, setMarkeditems] = useState({});
	// let markeditems = {};
	const FollowUp = { key: 'General Surgery', color: 'red' };
	const Accute = { key: 'Medicine', color: 'blue' };
	const NewConsult = { key: 'New Consult', color: 'green' };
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
					if (!(moment(new Date()).format('YYYY-MM-DD') in apt))
						apt[moment(new Date()).format('YYYY-MM-DD')] = [];
					// moment(new Date(each.data().aptTime)).format('YYYY-MM-DD');
					setItems(apt);
					setDisplayItems(apt);
					let temp = {};
					Object.keys(apt).forEach((date) => {
						let dots = [];
						let markedData = {};
						apt[date].forEach((value) => {
							if (value.dept == 'General Surgery') {
								dots.push(FollowUp);
							}
							if (value.dept == 'Medicine') {
								dots.push(Accute);
							}
							else {
								dots.push(NewConsult);
							}
						});
						markedData['dots'] = dots;
						temp[date] = markedData;
					});
					setMarkeditems(temp);
					// console.log(markeditems);
				});
			// .then(() => {
			// 	let temp={}
			// 	Object.keys(items).forEach((date) => {
			// 		let dots = [];
			// 		let markedData = {};
			// 		items[date].forEach((value) => {
			// 			if (value.dept == 'General Surgery') {
			// 				dots.push(FollowUp);
			// 			}
			// 			if (value.dept == 'Medicine') {
			// 				dots.push(Accute);
			// 			}
			// 			if (value.dept == 'New Consult') {
			// 				dots.push(NewConsult);
			// 			}
			// 		});
			// 		markedData['dots'] = dots;
			// 		temp[date] = markedData;
			// 		console.log("Inside Object loop",markedData);
			// 	});
			// 	setMarkeditems(temp);
			// 	console.log("Inside 2nd then",temp);
			// });
		}, [])
	);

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

	// let markeditems = {};
	// const FollowUp = { key: 'General Surgery', color: 'red' };
	// const Accute = { key: 'Medicine', color: 'blue' };
	// const NewConsult = { key: 'New Consult', color: 'green' };

	// useEffect(() => {
	// 	Object.keys(items).forEach((date) => {
	// 		let dots = [];
	// 		let markedData = {};
	// 		items[date].forEach((value) => {
	// 			if (value.dept == 'General Surgery') {
	// 				dots.push(FollowUp);
	// 			}
	// 			if (value.dept == 'Medicine') {
	// 				dots.push(Accute);
	// 			}
	// 			if (value.dept == 'New Consult') {
	// 				dots.push(NewConsult);
	// 			}
	// 		});
	// 		markedData['dots'] = dots;
	// 		markeditems[date] = markedData;
	// 	});
	// 	// console.log(markeditems);
	// }, [items]);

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
	// console.log(markeditems);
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
				renderEmptyDate={() => {
					return (
						<View style={styles.item}>
							<Text style={styles.name}>No appointments for today</Text>
						</View>
					);
				}}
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
					// navigation.navigate(ROUTES.VideoCall);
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
