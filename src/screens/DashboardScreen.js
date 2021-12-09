import React, { useState } from "react";
import {
	Text,
	View,
	TouchableOpacity,
	Alert,
	StyleSheet,
} from "react-native";
import ScreenContainer from "../screens/ScreenContainer";
import { AuthContext } from "../constants/context";
import { Agenda } from "react-native-calendars";

const DashboardScreen = () => {
	// const { signOut } = useContext(AuthContext);
	const timeToString = (time) => {
		const date = new Date(time);
		return date.toISOString().split("T")[0];
	};

	const [items, setItems] = useState({
		"2021-12-06": [
			{
				name: "Jeevan More",
				start: "10:00 AM",
				end: "10:30 AM",
				type: "Follow Up",
			},
			{
				name: "Seema More",
				start: "10:30 AM",
				end: "11:30 AM",
				type: "New Consult",
			},
		],
		"2021-12-13": [
			{
				name: "Pyush More",
				start: "10:00 AM",
				end: "10:30 AM",
				type: "Follow Up",
			},
			{
				name: "Hitesh Dubey",
				start: "10:30 AM",
				end: "11:30 AM",
				type: "New Consult",
			},
		],
		"2022-02-02": [
			{
				name: "Madhura Utekar",
				start: "10:00 AM",
				end: "11:00 AM",
				type: "Accute",
			},
			{
				name: "Aditya Utekar",
				start: "12:00 PM",
				end: "12:30 PM",
				type: "Follow Up",
			},
		],
	});

	const loadItems = (day) => {
		setTimeout(() => {
			for (let i = 0; i < 30; i++) {
				const time = day.timestamp + i * 24 * 60 * 60 * 1000;
				const strTime = timeToString(time);
				if (!items[strTime]) {
					items[strTime] = [];
					// const numItems = Math.floor(Math.random() * 3 + 1);
					// for (let j = 0; j < numItems; j++) {
					// 	items[strTime].push({
					// 		name: "Item for " + strTime + " #" + j,
					// 		// height: Math.max(
					// 		// 	1,
					// 		// 	Math.floor(Math.random() * 15)
					// 		// ),
					// 	});
				}
			}
			const newItems = {};
			Object.keys(items).forEach((key) => {
				newItems[key] = items[key];
			});
			setItems(newItems);
			// console.log(newItems);
		}, 1);
	};
	let markeditems = {};
	const FollowUp = { key: "Follow Up", color: "red" };
	const Accute = { key: "Accute", color: "blue" };
	const NewConsult = { key: "New Consult", color: "green" };

	Object.keys(items).forEach((date) => {
    let dots = [];
	  let markedData = {};
		items[date].forEach((value) => {
			if (value.type == "Follow Up") {
				dots.push(FollowUp);
			}
			if (value.type == "Accute") {
				dots.push(Accute);
			}
			if (value.type == "New Consult") {
				dots.push(NewConsult);
			}
		});
    markedData["dots"] = dots;
		markeditems[date] = markedData;
	});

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

	// return (
	// 	<View style={{ flex: 1 }}>
	// 		<Agenda
	// 			items={items}
	// 			loadItemsForMonth={loadItems}
	// 			selected={"2021-12-05"}
	// 			renderItem={renderItem}
	// 		/>
	// 	</View>
	// );
	const [modalOpen, setModalOpen] = useState(false);

	// console.log(appointments);
	const addAppointment = (appointment) => {
		appointment.id = Math.random().toString();
		setAppointments((currentAppointments) => {
			return [appointment, ...currentAppointments];
		});
		setModalOpen(false);
	};

	const renderItem = (item) => {
		// console.log(item);
		return (
			<TouchableOpacity
				style={[styles.item, { height: item.height }]}
				onPress={() => Alert.alert(item.name)}
			>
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
				items={items}
				renderItem={renderItem}
				selected={"2021-12-05"}
				pastScrollRange={30}
				futureScrollRange={30}
				loadItemsForMonth={loadItems}
				markingType={"multi-dot"}
				markedDates={markeditems}
				//renderEmptyData={renderEmptyItem}
				// renderEmptyDate={renderEmptyDate}
				// theme={calendarTheme}
			/>
		</ScreenContainer>
	);
};
const styles = StyleSheet.create({
	addbutton: {
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#f5f5f5",
	},
	item: {
		backgroundColor: "white",
		flex: 1,
		borderRadius: 5,
		padding: 10,
		marginRight: 10,
		marginTop: 17,
	},
	name: {
		fontSize: 18,
		fontWeight: "600",
	},
	timing: {
		color: "#FF12FF",
	},
	type: {
		color: "#03A9F4",
	},
	emptyDate: {
		height: 15,
		flex: 1,
		paddingTop: 30,
	},
	modalContent: {
		flex: 1,
		marginTop: 20,
		alignItems: "center",
	},
});
export default DashboardScreen;
