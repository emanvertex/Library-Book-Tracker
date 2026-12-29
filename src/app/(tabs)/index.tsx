import { Button, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Open PSL Fan Zone" onPress={() => router.push('/psl')} />
      </View>

      <View style={{ marginTop: 20 }}>
        <Button title="Open Library Tracker" onPress={() => router.push('/library')} />
      </View>
    </View>
  );
}
// Task 1: Student Biodata print (aap ke notes wala code)
/*import { View, Text } from 'react-native';
export default function MyApp() {
  let age = 20;
  let n = 'Eman';
  let d = 'Computer Science';
  let st = 'Mam Bushra';
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontWeight: 'bold' }}>Name: {n}</Text>
      <Text style={{ fontWeight: 'bold' }}>Age: {age}</Text>
      <Text style={{ fontWeight: 'bold' }}>Department: {d}</Text>
      <Text style={{ fontWeight: 'bold' }}>Incharge: {st}</Text>
    </View>
  );
}
*/


// Task 2: Sum and Difference of 2 numbers in 3 box layout (fixed numbers)
/*import { Text, View } from 'react-native';
export default function MyApp() {
  let num1 = 10;
  let num2 = 5;
  let sum = num1 + num2;
  let difference = num1 - num2;
  return (
    <View style={{ flex: 1, backgroundColor: 'white', padding: 100 }}>
      <View style={{ flex: 1, backgroundColor: 'grey', justifyContent: 'flex-start', alignItems: 'center' }}>
        <Text style={{ fontSize: 22 }}>Num1:{num1}</Text>
        <Text style={{ fontSize: 22 }}>Num2:{num2}</Text>
      </View>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ flex: 1, backgroundColor: 'blue', justifyContent: 'flex-start', alignItems: 'center' }}>
          <Text style={{ fontSize: 22 }}>Sum</Text>
          <Text style={{ fontSize: 22 }}>{sum}</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: 'purple', justifyContent: 'flex-start', alignItems: 'center' }}>
          <Text style={{ fontSize: 22 }}>Difference</Text>
          <Text style={{ fontSize: 22 }}>{difference}</Text>
        </View>
      </View>
    </View>
  );
}
*/


// Task 3: Accept a message in a TextInput and display it using useState
// (built-in props: onChangeText and value)
/*import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
export default function MyApp() {
  const [message, setMessage] = useState('');
  return (
    <View>
      <TextInput
        style={{ height: 70, margin: 20, borderWidth: 4, padding: 10 }}
        onChangeText={setMessage}
        value={message}
        placeholder="Enter message"
      />
      <Text>Message: {message}</Text>
    </View>
  );
}
*/


// Task 4: Same as 2nd, but take the 2 numbers from the user (useState + TextInput)
/*import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
export default function MyApp() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  let sum = Number(num1) + Number(num2);
  let difference = Number(num1) - Number(num2);
  return (
    <View style={{ flex: 1, backgroundColor: 'white', padding: 100 }}>
      <View style={{ flex: 2, backgroundColor: 'grey', justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
          <Text style={{ fontSize: 20, marginRight: 10 }}>Num 1:</Text>
          <TextInput
            style={{ height: 40, width: 90, backgroundColor: 'white', padding: 5 }}
            onChangeText={setNum1}
            value={num1}
            keyboardType="numeric"
          />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
          <Text style={{ fontSize: 20, marginRight: 10 }}>Num 2:</Text>
          <TextInput
            style={{ height: 40, width: 90, backgroundColor: 'white', padding: 5 }}
            onChangeText={setNum2}
            value={num2}
            keyboardType="numeric"
          />
        </View>
      </View>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ flex: 1, backgroundColor: 'blue', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 22, color: 'white' }}>Sum</Text>
          <Text style={{ fontSize: 22, color: 'white' }}>{sum}</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: 'purple', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 22, color: 'white' }}>Difference</Text>
          <Text style={{ fontSize: 22, color: 'white' }}>{difference}</Text>
        </View>
      </View>
    </View>
  );
}
*/


// Task 5: StyleSheet (3 steps: import, create outside the component, use by name)
/*import { View, TextInput, StyleSheet } from 'react-native';
export default function MyApp() {
  return (
    <View>
      <TextInput style={styles.input} placeholder="Enter your name" />
    </View>
  );
}
const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});
*/


