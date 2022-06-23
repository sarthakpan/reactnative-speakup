import React, { useState } from 'react';
import { TouchableOpacity, TouchableHighlight } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import { Card, Badge } from 'react-native-elements';
import ROUTES from '../constants/routes';
import ScreenContainer from '../screens/ScreenContainer';
import * as FileSystem from 'expo-file-system';
import { useEffect } from 'react';
import { store } from '../constants/firebase';

// const tasks = [
// 	{
// 		index: '1',
// 		doctor_name: 'Dr Li Kung',
// 		duration: '4 mins',
// 		details: 'lorem dummy',
// 		status: 'In Progress',
// 		Title: 'Task1: Dr Li Kung',
// 		Url: `${FileSystem.cacheDirectory}test.mp4`,
// 		Instructions: '1. Abcd\n2. Pqrs\n3. Xyz',
// 		badge_status: 'warning',
// 		color_id: 'yellow',
// 		type: 'video',
// 	},
// 	{
// 		index: '2',
// 		doctor_name: 'Dr Li Kung',
// 		duration: '40 mins',
// 		details: 'habi jabi',
// 		status: 'Not Started',
// 		Title: 'Task2: Dr Li Kung',
// 		Url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
// 		Thumbnail: 'https://imgsv.imaging.nikon.com/lineup/dslr/df/img/sample/img_01.jpg',
// 		Instructions: '1. Abcd\n2. Pqrs\n3. Xyz',
// 		badge_status: 'error',
// 		color_id: 'red',
// 		type: 'audio',
// 	},
// 	{
// 		index: '3',
// 		doctor_name: 'Dr Li Kung',
// 		duration: '40 mins',
// 		details: 'habi jabi',
// 		status: 'Completed',
// 		Title: 'Task3: Dr Li Kung',
// 		Url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
// 		Thumbnail: 'https://imgsv.imaging.nikon.com/lineup/dslr/df/img/sample/img_01.jpg',
// 		Instructions: '1. Abcd\n2. Pqrs\n3. Xyz',
// 		badge_status: 'success',
// 		color_id: 'green',
// 		type: 'audio',
// 	},
// 	{
// 		index: '4',
// 		doctor_name: 'Dr Li Kung',
// 		duration: '400 mins',
// 		details: 'habi jabi',
// 		status: 'Not Started',
// 		Title: 'Task4: Dr Li Kung',
// 		Url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
// 		Thumbnail: 'https://imgsv.imaging.nikon.com/lineup/dslr/df/img/sample/img_01.jpg',
// 		Instructions: '1. Abcd\n2. Pqrs\n3. Xyz',
// 		badge_status: 'error',
// 		color_id: 'red',
// 		type: 'audio',
// 	},
// ];

const styling = {
	red: { color: 'red' },
	yellow: { color: 'darkorange' },
	green: { color: 'green' },
};

const TaskScreen = ({ navigation, route }) => {
	const [tasks,setTasks]= useState([]);
	useEffect(() => {
		store
			.collection('departments')
			.doc(route.params)
			.get()
			.then((res) => {
				// console.log(res.data().tasks);
				setTasks(res.data().tasks);
			});
	}, []);
	console.log(route.params);
	return (
		<ScreenContainer>
			{tasks.map((t, i) => {
				// console.log(tasks);
				return (
					<TouchableOpacity
						key={i}
						onPress={() => navigation.push(t.type == 'audio' ? ROUTES.TaskAudio : ROUTES.TaskVideo, { t })}
					>
						<Card containerStyle={{ padding: 10 }}>
							<Text>
								{/* Task {t.index} : {t.doctor_name} */}
								{t.Title}
							</Text>
							<Text style={styling[t.color_id]}>Estimated duration: {t.duration}</Text>
							{/* map not working in inside style for custom color */}
							<Text>{t.details}</Text>
							<Badge
								status={t.badge_status}
								size="large"
								containerStyle={{ position: 'absolute', top: 1, right: 5 }}
							/>
							{/* map not working in inside style for custom color */}
							<Text style={styling[t.color_id]}>Status : {t.status}</Text>
						</Card>
					</TouchableOpacity>
				);
			})}
			<TouchableHighlight
				style={styles.button}
				onPress={() => {
					navigation.navigate(ROUTES.Booking);
				}}
			>
				<Text style={styles.buttonText}>Book a Consultant</Text>
			</TouchableHighlight>
		</ScreenContainer>
	);
};

export default TaskScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	buttonText: {
		color: COLORS.WHITE,
		fontSize: 18,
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
});
