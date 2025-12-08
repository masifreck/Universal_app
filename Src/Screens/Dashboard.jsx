import React, { useEffect ,useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  ScrollView,
  LogBox,BackHandler,Alert
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import NetworkError from './NetworkError';
import { baseColor1, textColor } from '../Components/constant';

const Dashboard = ({ navigation }) => {
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        Alert.alert(
          'Exit App',
          'Are you sure you want to exit from Universal Logistics App?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Yes',
              onPress: () => BackHandler.exitApp(),
            },
          ],
        );

        return true; // ✅ prevent default back action
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, []),
  );
  useEffect(() => {
    LogBox.ignoreLogs([
      '`new NativeEventEmitter()` was called with a non-null argument',
    ]);
  }, []);

  const ActionCard = ({ title, subtitle, icon, onPress }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.iconWrapper}>
        <Image source={icon} style={styles.icon} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSub}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

 return (
  <AlertNotificationRoot>
    <NetworkError />
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={baseColor1} />

      {/* COLORFUL HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require('../Assets/Images/company-logo.png')}
            style={styles.logo}
          />
          <View>
            <Text style={styles.companyName}>Universal Logistics</Text>
            <Text style={styles.headerSub}>Dashboard</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => {
            AsyncStorage.clear();
            navigation.replace('Login');
          }}>
          <Image
            source={require('../Assets/Images/logout.png')}
            style={styles.logoutIcon}
          />
        </TouchableOpacity>
      </View>

      {/* CONTENT */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Operations</Text>

        <ActionCard
          color="#2563EB"
          title="Loading"
          subtitle="Create & manage trips"
          icon={require('../Assets/Images/FG-loading.png')}
          onPress={() => navigation.navigate('createloading')}
        />

        <ActionCard
          color="#F59E0B"
          title="Loading Status"
          subtitle="Track & update status"
          icon={require('../Assets/Images/unloading.png')}
          onPress={() => navigation.navigate('mainloadingscreen')}
        />
      </ScrollView>
      <Text style={styles.footerText}>© Universal Logistics</Text>
    </View>
  </AlertNotificationRoot>
);


};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  /* HEADER */
  header: {
    height: 150,
    paddingHorizontal: 20,
    paddingBottom: 60,
    backgroundColor: '#0F4C75',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },

  companyName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  },

  headerSub: {
    fontSize: 15,
    color: '#E0ECFF',
    marginTop: 2,
  },

  logoutIcon: {
    width: 30,
    height: 30,
    tintColor: '#FFFFFF',
    marginTop: -20,
  },

  /* CONTENT */
  content: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 30,
    gap: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F4C75',
    marginBottom: 5,
  },

  /* ACTION CARD */
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 6},
    borderLeftWidth: 6, // ✅ COLOR ACCENT
    marginTop:10
  },

  iconWrapper: {
    width: 74,
    height: 74,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },

  icon: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },

  cardSub: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 4,
  },
   footerText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 10,
  },
});



export default Dashboard;