// Task 6: Button + onPress (3 state variables: num1, num2, result)
/*import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
export default function MyApp() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');
  const Addition = () => {
    setResult(Number(num1) + Number(num2));
  };
  const Difference = () => {
    setResult(Number(num1) - Number(num2));
  };
  return (
    <View style={{ padding: 40 }}>
      <TextInput style={{ borderWidth: 1, margin: 8, padding: 8 }} onChangeText={setNum1} value={num1} keyboardType="numeric" />
      <TextInput style={{ borderWidth: 1, margin: 8, padding: 8 }} onChangeText={setNum2} value={num2} keyboardType="numeric" />
      <Button title="Sum" onPress={Addition} />
      <Button title="Difference" onPress={Difference} />
      <Text>Result: {result}</Text>
    </View>
  );
}
*/


// Task 7: TouchableOpacity (Difference) + Button with arrow function (Sum)
/*import { useState } from 'react';
import { Button, Text, TextInput, TouchableOpacity, View } from 'react-native';
export default function MyApp() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');
  const difference = () => {
    setResult(Number(num1) - Number(num2));
  };
  return (
    <View style={{ padding: 40 }}>
      <TextInput style={{ borderWidth: 1, margin: 8, padding: 8 }} onChangeText={setNum1} value={num1} keyboardType="numeric" />
      <TextInput style={{ borderWidth: 1, margin: 8, padding: 8 }} onChangeText={setNum2} value={num2} keyboardType="numeric" />
      <Button
        title="Sum"
        onPress={() => setResult(Number(num1) + Number(num2))}
      />
      <TouchableOpacity
        onPress={difference}
        style={{
          backgroundColor: 'red',
          padding: 15,
          margin: 15,
          width: 150,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white', fontSize: 18 }}>Difference</Text>
      </TouchableOpacity>
      <Text>Result: {result}</Text>
    </View>
  );
}
*/


// Task 8: Image add
// Internet image: source={{ uri: '...' }}   |   File in project: source={require('../assets/images/icon.png')}
/*import { Image, View } from 'react-native';
export default function MyApp() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={{ height: 30, width: 40 }}
      />
          </View>
  );
}
*/
//local image (file apne project mein rakho):
//<Image source={require('../assets/images/icon.png')} style={{ height: 30, width: 40 }} /> 


// Counter, Level 1 (lecture): state, handler, screen
/*import { useState } from 'react';
import { View, Text, Button } from 'react-native';
export default function Counter() {
  const [count, setCount] = useState(0);
  const handleAdd = () => {
    setCount(count + 1);
  };
  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Add" onPress={handleAdd} />
    </View>
  );
}
*/


// Counter, Level 2 (lecture): Add, Subtract, Reset (ek state variable, 3 handlers)
/*import { useState } from 'react';
import { View, Text, Button } from 'react-native';
export default function Counter() {
  const [count, setCount] = useState(0);
  const handleAdd = () => setCount(count + 1);
  const handleSubtract = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const handleReset = () => setCount(0);
  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Add" onPress={handleAdd} />
      <Button title="Subtract" onPress={handleSubtract} />
      <Button title="Reset" onPress={handleReset} />
    </View>
  );
}
*/


// Counter, Level 3 (practice): stop at a maximum (10) and show a message
/*import { useState } from 'react';
import { View, Text, Button } from 'react-native';
export default function Counter() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');
  const handleAdd = () => {
    if (count < 10) {
      setCount(count + 1);
      setMessage('');
    } else {
      setMessage('Maximum reached');
    }
  };
  return (
    <View>
      <Text>Count: {count}</Text>
      <Text>{message}</Text>
      <Button title="Add" onPress={handleAdd} />
    </View>
  );
}
*/


// Example: Show or Hide (boolean state, ! and &&)
/*import { useState } from 'react';
import { View, Text, Button } from 'react-native';
export default function MyApp() {
  const [show, setShow] = useState(false);
  return (
    <View>
      <Button
        title={show ? 'Hide' : 'Show'}
        onPress={() => setShow(!show)}
      />
      {show && <Text>Welcome to the course!</Text>}
    </View>
  );
}
*/


// Mobile Wallet, Level 1: Recharge button adds Rs. 50 (balance starts at Rs. 100)
// Finished early: Reset button
/*import { useState } from 'react';
import { View, Text, Button } from 'react-native';
export default function Wallet() {
  const [balance, setBalance] = useState(100);
  const handleRecharge = () => {
    setBalance(balance + 50);
  };
  const handleReset = () => {
    setBalance(100);
  };
  return (
    <View>
      <Text>Mobile Wallet</Text>
      <Text>Balance: Rs. {balance}</Text>
      <Button title="Recharge" onPress={handleRecharge} />
      <Button title="Reset" onPress={handleReset} />
    </View>
  );
}
*/


