import React, { useState,useRef } from "react";
import { StyleSheet, Text, View, Image, SafeAreaView, TouchableOpacity, Button, ScrollView } from 'react-native';
// import Slider from "react-native-slider";
import { Video } from "expo-av";
import FontAwesome from "react-native-vector-icons/FontAwesome";

// const data = {
// 	Title: "Task2: Dr Li Kung",
// 	Url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
// 	Thumbnail:
// 		"https://imgsv.imaging.nikon.com/lineup/dslr/df/img/sample/img_01.jpg",
// 	Instructions: "1. Abcd\n2. Pqrs\n3. Xyz",
// };

const TaskAudioScreen = ({ route }) => {
	const video = useRef(null);
	const [status, setStatus] = React.useState({});
    function PlayButton(props) {
	return (
		<TouchableOpacity
			style={styles.playButtonContainer}
			onPress={props.onPress}
		>
			<FontAwesome name={props.state} size={20} color="#3D425C" />
		</TouchableOpacity>
	);
}

	return (
		<SafeAreaView style={styles.container}>
			{/* <View style={styles.trackname}>
				<Text style={[styles.textDark, { fontSize: 20, fontWeight: '500' }]}>{route.params.t.Title}</Text>
			</View> */}
			<View style={{ alignItems: 'center' }}>
				<Image
					style={styles.Thumbnail}
					source={{
						uri: route.params.t.Thumbnail,
					}}
				/>

				<Video
					ref={video}
					style={styles.cover}
					source={{
						uri: route.params.t.Url,
					}}
					audioOnly
					useNativeControls
					// isLooping={loop}
					// isMuted={mute}
					onPlaybackStatusUpdate={(status) => setStatus(() => status)}
				/>
			</View>
			{/* <View style={styles.seekbar}>
				<Slider
					minimumValue={0}
					maximumValue={100}
					trackStyle={styles.track}
					thumbStyle={styles.thumb}
					value={percent}
					minimumTrackTintColor="#93A8B3"
					onValueChange={(seconds) => changeTime(seconds)}
				/>
				<View style={styles.inprogress}>
					<Text style={[styles.textLight, styles.timeStamp]}>
						{!inprogress
							? timeElapsed
							: audioRecorderPlayer.mmssss(
									Math.floor(timeElapsed)
						)}
					</Text>
					<Text style={[styles.textLight, styles.timeStamp]}>
						{!inprogress
							? duration
							: audioRecorderPlayer.mmssss(Math.floor(duration))}
					</Text>
				</View>
			</View> */}

			<View style={styles.buttonContainer}>
				<TouchableOpacity onPress={() => onBackward()}>
					<FontAwesome name="backward" size={20} color="#93A8B3" />
				</TouchableOpacity>
				<TouchableOpacity
					style={styles.playButtonContainer}
					onPress={() => (status.isPlaying ? video.current.pauseAsync() : video.current.playAsync())}
				>
					<FontAwesome name={status.isPlaying ? 'pause' : 'play'} size={20} color="#3D425C" />
				</TouchableOpacity>
				<TouchableOpacity onPress={() => onForward()}>
					<FontAwesome name="forward" size={20} color="#93A8B3" />
				</TouchableOpacity>
			</View>
			<ScrollView style={styles.titleContainer}>
				<Text style={[styles.text, { fontSize: 18 }]}>Instructions:-</Text>
				<Text style={styles.instructions}>{route.params.t.Instructions}</Text>
			</ScrollView>
		</SafeAreaView>
	);
};

export default TaskAudioScreen;
const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	textLight: {
		color: '#B6B7BF',
	},
	text: {
		color: '#8E97A6',
	},
	titleContainer: { marginLeft: 15, marginTop: 20 },
	textDark: {
		color: '#3D425C',
	},
	buttonContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		padding: 10,
	},
	coverContainer: {
		marginTop: 32,
		width: 250,
		// height: 250,
		shadowColor: '#5D3F6A',
		shadowOffset: { height: 15 },
		shadowRadius: 8,
		shadowOpacity: 0.3,
	},
	cover: {
		opacity: 0,
		// borderRadius: 125,
	},
	Thumbnail: {
		// flex: ,
		width: 350,
		height: 200,
		borderWidth: 10,
		// borderColor: "#ff00FF",
		// opacity: 5,
		zIndex: 100,
	},
	track: {
		height: 5,
		borderRadius: 1,
		backgroundColor: '#FFF',
	},
	thumb: {
		width: 10,
		height: 10,
		backgroundColor: '#3D425C',
	},
	timeStamp: {
		fontSize: 11,
		fontWeight: '500',
	},
	seekbar: { margin: 32 },
	inprogress: {
		marginTop: -12,
		flexDirection: 'row',
		justifyContent: 'space-between',
	},
	trackname: { alignItems: 'center', marginTop: 32 },
	playButtonContainer: {
		backgroundColor: '#FFF',
		borderColor: 'rgba(93, 63, 106, 0.2)',
		borderWidth: 8,
		width: 64,
		height: 64,
		borderRadius: 32,
		alignItems: 'center',
		justifyContent: 'center',
		marginHorizontal: 16,
		shadowColor: '#5D3F6A',
		shadowRadius: 30,
		shadowOpacity: 0.5,
	},
	instructions: {
		color: '#8E97A6',
		fontSize: 18,
	},
});
