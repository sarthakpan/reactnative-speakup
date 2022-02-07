import * as FileSystem from 'expo-file-system';

const download = () => {
	// console.log('Download Function');
	const path = FileSystem.cacheDirectory + 'test.mp4';
	FileSystem.getInfoAsync(path).then((info) => {
		if (!info.exists) {
			// console.log('Download Triggered', info);
			FileSystem.downloadAsync('http://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', path)
				.then(({ uri }) => {
					console.log('Finished downloading to ', uri);
				})
				.catch((error) => {
					console.error(error);
				});
		}
	});
};
export { download };
