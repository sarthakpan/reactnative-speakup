import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Icon } from 'react-native-elements';
import DashboardScreen from '../screens/DashboardScreen';
import TaskScreen from '../screens/TaskScreen';
import SearchScreen from '../screens/SearchScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TaskVideoScreen from '../screens/TaskVideoScreen';
import TaskAudioScreen from '../screens/TaskAudioScreen';
import ROUTES from '../constants/routes';
import ROUTES_TITLE from '../constants/routes_title';
import COLORS from '../constants/colors';
import EditProfileScreen from '../screens/EditProfileScreen';
import AppointmentBookingScreen from '../screens/AppointmentBooking';
import PaymentScreen from '../screens/Payment';
import TransactionScreen from '../screens/TransactionScreen';
import VideoCallScreen from '../screens/VideoCallScreen';

const Tabs = createBottomTabNavigator();
const HomeStack = createStackNavigator();
const TaskStack = createStackNavigator();
const SearchStack = createStackNavigator();
const HistoryStack = createStackNavigator();
const ProfileStack = createStackNavigator();

const DashboardStackScreen = () => (
	<HomeStack.Navigator>
		<HomeStack.Screen name={ROUTES.Dashboard} component={DashboardScreen} options={{ title: 'Appointments' }} />
		<HomeStack.Screen
			name={ROUTES.Booking}
			component={AppointmentBookingScreen}
			options={{ title: 'Appointment Booking' }}
		/>
		<HomeStack.Screen name={ROUTES.Payment} component={PaymentScreen} options={{ title: ROUTES_TITLE.Payment }} />
		<HomeStack.Screen
			name={ROUTES.Transaction}
			component={TransactionScreen}
			options={{ title: ROUTES_TITLE.Transaction }}
		/>
		{/* <HomeStack.Screen name={ROUTES.VideoCall} component={VideoCallScreen} /> */}
	</HomeStack.Navigator>
);

const TaskStackScreen = () => (
	<TaskStack.Navigator>
		<TaskStack.Screen name={ROUTES.Task} component={TaskScreen} options={{ title: 'Task List' }} />
		<TaskStack.Screen
			name={ROUTES.TaskAudio}
			component={TaskAudioScreen}
			options={({ route }) => ({ title: route.params.t.Title })}
		/>
		<TaskStack.Screen
			name={ROUTES.TaskVideo}
			component={TaskVideoScreen}
			options={({ route }) => ({ title: route.params.t.Title })}
		/>
	</TaskStack.Navigator>
);
const SearchStackScreen = () => (
	<SearchStack.Navigator>
		<SearchStack.Screen name={ROUTES.Search} component={SearchScreen} options={{ title: 'Diagnosis' }} />
		<SearchStack.Screen name={ROUTES.Task} component={TaskScreen} options={{ title: 'Task List' }} />
		<SearchStack.Screen
			name={ROUTES.TaskAudio}
			component={TaskAudioScreen}
			options={({ route }) => ({ title: route.params.t.Title })}
		/>
		<SearchStack.Screen
			name={ROUTES.TaskVideo}
			component={TaskVideoScreen}
			options={({ route }) => ({ title: route.params.t.Title })}
		/>
	</SearchStack.Navigator>
);
const HistoryStackScreen = () => (
	<HistoryStack.Navigator>
		<HistoryStack.Screen name={ROUTES.History} component={HistoryScreen} />
	</HistoryStack.Navigator>
);
const ProfileStackScreen = () => (
	<ProfileStack.Navigator>
		<ProfileStack.Screen name={ROUTES.Profile} component={ProfileScreen} />
		<ProfileStack.Screen
			name={ROUTES.EditProfile}
			component={EditProfileScreen}
			options={{ title: ROUTES_TITLE.EditProfile }}
		/>
	</ProfileStack.Navigator>
);

const AppStack = () => {
	return (
		<Tabs.Navigator
			initialRouteName={ROUTES.Task + 'Tab'}
			screenOptions={{
				showLabel: false,
				headerShown: false,
				tabBarHideOnKeyboard: true,
			}}
		>
			<Tabs.Screen
				name={ROUTES.Dashboard + 'Tab'}
				component={DashboardStackScreen}
				options={{
					title: ROUTES_TITLE.Dashboard,
					tabBarIcon: ({ focused, color, size }) => (
						<Icon type="material-icons" name="home" color={focused ? COLORS.GREEN : COLORS.GREY} />
					),
				}}
			/>

			{/* <Tabs.Screen
				name={ROUTES.Task + 'Tab'}
				component={TaskStackScreen}
				options={{
					title: ROUTES_TITLE.Task,
					tabBarIcon: ({ focused, color, size }) => (
						<Icon
							type="material-icons-round"
							name="visibility"
							color={focused ? COLORS.GREEN : COLORS.GREY}
						/> //document_scanner
					),
				}}
			/> */}

			<Tabs.Screen
				name={ROUTES.Search + 'Tab'}
				component={SearchStackScreen}
				options={{
					title: ROUTES_TITLE.Search,
					tabBarIcon: ({ focused, color, size }) => (
						<Icon type="material-icons" name="search" color={focused ? COLORS.GREEN : COLORS.GREY} />
					),
				}}
			/>
			{/* <Tabs.Screen
				name={ROUTES.History + 'Tab'}
				component={HistoryStackScreen}
				options={{
					title: ROUTES_TITLE.History,
					tabBarIcon: ({ focused, color, size }) => (
						<Icon type="material-icons" name="history" color={focused ? COLORS.GREEN : COLORS.GREY} />
					),
				}}
			/> */}
			<Tabs.Screen
				name={ROUTES.Profile + 'Tab'}
				component={ProfileStackScreen}
				options={{
					title: ROUTES_TITLE.Profile,
					tabBarIcon: ({ focused, color, size }) => (
						<Icon type="material-icons" name="logout" color={focused ? COLORS.GREEN : COLORS.GREY} /> //supervised_user_circle
					),
				}}
			/>
		</Tabs.Navigator>
	);
};
export default AppStack;
