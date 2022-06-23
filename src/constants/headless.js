import * as FileSystem from 'expo-file-system';

const download = () => {
	// console.log('Download Function');
	const urls = [
		'http://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4',
		'https://firebasestorage.googleapis.com/v0/b/speakup-3e376.appspot.com/o/speech_delay.mp4?alt=media&token=b4d24c94-7f4a-4719-b311-33650e9b8a5a',
		'https://firebasestorage.googleapis.com/v0/b/speakup-3e376.appspot.com/o/parkinson.mp4?alt=media&token=9a26466a-7f19-4fa7-ad82-642125c0db0e',
	];
	urls.forEach((url) => {
		const path = FileSystem.cacheDirectory + url.split('/').reverse()[0].split('?')[0];
		FileSystem.getInfoAsync(path).then((info) => {
			if (!info.exists) {
				// console.log('Download Triggered', info);
				FileSystem.downloadAsync(url, path)
					.then(({ uri }) => {
						console.log('Finished downloading to ', uri);
					})
					.catch((error) => {
						console.error(error);
					});
			}
		});
	});
};

export { download };