// Mobile Wallet task sheet, Level 2: Pay takes Rs. 20 off.
// If balance is below Rs. 20: balance does not change, show "Not enough balance" (red)
/*import { useState } from 'react';
import { View, Text, Button } from 'react-native';
export default function Wallet() {
  const [balance, setBalance] = useState(100);
  const [message, setMessage] = useState('');
  const handlePay = () => {
    if (balance < 20) {
      setMessage('Not enough balance');
    } else {
      setBalance(balance - 20);
      setMessage('');
    }
  };
  return (
    <View>
      <Text>Mobile Wallet</Text>
      <Text>Balance: Rs. {balance}</Text>
      <Text style={{ color: 'red' }}>{message}</Text>
      <Button title="Pay Rs. 20" onPress={handlePay} />
    </View>
  );
}
*/


// Mobile Wallet (task sheet Level 3 / lecture Level 2): type the amount to recharge
// Finished early: show "Enter an amount" when the box is empty
/*import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
export default function Wallet() {
  const [balance, setBalance] = useState(100);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const handleRecharge = () => {
    if (amount === '') {
      setMessage('Enter an amount');
    } else {
      setBalance(balance + Number(amount));
      setAmount('');
      setMessage('');
    }
  };
  return (
    <View>
      <Text>Mobile Wallet</Text>
      <Text>Balance: Rs. {balance}</Text>
      <TextInput
        placeholder="Amount"
        onChangeText={setAmount}
        value={amount}
      />
      <Text>{message}</Text>
      <Button title="Recharge" onPress={handleRecharge} />
    </View>
  );
}
*/


// Mobile Wallet, lecture Level 3: a limit (Rs. 500)
/*import { useState } from 'react';
import { View, Text, Button } from 'react-native';
export default function Wallet() {
  const [balance, setBalance] = useState(100);
  const [message, setMessage] = useState('');
  const handleRecharge = () => {
    if (balance + 50 > 500) {
      setMessage('Limit reached');
    } else {
      setBalance(balance + 50);
      setMessage('');
    }
  };
  return (
    <View>
      <Text>Balance: Rs. {balance}</Text>
      <Text>{message}</Text>
      <Button title="Recharge" onPress={handleRecharge} />
    </View>
  );
}
*/


// Worked Example: Profile Card (lecture)  -  photo ki jagah internet image
/*import { View, Text, Image, StyleSheet } from 'react-native';
export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.photo}
      />
      <View style={styles.info}>
        <Text style={styles.name}>Ali Khan</Text>
        <Text>BS Computer Science</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
  },
  photo: { width: 60, height: 60 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 20, fontWeight: 'bold' },
});
*/


//Calculator
/*import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [screen, setScreen] = useState('Home');
  const [price, setPrice] = useState(250);

  const sum = () => Number(num1) + Number(num2);
  const difference = () => Number(num1) - Number(num2);
  const product = () => Number(num1) * Number(num2);

  const division = () => {
    if (Number(num2) === 0) {
      return 'Cannot divide by zero';
    }
    return Number(num1) / Number(num2);
  };

  return (
    <View style={{ padding: 30, gap: 15 }}>

      {screen === 'Home' && (
        <>
          <Text style={{ fontSize: 25 }}>Home</Text>
          <Button title="Go to Explore" onPress={() => setScreen('Explore')} />
          <Button title="Open Calculator" onPress={() => setScreen('Calculator')} />
          <Button title="Order" onPress={() => setScreen('Order')} />
        </>
      )}

      {screen === 'Explore' && (
        <>
          <Text style={{ fontSize: 25 }}>Explore Screen</Text>
          <Button title="Home" onPress={() => setScreen('Home')} />
        </>
      )}

      {screen === 'Calculator' && (
        <>
          <Text style={{ fontSize: 25 }}>Calculator</Text>

          <TextInput
            placeholder="Enter 1st number"
            keyboardType="numeric"
            value={num1}
            onChangeText={setNum1}
            style={{ borderWidth: 1, padding: 10 }}
          />

          <TextInput
            placeholder="Enter 2nd number"
            keyboardType="numeric"
            value={num2}
            onChangeText={setNum2}
            style={{ borderWidth: 1, padding: 10 }}
          />

          <Text>Sum: {sum()}</Text>
          <Text>Difference: {difference()}</Text>
          <Text>Product: {product()}</Text>
          <Text>Division: {division()}</Text>

          <Button title="Home" onPress={() => setScreen('Home')} />
        </>
      )}

      {screen === 'Order' && (
        <>
          <Text style={{ fontSize: 25 }}>Order Screen</Text>
          <Text>Price: Rs. {Number(price)}</Text>
          <Button title="Home" onPress={() => setScreen('Home')} />
        </>
      )}

    </View>
  );
}
*/


