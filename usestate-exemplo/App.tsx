import { useState, useEffect, use } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Button} from 'react-native';

// let count = 0;

export default function App() {

  const [count, setCount] = useState(0);

  function increment() {
    setCount(prev => prev + 1) 
    //console.log(count);
  }

  function decrement() {
    setCount(prev => prev - 1) 
    //console.log(count);
  }

  useEffect(() => {
    //console.log('O valor do count foi alterado para: ', count);
    if (count == 8) {
      alert(`Parabéns! Você chegou ao valor ${count}`);
    }
  }, [count]);

  return (

    <View style={styles.container}>

      <View style={styles.boxNumber}>
        <Text style={styles.number}>{count}</Text>
      </View>


      <View style={styles.boxButton}>

        <TouchableOpacity 
        style={styles.button}
        onPress={() => decrement()}>
          <Text style={styles.textButton}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity 
        style={styles.button}
        onPress={() => increment()}>
          <Text style={styles.textButton}>+</Text>
        </TouchableOpacity>
        
      </View>

      
    
    </View>

  );
}






const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  boxNumber: {
    width: '25%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor:'#DEDEDE',
    marginBottom: 20,
    borderRadius: 10,
  },
  number: {
    fontSize: 40,
    fontWeight: 'bold',
    
  },
  boxButton: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
},
  button: {
    width:80,
    height:80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#116c50ff',
  },
  textButton: {
    fontSize: 20,
    color: '#ffffffff',
    fontWeight: 'bold',
  },
  

});
