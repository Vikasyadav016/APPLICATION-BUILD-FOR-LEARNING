import React from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
const IMAGE_SIZE = 24;

const { width, height } = Dimensions.get("window");

export default function LandingPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <LinearGradient
        colors={["#FEBE53", "#105a06ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.background}
      />
      <View style={styles.content}>
        {/* <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          Welcome to Knowlytics!
        </Text> */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            Welcome to Knowlytics
          </Text>

          <Image
            source={require("@/assets/landingPageImages/andriod/appIcon.png")}
            style={{
              width: IMAGE_SIZE,
              height: IMAGE_SIZE,
              // marginLeft: 8,
            }}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.subtitle}>
          Your are on journey of
          <Text style={styles.know}> Knowledge</Text> and{" "}
          <Text style={styles.analitic}>Analytics</Text>.
        </Text>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("/(tabs)")}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
    textShadowColor: "#0008",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  know: {
    fontFamily: "areal",
    fontSize: 35,
    color: "#51E83D",
    fontWeight: "bold",
  },
  analitic: {
    fontFamily: "areal",
    fontSize: 35,
    color: "#FEBE53",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 20,
    color: "#eee",
    textAlign: "center",
    textShadowColor: "#0008",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  footer: {
    paddingBottom: 40,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    elevation: 3,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4a90e2",
  },
});

// import React, { useEffect, useRef, useState } from "react";
// import {
//   Animated,
//   Dimensions,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
//   StatusBar,
// } from "react-native";
// import { useRouter } from "expo-router";

// const { width, height } = Dimensions.get("window");

// const IMAGES = [
//   require("@/assets/landingPageImages/andriod/appIcon.png"),
//   require("@/assets/landingPageImages/ios/appIconIos.png"),
//   require("@/assets/images/splash-icon.png"),
// ];

// const SLIDE_INTERVAL = 5000; // 5 seconds

// export default function LandingPage() {
//   const router = useRouter();
//   const scrollY = useRef(new Animated.Value(0)).current; // We'll animate with a dummy value
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
//     }, SLIDE_INTERVAL);

//     return () => clearInterval(interval);
//   }, []);

//   // For parallax, animate a translateY with a slow oscillation or static (no scroll)
//   // Here we'll just animate it slowly up and down (optional)

//   const translateY = scrollY.interpolate({
//     inputRange: [0, height],
//     outputRange: [0, -height / 20], // subtle parallax effect
//     extrapolate: "clamp",
//   });

//   // Optional: animate dummy scrollY to create slow parallax
//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(scrollY, {
//           toValue: height,
//           duration: 8000,
//           useNativeDriver: true,
//         }),
//         Animated.timing(scrollY, {
//           toValue: 0,
//           duration: 8000,
//           useNativeDriver: true,
//         }),
//       ])
//     ).start();
//   }, [scrollY]);

//   return (
//     <View style={styles.container}>
//       <StatusBar hidden />

//       {IMAGES.map((img, index) => (
//         <Animated.View
//           key={index}
//           style={[
//             styles.backgroundWrapper,
//             {
//               opacity: index === currentImageIndex ? 1 : 0,
//               transform: [{ translateY }],
//             },
//           ]}
//           pointerEvents="none"
//         >
//           <Image
//             source={img}
//             style={styles.backgroundImage}
//             resizeMode="contain"
//           />
//         </Animated.View>
//       ))}

//       <View style={styles.content}>
//         <Text style={styles.title}>Welcome to Knowlytics!</Text>
//         <Text style={styles.subtitle}>
//           Your are on journey of<Text style={styles.know}> Knowledge</Text> and <Text style={styles.analitic}>Analytics</Text>.
//         </Text>
//       </View>