//Button
/*import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

function MyButton({ title, onPress, color = '#2563eb' }) {
  return (
    <TouchableOpacity
      style={[styles.btn, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>My App</Text>

      <Text style={styles.count}>Count: {count}</Text>

      <MyButton
        title="Add"
        onPress={() => setCount(count + 1)}
      />

      <MyButton
        title="Save"
        onPress={() => alert('Saved')}
      />

      <MyButton
        title="Delete"
        color="red"
        onPress={() => alert('Deleted')}
      />

      <MyButton
        title="Reset"
        color="green"
        onPress={() => setCount(0)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold'
  },
  count: {
    fontSize: 22,
    margin: 15
  },
  btn: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    height: 45,
    width: 200
  },
  btnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  }
});
*/



//ProductCard
/*import React from 'react';
import {
  View,
  Text,
  Image,
  Button,
  ScrollView,
  StyleSheet,
  Alert
} from 'react-native';

function ProductCard({ name, price, image }) {
  return (
    <View style={styles.card}>

      <Image
        source={{ uri: image }}
        style={styles.image}
      />

      <Text style={styles.name}>{name}</Text>

      <Text style={styles.price}>{price}</Text>

      <Button
        title="Add to Cart"
        onPress={() => Alert.alert('Added to Cart', name)}
      />

    </View>
  );
}

export default function Index() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>My Products</Text>

      <ProductCard
        name="Wireless Headphones"
        price="Rs. 3,500"
        image="https://reactnative.dev/img/tiny_logo.png"
      />

      <ProductCard
        name="Wireless Mouse"
        price="Rs. 1,500"
        image="https://reactnative.dev/img/tiny_logo.png"
      />

      <ProductCard
        name="Bluetooth Speaker"
        price="Rs. 2,800"
        image="https://reactnative.dev/img/tiny_logo.png"
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2'
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 4
  },

  image: {
    width: 120,
    height: 120,
    marginBottom: 10
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  price: {
    fontSize: 16,
    color: 'green',
    marginVertical: 5
  }

});
*/


//StudentCard
/*import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

function StudentCard({ name, roll, department }) {
  return (
    <View style={styles.card}>

      <Text style={styles.name}>{name}</Text>

      <Text>Roll Number: {roll}</Text>

      <Text>Department: {department}</Text>

    </View>
  );
}

export default function Index() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Student Information
      </Text>

      <StudentCard
        name="Ali"
        roll="BSCS-101"
        department="Computer Science"
      />

      <StudentCard
        name="Sara"
        roll="BSCS-102"
        department="Computer Science"
      />

      <StudentCard
        name="Ahmed"
        roll="BSIT-103"
        department="Information Technology"
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff'
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15
  },

  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    margin: 8,
    backgroundColor: '#eef'
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold'
  }

});
*/



//MyCard
/*import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

function MyCard({ name, age, gpa }) {
  return (
    <View style={styles.card}>

      <Text style={styles.name}>Name: {name}</Text>

      <Text style={styles.text}>Age: {age}</Text>

      <Text style={styles.text}>GPA: {gpa}</Text>

    </View>
  );
}

export default function Index() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>Student Cards</Text>

      <MyCard
        name="Ali"
        age={20}
        gpa="3.4"
      />

      <MyCard
        name="Sara"
        age={21}
        gpa="3.7"
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff'
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15
  },

  card: {
    backgroundColor: '#eef',
    padding: 20,
    margin: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#999'
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8
  },

  text: {
    fontSize: 17,
    marginBottom: 5
  }

});
*/


