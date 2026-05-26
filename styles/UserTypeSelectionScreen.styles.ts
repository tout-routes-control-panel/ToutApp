import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
export const userTypeSelectionScreenStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    backgroundImage: {
        position: 'absolute',
        width: width,
        height: height,
        resizeMode: 'cover',
        opacity: 0.15, // stronger visibility
    },
    languageToggle: {
        position: 'absolute',
        top: 55,
        right: 20,
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 215, 0, 0.15)',
        borderRadius: 20,
        padding: 5,
        zIndex: 1000,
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
        fontSize: 14,
    },
    activeLanguageText: {
        color: '#000',
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    title: {
        fontSize: width > 768 ? 32 : width > 480 ? 26 : 22,
        fontWeight: '800',
        color: '#FFD700',
        marginBottom: 60,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.7)',
        textShadowOffset: { width: 2, height: 3 },
        textShadowRadius: 6,
    },
    buttonsWrapper: {
        width: '100%',
        alignItems: 'center',
    },
    userTypeButton: {
        paddingVertical: 26,
        paddingHorizontal: 40,
        borderRadius: 16,
        marginVertical: 18,
        width: '85%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 10,
    },
    // Premium Gold Card
    goldCard: {
        backgroundColor: 'rgba(255, 215, 0, 0.90)',
    },
    // Premium Dark Card
    darkCard: {
        backgroundColor: 'rgba(0,0,0,0.70)',
    },
    userTypeText: {
        fontSize: width > 768 ? 24 : width > 480 ? 20 : 18,
        fontWeight: '800',
        color: '#000',
        marginBottom: 5,
        textAlign: 'center',
    },
    userTypeSubtext: {
        fontSize: width > 768 ? 16 : width > 480 ? 14 : 12,
        color: '#000',
        opacity: 0.85,
        textAlign: 'center',
    },
});
