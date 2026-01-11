import React, { useEffect, useRef } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { useApplications } from '../context/ApplicationContext';

const { width, height } = Dimensions.get('window');

export const Celebration = () => {
    const { confettiTrigger } = useApplications();
    const explosionRef = useRef<any>(null);

    useEffect(() => {
        if (confettiTrigger > 0 && explosionRef.current) {
            explosionRef.current.start();
        }
    }, [confettiTrigger]);

    return (
        <View style={styles.container} pointerEvents="none">
            <ConfettiCannon
                ref={explosionRef}
                count={200}
                origin={{ x: width / 2, y: -20 }}
                autoStart={false}
                fadeOut={true}
                fallSpeed={3000}
                colors={[
                    '#FFD700', // Gold
                    '#4CC947', // Green (Offer theme)
                    '#4895EF', // Accent Blue
                    '#F72585', // Pink
                ]}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 9999,
        elevation: 10,
    },
});