//Touchable Opacity
/*import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  ScrollView
} from 'react-native';

export default function MyApp() {

  const [count, setCount] = useState(0);
  const [likes, setLikes] = useState(0);

  const handleSave = () => {
    Alert.alert('Saved');
  };

  const handleAdd = () => {
    setCount(count + 1);
  };

  const handleRemove = () => {
    setCount(count - 1);
  };

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.heading}>TouchableOpacity App</Text>

      <Text style={styles.subheading}>1. Text Only Button</Text>

      <TouchableOpacity onPress={handleSave}>
        <Text>Save</Text>
      </TouchableOpacity>

      <Text style={styles.subheading}>2. Styled Button</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={handleSave}
      >
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>

      <Text style={styles.subheading}>3. Counter App</Text>

      <Text style={styles.result}>Count: {count}</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={handleAdd}
      >
        <Text style={styles.btnText}>+</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btn}
        onPress={handleRemove}
      >
        <Text style={styles.btnText}>-</Text>
      </TouchableOpacity>

      <Text style={styles.subheading}>4. Like Button</Text>

      <Text style={styles.result}>Likes: {likes}</Text>

      <TouchableOpacity
        style={styles.likeBtn}
        onPress={handleLike}
      >
        <Text style={styles.btnText}>Like</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ffffff'
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20
  },

  subheading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10
  },

  btn: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    margin: 6,
    width: 120
  },

  likeBtn: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 8,
    margin: 6,
    width: 120
  },

  btnText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 17
  },

  result: {
    fontSize: 20,
    margin: 8
  }

});
*/


                                        //..........................................
                                        //##########FINAL SYLLABUS##################
                                        //..........................................



// ScrollView: a screen that scrolls (lecture: Our First ScrollView)
// Try it: add 10 more names. When the list is longer than the screen, it scrolls by itself.
/*import { ScrollView, Text } from 'react-native';
export default function MyApp() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Student List</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Ali</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Sara</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Ahmed</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Ayesha</Text>
    </ScrollView>
  );
}
*/


// FlatList example (lecture): data, renderItem, keyExtractor
// Predict: what will each row show?  ->  0Ali, 1Sara, 2Ahmed, 3Ayesha  (no space, starts at 0)
/*import { FlatList, Text, View } from 'react-native';
export default function MyApp() {
  const students = [
    { id: '1', name: 'Ali' },
    { id: '2', name: 'Sara' },
    { id: '3', name: 'Ahmed' },
    { id: '4', name: 'Ayesha' },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24 }}>
        Student List
      </Text>
      <FlatList
        data={students}
        renderItem={({ item, index }) => (
          <Text style={{ fontSize: 20, padding: 10 }}>
            {index}{item.name}
          </Text>
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}
*/


// FlatList after the fix (lecture: What Did It Show?)  ->  1. Ali, 2. Sara, 3. Ahmed, 4. Ayesha
// Add 1 so people count from 1, and add a dot and a space.
/*import { FlatList, Text, View } from 'react-native';
export default function MyApp() {
  const students = [
    { id: '1', name: 'Ali' },
    { id: '2', name: 'Sara' },
    { id: '3', name: 'Ahmed' },
    { id: '4', name: 'Ayesha' },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Student List</Text>
      <FlatList
        data={students}
        renderItem={({ item, index }) => (
          <Text style={{ fontSize: 20, padding: 10 }}>
            {index + 1}. {item.name}
          </Text>
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}
*/


// aap ke notes (21-Oct): renderItem ko obj milta hai (obj.item, obj.index)
// "The same code, written two ways" (lecture):
//   renderItem={(obj) => <Text>{obj.item.name}</Text>}
//   renderItem={({ item }) => <Text>{item.name}</Text>}
/*import { FlatList, Text, View } from 'react-native';
export default function MyApp() {
  const students = [
    { id: '1', name: 'Eman' },
    { id: '2', name: 'Ali' },
    { id: '3', name: 'Abid' },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={(obj) => (
          <Text style={{ fontSize: 20, padding: 10 }}>
            {obj.item.id}. {obj.item.name}
          </Text>
        )}
      />
    </View>
  );
}
*/


// Task: Student attendance app. FlatList with at least 5 students.
// Each record: id, name, image URL. renderItem shows the profile picture beside the name,
// keyExtractor gives a unique key.
/*import { FlatList, Image, Text, View } from 'react-native';
export default function MyApp() {
  const students = [
    { id: '1', name: 'Ali', image: 'https://i.pravatar.cc/100?img=1' },
    { id: '2', name: 'Sara', image: 'https://i.pravatar.cc/100?img=2' },
    { id: '3', name: 'Ahmed', image: 'https://i.pravatar.cc/100?img=3' },
    { id: '4', name: 'ABC', image: 'https://i.pravatar.cc/100?img=4' },
    { id: '5', name: 'Hira', image: 'https://i.pravatar.cc/100?img=5' },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Class Attendance</Text>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8 }}>
            <Image
              source={{ uri: item.image }}
              style={{ width: 50, height: 50, borderRadius: 25 }}
            />
            <Text style={{ fontSize: 20, marginLeft: 12 }}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}
*/


