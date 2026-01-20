// import React, { useState } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Sidebar from '../components/employee/Sidebar';
// // import Navbar from '../components/Navbar';

// type HomeScreenProps = {
//   onLogout: () => void;
//   onGoToProfile: () => void;
// };

// const HomeScreen: React.FC<HomeScreenProps> = ({
//   onLogout,
//   // onGoToProfile,
// }) => {
//   const [sidebarVisible, setSidebarVisible] = useState(false);

//   return (
//     <View style={styles.container}>
//       {/* Navbar */}
//       {/* <Navbar
//         title="Home"
//         onMenuPress={() => setSidebarVisible(true)}
//         isLoggedIn
//         onProfilePress={onGoToProfile}
//       /> */}

//       {/* Sidebar */}
//       <Sidebar
//         visible={sidebarVisible}
//         role="EMPLOYEE"
//         onClose={() => setSidebarVisible(false)}
//         onNavigate={() => setSidebarVisible(false)}
//         onLogout={onLogout}
//       />

//       {/* Main Content */}
//       <View style={styles.content}>
//         <Text style={styles.title}>Welcome Home 🎉</Text>
//       </View>
//     </View>
//   );
// };

// export default HomeScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: '600',
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: '#1E88E5',
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 8,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });


import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type HomeScreenProps = {
  role: 'ADMIN' | 'EMPLOYEE';
};

const HomeScreen: React.FC<HomeScreenProps> = ({ role }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome Home 🎉</Text>
        <Text style={styles.subtitle}>
          You are logged in as {role === 'ADMIN' ? 'Admin' : 'Employee'}
        </Text>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1E88E5',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
  },
});
