import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card, Text, Surface, IconButton } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Colors from '../colors';

const InvestmentTile = ({ project, onPress, onBookmark, isBookmarked }) => {
    // Calculate 24h change (mock data for now - would come from Firestore)
    const change24h = Math.random() > 0.5 ? (Math.random() * 15).toFixed(2) : -(Math.random() * 15).toFixed(2);
    const isPositive = change24h >= 0;

    return (
        <TouchableOpacity onPress={() => onPress(project)} activeOpacity={0.9}>
            <Surface style={styles.tile} elevation={2}>
                {/* Project Image */}
                <Image
                    source={{ uri: project.photo || 'https://via.placeholder.com/150' }}
                    style={styles.image}
                    resizeMode="cover"
                />

                {/* Bookmark Icon */}
                <IconButton
                    icon={isBookmarked ? "bookmark" : "bookmark-outline"}
                    iconColor={isBookmarked ? Colors.primary : Colors.textSecondary}
                    size={20}
                    style={styles.bookmarkButton}
                    onPress={() => onBookmark(project)}
                />

                {/* Content */}
                <View style={styles.content}>
                    {/* Category Tag */}
                    <Surface style={styles.categoryTag} elevation={0}>
                        <Text variant="labelSmall" style={styles.categoryText}>
                            {project.category?.split(' ')[0] || 'Tech'}
                        </Text>
                    </Surface>

                    {/* Project Name */}
                    <Text variant="titleMedium" style={styles.projectName} numberOfLines={1}>
                        {project.name}
                    </Text>

                    {/* Budget/Price */}
                    <Text variant="headlineSmall" style={styles.budget}>
                        Rs{parseFloat(project.budget || 0).toLocaleString()}
                    </Text>

                    {/* 24h Change */}
                    <View style={styles.changeContainer}>
                        <Icon
                            name={isPositive ? "trending-up" : "trending-down"}
                            size={16}
                            color={isPositive ? Colors.success : Colors.error}
                        />
                        <Text
                            variant="labelMedium"
                            style={[styles.changeText, { color: isPositive ? Colors.success : Colors.error }]}
                        >
                            {isPositive ? '+' : ''}{change24h}%
                        </Text>
                    </View>

                    {/* Status Badge */}
                    <View style={styles.statusBadge}>
                        <Text variant="labelSmall" style={styles.statusText}>
                            {project.status || 'Active'}
                        </Text>
                    </View>
                </View>

                {/* Glow Effect */}
                <View style={styles.glowOverlay} />
            </Surface>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    tile: {
        flex: 1,
        margin: 6,
        borderRadius: 16,
        backgroundColor: Colors.card,
        overflow: 'hidden',
        shadowColor: Colors.glow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    image: {
        width: '100%',
        height: 120,
        backgroundColor: Colors.surface,
    },
    bookmarkButton: {
        position: 'absolute',
        top: 4,
        right: 4,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        margin: 0,
    },
    content: {
        padding: 12,
    },
    categoryTag: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: Colors.surface,
        marginBottom: 8,
    },
    categoryText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    projectName: {
        color: Colors.text,
        fontWeight: '700',
        marginBottom: 4,
    },
    budget: {
        color: Colors.text,
        fontWeight: '800',
        marginBottom: 8,
    },
    changeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    changeText: {
        marginLeft: 4,
        fontWeight: '600',
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: Colors.primary + '20',
    },
    statusText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    glowOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: Colors.primary,
        opacity: 0.5,
    },
});

export default InvestmentTile;
