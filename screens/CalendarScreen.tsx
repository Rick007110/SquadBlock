import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Agenda } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';

// Mock JSON feed data
const events = [
  {
    id: 1,
    title: 'Concert in Amsterdam',
    date: '2025-11-21',
    description: 'An amazing live concert featuring top artists.',
    location: { lat: 52.3676, lng: 4.9041 },
    ticketsVerkocht: 150,
    socialBuzz: 800
  },
  {
    id: 2,
    title: 'Festival in Rotterdam',
    date: '2025-11-22',
    description: 'A big music festival with multiple stages.',
    location: { lat: 51.9244, lng: 4.4777 },
    ticketsVerkocht: 200,
    socialBuzz: 1200
  },
  {
    id: 3,
    title: 'Theater Show in Utrecht',
    date: '2025-11-23',
    description: 'A captivating theater performance.',
    location: { lat: 52.0907, lng: 5.1214 },
    ticketsVerkocht: 80,
    socialBuzz: 400
  }
];

const CalendarScreen = () => {
  const navigation = useNavigation();
  const [items, setItems] = useState({});

  React.useEffect(() => {
    const loadItems = (day) => {
      const newItems = {};
      events.forEach(event => {
        if (!newItems[event.date]) {
          newItems[event.date] = [];
        }
        newItems[event.date].push({
          name: event.title,
          ...event
        });
      });
      setItems(newItems);
    };
    loadItems();
  }, []);

  const renderItem = (item) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('EventDetail', { event: item })}
    >
      <Text style={styles.itemTitle}>{item.name}</Text>
      <Text style={styles.itemDesc}>{item.description}</Text>
    </TouchableOpacity>
  );

  const renderEmptyDate = () => (
    <View style={styles.emptyDate}>
      <Text>No events on this date</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.dashboardButton}
        onPress={() => navigation.navigate('Dashboard')}
      >
        <Text style={styles.buttonText}>Go to Dashboard</Text>
      </TouchableOpacity>
      <Agenda
        items={items}
        renderItem={renderItem}
        renderEmptyDate={renderEmptyDate}
        theme={{
          agendaDayTextColor: '#007AFF',
          agendaDayNumColor: '#007AFF',
          agendaTodayColor: '#007AFF',
          agendaKnobColor: '#007AFF'
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  dashboardButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    marginRight: 10,
    marginTop: 17,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  itemDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 5
  },
  emptyDate: {
    height: 15,
    flex: 1,
    paddingTop: 30,
    alignItems: 'center'
  }
});

export default CalendarScreen;