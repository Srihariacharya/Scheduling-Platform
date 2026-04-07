import React, { useState, useContext } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  Alert 
} from 'react-native';
import { Star, Clock, ChevronLeft, Calendar } from 'lucide-react-native';
import { BookingContext } from '../context/BookingContext';

const ProviderDetailsScreen = ({ route, navigation }) => {
  const { provider } = route.params;
  const [selectedSlot, setSelectedSlot] = useState(null);
  const { bookAppointment } = useContext(BookingContext);

  const handleBooking = async () => {
    if (!selectedSlot) {
      Alert.alert('Selection Required', 'Please select a time slot to continue.');
      return;
    }

    try {
      await bookAppointment(provider, 'Today', selectedSlot);
      Alert.alert(
        'Success!',
        `Your appointment with ${provider.name} at ${selectedSlot} has been confirmed.`,
        [{ text: 'View Appointments', onPress: () => navigation.navigate('My Bookings') }]
      );
    } catch (e) {
      Alert.alert('Booking Failed', 'Something went wrong. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: provider.image }} style={styles.image} />
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.name}>{provider.name}</Text>
              <Text style={styles.specialty}>{provider.specialty}</Text>
            </View>
            <View style={styles.priceBadge}>
              <Text style={styles.priceLabel}>Hourly Rate</Text>
              <Text style={styles.priceText}>{provider.hourlyRate}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <Text style={styles.statText}>{provider.rating} ({provider.reviews} reviews)</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{provider.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Slots (Today)</Text>
            <View style={styles.slotsContainer}>
              {provider.slots.map(slot => (
                <TouchableOpacity
                  key={slot}
                  style={[
                    styles.slotButton,
                    selectedSlot === slot && styles.slotButtonActive
                  ]}
                  onPress={() => setSelectedSlot(slot)}
                >
                  <Clock size={16} color={selectedSlot === slot ? '#fff' : '#64748b'} />
                  <Text style={[
                    styles.slotText,
                    selectedSlot === slot && styles.slotTextActive
                  ]}>{slot}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <SafeAreaView style={styles.footer}>
        <TouchableOpacity style={styles.bookButton} onPress={handleBooking}>
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#f1f5f9',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    marginTop: -20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 4,
  },
  specialty: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: '600',
  },
  priceBadge: {
    padding: 10,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  priceLabel: {
    fontSize: 10,
    color: '#64748b',
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  priceText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1e293b',
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#64748b',
  },
  slotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  slotButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  slotButtonActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
    elevation: 4,
    shadowColor: '#3b82f6',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  slotText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  slotTextActive: {
    color: '#fff',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    backgroundColor: '#fff',
  },
  bookButton: {
    height: 56,
    backgroundColor: '#3b82f6',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default ProviderDetailsScreen;
