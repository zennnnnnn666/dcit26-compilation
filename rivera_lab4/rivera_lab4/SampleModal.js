
import React from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar
} from 'react-native';

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <View style={styles.container}>

        {/* React Logo */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: 'https://reactnative.dev/img/tiny_logo.png'
            }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* Long Scrollable Text */}
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={true}
        >
          <Text style={styles.paragraph}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation
            ullamco laboris nisi ut aliquip ex ea commodo consequat.

            {'\n\n'}

            Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
            occaecat cupidatat non proident, sunt in culpa qui officia
            deserunt mollit anim id est laborum.

            {'\n\n'}

            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Integer nec odio. Praesent libero. Sed cursus ante dapibus
            diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.

            {'\n\n'}

            Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed
            augue semper porta. Mauris massa. Vestibulum lacinia arcu
            eget nulla. Class aptent taciti sociosqu ad litora torquent
            per conubia nostra.

            {'\n\n'}

            Curabitur sodales ligula in libero. Sed dignissim lacinia
            nunc. Curabitur tortor. Pellentesque nibh. Aenean quam.
            In scelerisque sem at dolor. Maecenas mattis.

            {'\n\n'}

            Proin ut ligula vel nunc egestas porttitor. Morbi lectus
            risus, iaculis vel, suscipit quis, luctus non, massa.
            Fusce ac turpis quis ligula lacinia aliquet.

            {'\n\n'}

            Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt
            sed, euismod in, nibh. Quisque volutpat condimentum velit.

            {'\n\n'}

            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Pellentesque habitant morbi tristique senectus et netus
            et malesuada fames ac turpis egestas.

          </Text>
        </ScrollView>

        {/* Close Button */}
        <TouchableOpacity
          style={styles.closeButton}
          onPress={onClose}
          activeOpacity={0.7}
        >
          <Text style={styles.closeButtonText}>
            CLOSE
          </Text>
        </TouchableOpacity>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
  },

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  image: {
    width: 110,
    height: 110,
  },

  scrollView: {
    flex: 1,
  },

  paragraph: {
    fontSize: 12,
    color: '#222222',
    textAlign: 'justify',
    lineHeight: 16,
  },

  closeButton: {
    alignSelf: 'center',
    backgroundColor: '#F44336',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 3,
    marginTop: 10,
    elevation: 3,
  },

  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
});

