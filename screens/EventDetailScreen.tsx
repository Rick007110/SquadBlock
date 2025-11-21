import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const EventDetailScreen = ({ route }: any) => {
  const { event } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.date}>{event.date}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.description}>{event.description}</Text>
        <Text style={styles.stats}>Tickets Sold: {event.ticketsVerkocht}</Text>
        <Text style={styles.stats}>Social Buzz: {event.socialBuzz}</Text>
      </View>
      <View style={styles.mapContainer}>
        <Text style={styles.mapTitle}>Location</Text>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: event.location.lat,
            longitude: event.location.lng,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={event.location}
            title={event.title}
            description={event.description}
          />
        </MapView>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    margin: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333'
  },
  date: {
    fontSize: 16,
    color: '#666',
    marginTop: 5
  },
  details: {
    backgroundColor: 'white',
    padding: 20,
    margin: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginBottom: 15
  },
  stats: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 5
  },
  mapContainer: {
    backgroundColor: 'white',
    margin: 10,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  mapTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 15,
    color: '#333'
  },
  map: {
    height: 200
  }
});

export default EventDetailScreen;