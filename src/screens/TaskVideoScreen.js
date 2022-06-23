import * as React from "react";
import { StyleSheet, Text, View, Dimensions, TouchableOpacity, ScrollView } from 'react-native';
import { Video } from "expo-av";
import { Icon } from "react-native-elements";
import * as FileSystem from 'expo-file-system';

// const data = {
// 	Title: 'Task1: Dr Li Kung',
// 	Url: `${FileSystem.cacheDirectory}test.mp4`,
// 	Instructions: '1. Abcd\n2. Pqrs\n3. Xyz',
// };


const TaskVideoScreen = ({ route }) => {
	const video = React.useRef(null);
	const [status, setStatus] = React.useState({});
	const [mute, setMute] = React.useState(false);
	const [loop, setLoop] = React.useState(false);

	// console.log(FileSystem.cacheDirectory + route.params.t.Url);
	return (
		<View style={styles.container}>
			{/* <Text style={styles.Title}>{route.params.t.Title}</Text> */}

			<Video
				ref={video}
				style={styles.video}
				source={{
					uri: FileSystem.cacheDirectory + route.params.t.Url,
				}}
				useNativeControls
				resizeMode="contain"
				isLooping={loop}
				isMuted={mute}
				onPlaybackStatusUpdate={(status) => setStatus(() => status)}
			/>
			<View style={styles.buttonsContainer}>
				<TouchableOpacity style={styles.buttons} onPress={() => setMute((state) => !state)}>
					<Icon type="material-icons-round" name={mute ? 'volume-up' : 'volume-off'} />
				</TouchableOpacity>
				<TouchableOpacity style={styles.buttons} onPress={() => setLoop((state) => !state)}>
					<Icon type="material-icons-round" name="loop" color={loop ? '#000000' : '#808080'} />
				</TouchableOpacity>
			</View>
			<ScrollView>
			<Text style={styles.head}>Instructions:-</Text>
			<Text style={styles.instructions}>{route.params.t.Instructions}</Text>
			{/* <Text>{route.params.t.doctor_name}</Text> */}
			</ScrollView>
		</View>
	);
};

export default TaskVideoScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		flexDirection: "column",
		justifyContent: "flex-start",
		margin: 20,
	},
	video: {
		// alignSelf: "center",
		width: "auto",
		height: 240,
	},
	Title: {
		fontSize: 25,
		textAlign: "left",
	},
	head: {
		fontSize: 18,
		textAlign: "left",
		color: "#8E97A6",
	},
	instructions: {
		color: "#8E97A6",
		fontSize: 18
	},
	buttonsContainer: {
		flexDirection: "row",
		justifyContent: "flex-start",
		// borderWidth:10,
		// borderColor:"#ff00FF"
	},
	buttons: {
		padding: 10,
	},
});
