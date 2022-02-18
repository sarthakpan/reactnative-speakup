import React from 'react';
import { View, FlatList, StyleSheet, Text, TouchableWithoutFeedback } from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import { Dimensions } from 'react-native';
import COLORS from '../constants/colors';
import ROUTES from '../constants/routes';
import { LinearGradient } from 'expo-linear-gradient';

const DATA = [
	{
		id: '1',
		title: 'Stroke',
	},
	{
		id: '2',
		title: 'Parkinson',
	},
	{
		id: '3',
		title: 'Voice Problem',
	},
	{
		id: '4',
		title: 'Stammering',
	},
	{
		id: '5',
		title: 'Speech Delay',
	},
	{
		id: '6',
		title: 'Articulation Error',
	},
];

const SearchScreen = ({ navigation }) => {
	const renderItem = ({ item }) => (
		<TouchableWithoutFeedback onPress={() => navigation.push(ROUTES.Task, item.title)}>
			<View style={[styles.listItem, styles.elevation]}>
			<LinearGradient colors={['#43D4FF', '#38ABFD', '#2974FA']} style={styles.gradient}>
				<View style={[styles.listItem]}>
					<Text style={styles.title}>{item.title}</Text>
					{/* <Image style={styles.image} source={{ uri: item.image }} /> */}
					{/* <Text style={styles.price}>{item.price} zł</Text> */}
				</View>
			</LinearGradient>
			</View>
		</TouchableWithoutFeedback>
	);
	return (
		<ScreenContainer>
			<View style={styles.container}>
				<Text style={styles.header}>Choose You Issue</Text>
				<View style={styles.list}>
					<FlatList data={DATA} renderItem={renderItem} keyExtractor={(item) => item.id} numColumns={2} />
				</View>
			</View>
		</ScreenContainer>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		// margin: '10%',
		padding: '2%',
		backgroundColor: 'white',
	},
	gradient: {
		// flex: 0.4,
		justifyContent: 'center',
		alignItems: 'center',
		borderRadius: 100,
		height: Dimensions.get('window').width / 2.6,
		width: Dimensions.get('window').width / 2.6,
	},
	title: {
		fontSize: 18,
		textAlign: 'center',
		width: '100%',
		// color: COLORS.GREY,
		color: 'white',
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

export default SearchScreen;
