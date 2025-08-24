import { useState } from 'react';
import { Button, Text, View } from 'react-native';
import { ModalView } from 'react-native-multiple-modals';

const TestScreen = () => {  
  const [isVisible, setVisibility] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title='Open modal' onPress={() => setVisibility(true)} />
      {isVisible && (
        <ModalView
          animationType='fade'
          statusBar={{ translucent: true, barStyle: 'dark-content' }}
          backdropColor='rgba(0,0,0,0.5)'
          contentContainerStyle={{
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onRequestDismiss={() => setVisibility(false)}
        >
          <View style={{ width: '100%', height: '100%', backgroundColor: 'red' }}>
            <Text>Hello</Text>
          </View>
        </ModalView>
      )}
    </View>
  );
};

export default TestScreen;