// app/index.js - Complete single-file version (Card + list together)
/*import { FlatList, StyleSheet, Text, View } from 'react-native';

// Reusable Card component (was components/Card.js)
function Card({ title, price }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text>Rs. {price}</Text>
    </View>
  );
}

export default function Index() {
  const items = [
    { id: '1', title: 'Wireless Mouse', price: 1500 },
    { id: '2', title: 'Bluetooth Speaker', price: 2800 },
    { id: '3', title: 'Headphones', price: 3500 },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card title={item.title} price={item.price} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#eef',
  },
  title: { fontSize: 18, fontWeight: 'bold' },
});
*/



// Useful extra props for FlatList (lecture): ListHeaderComponent, ListFooterComponent,
// ItemSeparatorComponent, ListEmptyComponent   (memorise nahi karna, bas naam pata hon)
/*import { FlatList, Text, View } from 'react-native';
export default function MyApp() {
  const students = [
    { id: '1', name: 'Ali' },
    { id: '2', name: 'Sara' },
    { id: '3', name: 'Ahmed' },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={students}               // data={[]} karke ListEmptyComponent dekho
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={{ fontSize: 20, padding: 10 }}>{item.name}</Text>}
        ListHeaderComponent={<Text style={{ fontSize: 24 }}>Student List</Text>}
        ListFooterComponent={<Text>End of list</Text>}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: 'grey' }} />}
        ListEmptyComponent={<Text>No students yet</Text>}
      />
    </View>
  );
}
*/


// numColumns (grid: 2 products per row) and horizontal (a strip, scroll sideways)  - lecture table
/*import { FlatList, Text, View } from 'react-native';
export default function MyApp() {
  const products = [
    { id: '1', name: 'Mouse' }, { id: '2', name: 'Speaker' },
    { id: '3', name: 'Keyboard' }, { id: '4', name: 'Headphones' },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Grid (numColumns = 2)</Text>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ flex: 1, borderWidth: 1, padding: 20, margin: 5 }}>
            <Text>{item.name}</Text>
          </View>
        )}
      />
      <Text style={{ fontSize: 20 }}>Strip (horizontal)</Text>
      <FlatList
        data={products}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, padding: 20, margin: 5 }}>
            <Text>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}
*/


// SectionList (lecture): data = sections, each with title + data
/*import { SectionList, Text, View } from 'react-native';
export default function MyApp() {
  const menu = [
    { title: 'Starters', data: ['Soup', 'Salad'] },
    { title: 'Mains', data: ['Burger', 'Pizza', 'Biryani'] },
    { title: 'Drinks', data: ['Tea', 'Juice'] },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <SectionList
        sections={menu}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 18, padding: 8 }}>{item}</Text>
        )}
        renderSectionHeader={({ section }) => (
          <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
            {section.title}
          </Text>
        )}
      />
    </View>
  );
}
*/


// In-Class Activity: Cafe Menu, task 1 - ScrollView: the cafe name and 7 menu items
/*import { ScrollView, Text } from 'react-native';
export default function MyApp() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 26 }}>My Cafe</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Soup</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Salad</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Burger</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Pizza</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Biryani</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Tea</Text>
      <Text style={{ fontSize: 20, padding: 10 }}>Juice</Text>
    </ScrollView>
  );
}
*/


// Cafe Menu, task 2 - FlatList: array of objects with an id, shown as "1. Soup", "2. Salad" ...
/*import { FlatList, Text, View } from 'react-native';
export default function MyApp() {
  const items = [
    { id: '1', name: 'Soup' },
    { id: '2', name: 'Salad' },
    { id: '3', name: 'Burger' },
    { id: '4', name: 'Pizza' },
    { id: '5', name: 'Biryani' },
    { id: '6', name: 'Tea' },
    { id: '7', name: 'Juice' },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 26 }}>My Cafe</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Text style={{ fontSize: 20, padding: 10 }}>
            {index + 1}. {item.name}
          </Text>
        )}
      />
    </View>
  );
}
*/


