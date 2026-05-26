import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
export const userRegisterScreenStyles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000000' }, // plain black background
    content: {
        paddingHorizontal: 35,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 40,
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
    },
    form: {
        width: '100%',
        alignItems: 'center',
    },
    input: {
        backgroundColor: 'rgba(255, 248, 220, 0.15)',
        borderWidth: 2,
        borderColor: '#FFD700',
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 12,
        marginVertical: 10,
        width: '100%',
        fontSize: 16,
        color: '#FFD700',
    },
    rtlInput: {
        textAlign: 'right',
    },
    registerBtn: {
        backgroundColor: '#FFD700',
        paddingVertical: 18,
        borderRadius: 12,
        marginTop: 25,
        width: '100%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 6,
        elevation: 8,
    },
    registerBtnText: {
        fontSize: 18,
        color: '#000',
        fontWeight: 'bold',
    },
    faceBtn: {
        borderWidth: 2,
        borderColor: '#FFD700',
        backgroundColor: 'rgba(255, 215, 0, 0.25)',
        paddingVertical: 15,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
        marginTop: 15,
    },
    faceBtnText: {
        fontSize: 16,
        color: '#FFD700',
        fontWeight: 'bold',
    },
});