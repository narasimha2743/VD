import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Surface } from 'react-native-paper';

interface AuthLogoProps {
  size?: number;
  elevation?: number;
}

const AuthLogo: React.FC<AuthLogoProps> = ({ size = 150, elevation = 4 }) => {

  return (
    <View style={styles.container}>
      <Surface style={[styles.logoContainer, { width: size, height: size, borderRadius: size / 2 }]} elevation={elevation as any}>
        <Image
          source={require('../../assets/logo.jpg')}
          style={[styles.logo, { width: size, height: size, borderRadius: size / 2 }]}
          resizeMode="cover"
        />
      </Surface>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20
  },
  logoContainer: {
    backgroundColor: 'transparent',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
});

export default AuthLogo;
