import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

const Row = ({icon, label, value}) => (
  <View style={styles.row}>
    <View style={styles.left}>
      <Text style={styles.label}>
        {icon} {label}
      </Text>
    </View>
    <Text style={styles.value} numberOfLines={2}>
      {value ?? '-'}
    </Text>
  </View>
);

const LoadingDetails = ({route}) => {
  const {loadingData} = route.params;

  return (
    <>
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" backgroundColor="#2596be" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🚚 Loading Trip Details</Text>
        <Text style={styles.subTitle}>GP No: {loadingData?.LrNo}</Text>
      </View>

      {/* DETAILS CARD */}
      <View style={styles.card}>
        <Row icon="🆔" label="Trip ID" value={loadingData.Id} />
        <Row icon="📦" label="DO Number" value={loadingData.SectorDoNumber} />
        <Row icon="📜" label="Work Order" value={loadingData.OrderNo} />
        <Row icon="🏢" label="Client" value={loadingData.ClientName} />

        <Row icon="📍" label="Source" value={loadingData.SourceLocationName} />
        <Row
          icon="🚩"
          label="Destination"
          value={loadingData.DestinationLocationName}
        />

        <Row icon="🧱" label="Material" value={loadingData.MaterialName} />
        <Row icon="🚛" label="Vehicle No" value={loadingData.VehicleNo} />
        <Row icon="👤" label="Owner" value={loadingData.OwnerName} />

        <Row
          icon="⚖️"
          label="Net Weight"
          value={`${loadingData.NetWt} MT`}
        />

        <Row
          icon="📅"
          label="Load Date"
          value={new Date(loadingData.LoadDate).toLocaleDateString('en-GB')}
        />

        <Row icon="⛽" label="Diesel (Ltr)" value={loadingData.DieselLtr} />
        <Row icon="💰" label="Diesel Rate" value={`₹ ${loadingData.DieselRate}`} />
        <Row
          icon="💵"
          label="Cash Advance"
          value={`₹ ${loadingData.CashAdvance}`}
        />

        <Row
          icon="🕒"
          label="Created On"
          value={new Date(loadingData.InsertDate).toLocaleString()}
        />

        <Row
          icon="✅"
          label="App Created"
          value={loadingData.IsApp ? 'Yes' : 'No'}
        />
      </View>
    </ScrollView>
     <Text style={styles.footerText}>© Universal Logistics</Text>
     </>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
  },

  header: {
    backgroundColor: '#2596be',
    padding: 20,
    paddingTop: 35,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 15,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },

  subTitle: {
    fontSize: 18,
    color: '#e8f4fb',
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 20,
    padding: 18,
    elevation: 5,
    shadowColor: '#000',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: 0.4,
    borderColor: '#e0e0e0',
  },

  left: {
    width: '45%',
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },

  value: {
    width: '55%',
    fontSize: 16,
    color: '#222',
    textAlign: 'left',
  },
   footerText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 10,
  },
});

export default LoadingDetails;
