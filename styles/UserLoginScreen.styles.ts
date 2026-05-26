import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
export const userLoginScreenStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000' // black background
    },
    logoContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0.05 // subtle background logo
    },
    logoImage: {
        width: width * 0.6,
        height: width * 0.6,
        resizeMode: 'contain'
    },
    languageToggle: {
        position: 'absolute',
        top: 50,
        right: 20,
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 215, 0, 0.15)',
        borderRadius: 20,
        padding: 5,
        zIndex: 1000
    },
    languageToggleButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 15
    },
    activeLanguage: {
        backgroundColor: '#FFD700'
    },
    languageToggleText: {
        color: '#FFD700',
        fontWeight: 'bold',
        fontSize: 14
    },
    activeLanguageText: {
        color: '#000'
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40
    },
    title: {
        fontSize: width > 768 ? 32 : width > 480 ? 26 : 22,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 50,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.6)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4
    },
    formContainer: {
        width: '100%',
        alignItems: 'center'
    },
    input: {
        backgroundColor: '#1A1A1A', // dark input background
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 10,
        marginVertical: 10,
        width: '100%',
        fontSize: 16,
        color: '#FFD700', // golden text
        borderWidth: 1,
        borderColor: '#FFD700' // subtle border
    },
    loginButton: {
        backgroundColor: '#FFD700',
        paddingVertical: 18,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginTop: 30,
        width: '100%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 8
    },
    disabledButton: {
        opacity: 0.6
    },
    loginButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000' // dark text on gold button
    },
    faceIdButton: {
        backgroundColor: 'rgba(255, 215, 0, 0.15)',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginTop: 20,
        width: '100%',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFD700'
    },
    faceIdButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFD700'
    },
    registerLink: {
        marginTop: 30
    },
    registerLinkText: {
        color: '#FFD700',
        fontSize: 16,
        textDecorationLine: 'underline'
    },
});