// Cafe Menu, task 3 - SectionList: Starters, Mains and Drinks
/*import { SectionList, Text, View } from 'react-native';
export default function MyApp() {
  const menu = [
    { title: 'Starters', data: ['Soup', 'Salad'] },
    { title: 'Mains', data: ['Burger', 'Pizza', 'Biryani'] },
    { title: 'Drinks', data: ['Tea', 'Juice'] },
  ];
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 26 }}>My Cafe</Text>
      <SectionList
        sections={menu}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 18, padding: 8 }}>{item}</Text>
        )}
        renderSectionHeader={({ section }) => (
          <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{section.title}</Text>
        )}
      />
    </View>
  );
}
*/


// TouchableOpacity Use 5: in a list, the parameter is the item
// Tap a row, and that row's item goes into the function
/*import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
export default function MyApp() {
  const phones = [
    { id: '1', name: 'Galaxy A15', price: 45000 },
    { id: '2', name: 'Redmi Note 13', price: 52000 },
    { id: '3', name: 'iPhone 13', price: 150000 },
  ];
  const [selected, setSelected] = useState('none');
  const handleSelect = (item) => {
    setSelected(item.name);
  };
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={phones}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ backgroundColor: '#6b7280', padding: 14, marginBottom: 6 }}
            onPress={() => handleSelect(item)}
          >
            <Text style={{ color: 'white' }}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
      <Text>Selected: {selected}</Text>
    </View>
  );
}
*/



/*import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function Index() {
  const [selectedPhone, setSelectedPhone] = useState(null);

  const phones = [
    { id: '1', name: 'Galaxy A15', price: 45000 },
    { id: '2', name: 'Redmi Note 13', price: 52000 },
    { id: '3', name: 'iPhone 13', price: 150000 }
  ];

  const handleOpen = (phone) => {
    setSelectedPhone(phone);
  };

  return (
    <View style={styles.container}>

      {selectedPhone === null ? (
        <>
          <Text style={styles.heading}>Mobile Phones</Text>

          <FlatList
            data={phones}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.btn}
                onPress={() => handleOpen(item)}
              >
                <Text style={styles.btnText}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
          />
        </>
      ) : (
        <View style={styles.details}>
          <Text style={styles.name}>
            {selectedPhone.name}
          </Text>

          <Text style={styles.price}>
            Rs. {Number(selectedPhone.price)}
          </Text>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => setSelectedPhone(null)}
          >
            <Text style={styles.btnText}>Back</Text>
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20
  },

  btn: {
    backgroundColor: '#2563eb',
    padding: 14,
    marginBottom: 10,
    borderRadius: 8
  },

  btnText: {
    color: 'white',
    fontSize: 18
  },

  details: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold'
  },

  price: {
    fontSize: 18,
    margin: 15
  }
});
*/


// 25-Nov notes: SafeAreaView and ScrollView - "You can use in place of View"
// SafeAreaView: content ko notch / status bar / home bar se bacha kar rakhta hai.
// (Expo project mein react-native-safe-area-context pehle se installed hota hai.)
/*import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, Text } from 'react-native';
export default function MyApp() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <Text>Student List</Text>
        <Text>Abc</Text>
        <Text>xyz</Text>
        <Text>Usman</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
*/
// Agar Mam ki slides mein:  import { SafeAreaView } from 'react-native';  likha ho to wo bhi chalta hai
// (naye RN versions mein sirf deprecation warning dikha sakta hai).



// 25-Nov notes: Without destructuring:  renderItem={(obj) => <Text>{obj.item.name}</Text>}
// renderItem ko ek object milta hai: item, index (aur separators)
/*import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList, Text } from 'react-native';
export default function MyApp() {
  const students = [
    { id: 'S01', name: 'Abc' },
    { id: 'S02', name: 'xyz' },
    { id: 'S03', name: 'Usman' },
  ];
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={students}
        renderItem={(obj) => (
          <Text>{obj.item.name}</Text>
        )}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
}
*/


