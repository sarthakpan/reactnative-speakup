import React from 'react';
import { View, FlatList, StyleSheet, Text, TouchableWithoutFeedback } from 'react-native';
import ScreenContainer from '../screens/ScreenContainer';
import { Dimensions } from 'react-native';
import COLORS from '../constants/colors';

const DATA = [
	{
		id: '1',
		title: 'Stoke',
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

const SearchScreen = () => {
	const renderItem = ({ item }) => (
		<TouchableWithoutFeedback onPress={() => console.log(item)}>
			<View style={styles.listItem}>
				<Text style={styles.title}>{item.title}</Text>
				{/* <Image style={styles.image} source={{ uri: item.image }} /> */}
				{/* <Text style={styles.price}>{item.price} zł</Text> */}
			</View>
		</TouchableWithoutFeedback>
	);
	return (
		<ScreenContainer style={styles.container}>
			<Text>SEARCH SCREEN</Text>
			<View style={styles.list}>
				<FlatList data={DATA} renderItem={renderItem} keyExtractor={(item) => item.id} numColumns={2} />
			</View>
		</ScreenContainer>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		margin: '10%',
	},
	title: {
		fontSize: 18,
		textAlign: 'center',
		width: '100%',
		color: COLORS.GREY,
	},
	listItem: {
		height: Dimensions.get('window').width / 2.6,
		width: Dimensions.get('window').width / 2.6,
		// backgroundColor: COLORS.GREY,
		borderColor: COLORS.GREEN,
		borderWidth: 2,
		borderRadius: 100,
		margin: 18,
		alignItems: 'center',
		justifyContent: 'center',
	},
	list: {
		alignItems: 'center',
	},
});

export default SearchScreen;
