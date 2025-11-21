import React from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { BarChart, LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

// Mock data from events
const events = [
  { title: 'Concert in Amsterdam', ticketsVerkocht: 150, socialBuzz: 800 },
  { title: 'Festival in Rotterdam', ticketsVerkocht: 200, socialBuzz: 1200 },
  { title: 'Theater Show in Utrecht', ticketsVerkocht: 80, socialBuzz: 400 }
];

const DashboardScreen = () => {
  const ticketsData = {
    labels: events.map(e => e.title.substring(0, 10)), // Shorten labels
    datasets: [{
      data: events.map(e => e.ticketsVerkocht)
    }]
  };

  const buzzData = {
    labels: events.map(e => e.title.substring(0, 10)),
    datasets: [{
      data: events.map(e => e.socialBuzz)
    }]
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#007AFF'
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Tickets Sold</Text>
        <BarChart
          data={ticketsData}
          width={screenWidth - 40}
          height={220}
          chartConfig={chartConfig}
          style={styles.chart}
        />
      </View>

      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Social Buzz</Text>
        <LineChart
          data={buzzData}
          width={screenWidth - 40}
          height={220}
          chartConfig={chartConfig}
          style={styles.chart}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20
  },
  chartContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center'
  },
  chart: {
    borderRadius: 10
  }
});

export default DashboardScreen;