import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
export const userTripMapScreenStyles = StyleSheet.create({
    container: { flex: 1 },
    map: { flex: 1 },
    chariotIcon: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
    },
    statusBar: {
        position: 'absolute',
        top: 60,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(139, 69, 19, 0.9)',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    statusText: {
        color: '#FFD700',
        fontSize: 18,
        fontWeight: 'bold',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#8B4513',
    },
    errorText: {
        color: 'white',
        fontSize: 20,
        textAlign: 'center',
        padding: 20,
    }
});