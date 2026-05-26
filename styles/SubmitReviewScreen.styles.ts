import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
export const submitReviewScreenStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingTop: 80,
        paddingHorizontal: 20,
    },
    header: {
        marginBottom: 30,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#FFD700',
        opacity: 0.8,
    },
    starContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 30,
    },
    star: {
        fontSize: 40,
        marginHorizontal: 5,
    },
    starFilled: {
        color: '#FFD700',
    },
    starEmpty: {
        color: '#555',
    },
    input: {
        backgroundColor: '#1A1A1A',
        borderWidth: 1,
        borderColor: '#FFD700',
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        color: '#FFD700',
        height: 150,
        textAlignVertical: 'top',
        marginBottom: 30,
    },
    submitButton: {
        backgroundColor: '#FFD700',
        padding: 18,
        borderRadius: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 8,
    },
    submitButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
});