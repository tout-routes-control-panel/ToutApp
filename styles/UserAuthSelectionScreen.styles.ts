import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
export const userAuthSelectionScreenStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    /* FULL SCREEN PHARAOH */
    backgroundPharaoh: {
        position: 'absolute',
        width: width,
        height: height,
        top: 0,
        left: 0,
        resizeMode: 'cover', // <-- changed from 'contain' to 'cover'
        opacity: 0.25,
    },
    /* LANGUAGE TOGGLE */
    languageToggle: {
        position: 'absolute',
        top: 50,
        right: 20,
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 215, 0, 0.18)',
        borderRadius: 20,
        padding: 5,
    },
    languageToggleButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 15,
    },
    activeLanguage: {
        backgroundColor: '#FFD700',
    },
    languageToggleText: {
        color: '#FFD700',
        fontWeight: 'bold',
    },
    activeLanguageText: {
        color: '#000',
    },
    /* MAIN CONTENT */
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    title: {
        fontSize: width > 768 ? 32 : width > 480 ? 26 : 22,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 60,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 6,
    },
    /* AUTH BUTTONS */
    authContainer: {
        width: '100%',
        alignItems: 'center',
    },
    authButton: {
        backgroundColor: 'rgba(255, 215, 0, 0.95)',
        paddingVertical: 25,
        paddingHorizontal: 40,
        borderRadius: 15,
        marginVertical: 20,
        width: '80%',
        alignItems: 'center',
        shadowColor: '#FFD700',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 10,
    },
    authText: {
        fontSize: width > 768 ? 24 : width > 480 ? 20 : 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 6,
    },
    authSubtext: {
        fontSize: width > 768 ? 16 : width > 480 ? 14 : 12,
        color: '#000',
        opacity: 0.75,
        textAlign: 'center',
    },
});