// app/index.js - Complete single-file version (StudentCard + HomeScreen together)
/*import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Reusable StudentCard component (was components/studentCard.js)
function StudentCard({ name, rollNumber, program, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>
        <Text>Roll Number: {rollNumber}</Text>
        <Text>Program: {program || 'Program not set'}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const [selectedStudent, setSelectedStudent] = useState('');

  const students = [
    {
      id: '1',
      name: 'Ali Ahmed',
      rollNumber: '101',
      program: 'BS Computer Science',
    },
    {
      id: '2',
      name: 'Sara Khan',
      rollNumber: '102',
      program: 'BS Software Engineering',
    },
    {
      id: '3',
      name: 'Usman Ali',
      rollNumber: '103',
    },
    {
      id: '4',
      name: 'Ayesha Noor',
      rollNumber: '104',
      program: 'BS Information Technology',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student List</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <StudentCard
            name={item.name}
            rollNumber={item.rollNumber}
            program={item.program}
            onPress={() => setSelectedStudent(item.name)}
          />
        )}
        ListEmptyComponent={<Text>No students found</Text>}
      />

      {selectedStudent !== '' && (
        <Text style={styles.selected}>Selected Student: {selectedStudent}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#eef',
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  selected: { marginTop: 12, fontSize: 16, fontWeight: '600' },
});
*/



// 26-Nov lecture: SectionList, every item is a STRING
// title = section ka naam (heading), data = us section ki items
/*import { SectionList, Text, View } from 'react-native';

export default function MenuScreen() {
  const menu = [
    { title: 'Starters', data: ['Soup', 'Salad'] },
    { title: 'Mains', data: ['Burger', 'Pizza', 'Biryani'] },
    { title: 'Drinks', data: ['Tea', 'Juice'] },
  ];

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <SectionList
        sections={menu}
        keyExtractor={(item, index) => item + index}
        renderSectionHeader={({ section }) => (
          <Text style={{ fontSize: 22, fontWeight: 'bold', paddingTop: 10 }}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 18, padding: 6 }}>{item}</Text>
        )}
      />
    </View>
  );
}
*/


// 26-Nov Question: "Add 2 properties in each item of menu object"
// Ab har item string nahi, OBJECT hai: { name, price }
/*import { SectionList, Text, View } from 'react-native';

export default function MenuScreen() {
  const menu = [
    { title: 'Starter', data: [{ name: 'Soup', price: 500 }] },
    { title: 'Drink', data: [{ name: 'Juice', price: 200 }] },
    { title: 'Mains', data: [{ name: 'Pizza', price: 1500 }] },
  ];

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <SectionList
        sections={menu}
        renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
        keyExtractor={(item, index) => item.name + index}
        renderItem={({ item }) => (
          <Text>
            {item.name} - Rs. {item.price}
          </Text>
        )}
      />
    </View>
  );
}
*/



/*import { SectionList, Text, View, StyleSheet } from 'react-native';
function ClassCard({ subject, time, room }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subject}>{subject}</Text>
      <Text>Time: {time}</Text>
      <Text>{room ? room : 'Room not set'}</Text>
    </View>
  );
}

export default function Index() {
  const timetable = [
    {
      title: 'Monday',
      data: [
        { subject: 'Mobile App Development', time: '9:00 AM', room: 'Lab 2' },
        { subject: 'Database Systems', time: '11:00 AM', room: 'Room 12' },
        { subject: 'Statistics', time: '1:00 PM' },
      ],
    },
    {
      title: 'Tuesday',
      data: [
        { subject: 'Operating Systems', time: '9:00 AM', room: 'Room 5' },
        { subject: 'Software Engineering', time: '10:30 AM', room: 'Room 8' },
      ],
    },
    {
      title: 'Wednesday',
      data: [
        { subject: 'Mobile App Development Lab', time: '10:00 AM', room: 'Lab 2' },
        { subject: 'Islamic Studies', time: '12:00 PM', room: 'Room 3' },
      ],
    },
  ];

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <SectionList
        sections={timetable}
        keyExtractor={(item, index) => item.subject + index}
        renderSectionHeader={({ section }) => (
          <Text style={styles.header}>
            {section.title} ({section.data.length})
          </Text>
        )}
        renderItem={({ item }) => (
          <ClassCard
            subject={item.subject}
            time={item.time}
            room={item.room}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  subject: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    paddingTop: 10,
  },
});
*/



/*import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
    </View>
  );
}
*/

/*
import { Button, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
      <View style={{ marginTop: 20 }}>
        <Button
          title="Open PSL Fan Zone"
          onPress={() => router.push('/psl')}
        />
        <View style={{ marginTop: 20 }}>
          <Button title="Open Library Tracker" onPress={() => router.push('/library')} />
</View>
      </View>
    </View>
  );
}
*/