//       <View style={styles.footer}>
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => router.replace("/(tabs)")}
//           activeOpacity={0.7}
//         >
//           <Text style={styles.buttonText}>Start</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#000",
//   },
//   backgroundWrapper: {
//     position: "absolute",
//     width,
//     height,
//     top: 0,
//     left: 0,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   backgroundImage: {
//     width: width * 0.7,
//     height: height * 0.7,
//   },
//   content: {
//     flex: 1,
//     justifyContent: "center",
//     paddingHorizontal: 30,
//   },
//   title: {
//     fontSize: 36,
//     fontWeight: "bold",
//     color: "#fff",
//     marginBottom: 10,
//     textAlign: "center",
//     textShadowColor: "#0008",
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 5,
//   },
//   know: {
//     fontFamily: "areal",
//     fontSize: 35,
//     color: "#FEBE53",
//   },
//   analitic: {
//     fontFamily: "areal",
//     fontSize: 35,
//     color: "#51E83D",
//   },
//   subtitle: {
//     fontSize: 20,
//     color: "#eee",
//     textAlign: "center",
//     textShadowColor: "#0008",
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 5,
//   },
//   footer: {
//     paddingBottom: 40,
//     alignItems: "center",
//   },
//   button: {
//     backgroundColor: "#fff",
//     paddingVertical: 15,
//     paddingHorizontal: 60,
//     borderRadius: 30,
//     elevation: 3,
//   },
//   buttonText: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#4a90e2",
//   },
// });

// This commented code is with scroll

// import React, { useEffect, useRef, useState } from 'react';
// import {
//   Animated,
//   Dimensions,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { useRouter } from 'expo-router';

// const { width, height } = Dimensions.get('window');

// const IMAGES = [
//   require('@/assets/images/partial-react-logo.png'),
//   require('@/assets/images/react-logo.png'),
//   require('@/assets/images/splash-icon.png'),
// ];

// const SLIDE_INTERVAL = 5000; // 5 seconds

// export default function LandingPage() {
//   const router = useRouter();
//   const scrollY = useRef(new Animated.Value(0)).current;
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
//     }, SLIDE_INTERVAL);

//     return () => clearInterval(interval);
//   }, []);

//   const translateY = scrollY.interpolate({
//     inputRange: [0, height],
//     outputRange: [0, -height / 2],
//     extrapolate: 'clamp',
//   });

//   return (
//     <View style={styles.container}>
//       {IMAGES.map((img, index) => (
//         <Animated.View
//           key={index}
//           style={[
//             styles.backgroundWrapper,
//             {
//               opacity: index === currentImageIndex ? 1 : 0,
//               transform: [{ translateY }],
//             },
//           ]}
//           pointerEvents="none"
//         >
//           <Image
//             source={img}
//             style={styles.backgroundImage}
//             resizeMode="contain"
//           />
//         </Animated.View>
//       ))}
//       <Animated.ScrollView
//         scrollEventThrottle={16}
//         onScroll={Animated.event(
//           [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//           { useNativeDriver: true }
//         )}
//         contentContainerStyle={styles.scrollContent}
//       >
//         <Text style={styles.title}>Welcome to My Demo App!</Text>
//         <Text style={styles.subtitle}>Your journey begins here.</Text>
//         <View style={{ height: 600 }} />
//       </Animated.ScrollView>

//       <View style={styles.footer}>
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => router.replace('/(tabs)')}
//           activeOpacity={0.7}
//         >
//           <Text style={styles.buttonText}>Start</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000',
//   },
//   backgroundWrapper: {
//     position: 'absolute',
//     width,
//     height,
//     top: 0,
//     left: 0,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   backgroundImage: {
//     width: width * 0.7,
//     height: height * 0.7,
//   },
//   scrollContent: {
//     paddingTop: 100,
//     paddingHorizontal: 30,
//     paddingBottom: 120, // extra padding so content not hidden behind button
//   },
//   title: {
//     fontSize: 36,
//     fontWeight: 'bold',
//     color: '#fff',
//     marginBottom: 10,
//     textAlign: 'center',
//     textShadowColor: '#0008',
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 5,
//   },
//   subtitle: {
//     fontSize: 20,
//     color: '#eee',
//     marginBottom: 40,
//     textAlign: 'center',
//     textShadowColor: '#0008',
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 5,
//   },
//   footer: {
//     position: 'absolute',
//     bottom: 30,
//     left: 0,
//     right: 0,
//     alignItems: 'center',
//   },
//   button: {
//     backgroundColor: '#fff',
//     paddingVertical: 15,
//     paddingHorizontal: 60,
//     borderRadius: 30,
//     elevation: 3,
//   },
//   buttonText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#4a90e2',
//   },
// });
