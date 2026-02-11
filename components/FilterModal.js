import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Modal, Portal, Surface, Text, Button, TextInput, SegmentedButtons } from 'react-native-paper';
import Slider from '@react-native-community/slider';
import Colors from '../colors';

const FilterModal = ({ visible, onDismiss, onApply, initialFilters }) => {
    const [priceRange, setPriceRange] = useState(initialFilters?.priceRange || [0, 1000000]);
    const [roiMin, setRoiMin] = useState(initialFilters?.roiMin?.toString() || '0');
    const [riskLevel, setRiskLevel] = useState(initialFilters?.riskLevel || 'all');
    const [marketCap, setMarketCap] = useState(initialFilters?.marketCap || 'all');

    const handleApply = () => {
        onApply({
            priceRange,
            roiMin: parseFloat(roiMin) || 0,
            riskLevel,
            marketCap,
        });
        onDismiss();
    };

    const handleReset = () => {
        setPriceRange([0, 1000000]);
        setRoiMin('0');
        setRiskLevel('all');
        setMarketCap('all');
    };

    return (
        <Portal>
            <Modal
                visible={visible}
                onDismiss={onDismiss}
                contentContainerStyle={styles.modalContainer}
            >
                <Surface style={styles.modalSurface} elevation={4}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Text variant="headlineSmall" style={styles.title}>
                                Advanced Filters
                            </Text>
                            <Button mode="text" onPress={handleReset} textColor={Colors.textSecondary}>
                                Reset
                            </Button>
                        </View>

                        {/* Price Range */}
                        <View style={styles.section}>
                            <Text variant="titleMedium" style={styles.sectionTitle}>
                                Budget Range
                            </Text>
                            <View style={styles.rangeLabels}>
                                <Text variant="bodyMedium" style={styles.rangeValue}>
                                    Rs{priceRange[0].toLocaleString()}
                                </Text>
                                <Text variant="bodyMedium" style={styles.rangeValue}>
                                    Rs{priceRange[1].toLocaleString()}
                                </Text>
                            </View>
                            <Slider
                                minimumValue={0}
                                maximumValue={1000000}
                                step={10000}
                                value={priceRange[1]}
                                onValueChange={(value) => setPriceRange([priceRange[0], value])}
                                minimumTrackTintColor={Colors.primary}
                                maximumTrackTintColor={Colors.border}
                                thumbTintColor={Colors.primary}
                            />
                        </View>

                        {/* ROI Minimum */}
                        <View style={styles.section}>
                            <Text variant="titleMedium" style={styles.sectionTitle}>
                                Minimum ROI (%)
                            </Text>
                            <TextInput
                                mode="outlined"
                                value={roiMin}
                                onChangeText={setRoiMin}
                                keyboardType="numeric"
                                placeholder="Enter minimum ROI"
                                style={styles.input}
                                right={<TextInput.Affix text="%" />}
                            />
                        </View>

                        {/* Risk Level */}
                        <View style={styles.section}>
                            <Text variant="titleMedium" style={styles.sectionTitle}>
                                Risk Level
                            </Text>
                            <SegmentedButtons
                                value={riskLevel}
                                onValueChange={setRiskLevel}
                                buttons={[
                                    { value: 'all', label: 'All' },
                                    { value: 'low', label: 'Low' },
                                    { value: 'medium', label: 'Medium' },
                                    { value: 'high', label: 'High' },
                                ]}
                                style={styles.segmented}
                            />
                        </View>

                        {/* Market Cap */}
                        <View style={styles.section}>
                            <Text variant="titleMedium" style={styles.sectionTitle}>
                                Market Cap
                            </Text>
                            <SegmentedButtons
                                value={marketCap}
                                onValueChange={setMarketCap}
                                buttons={[
                                    { value: 'all', label: 'All' },
                                    { value: 'small', label: 'Small' },
                                    { value: 'mid', label: 'Mid' },
                                    { value: 'large', label: 'Large' },
                                ]}
                                style={styles.segmented}
                            />
                        </View>

                        {/* Action Buttons */}
                        <View style={styles.actions}>
                            <Button
                                mode="outlined"
                                onPress={onDismiss}
                                style={styles.cancelButton}
                                textColor={Colors.textSecondary}
                            >
                                Cancel
                            </Button>
                            <Button
                                mode="contained"
                                onPress={handleApply}
                                style={styles.applyButton}
                            >
                                Apply Filters
                            </Button>
                        </View>
                    </ScrollView>
                </Surface>
            </Modal>
        </Portal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        padding: 20,
    },
    modalSurface: {
        backgroundColor: Colors.card,
        borderRadius: 20,
        padding: 20,
        maxHeight: '80%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        color: Colors.text,
        fontWeight: '700',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        color: Colors.text,
        fontWeight: '600',
        marginBottom: 12,
    },
    rangeLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    rangeValue: {
        color: Colors.primary,
        fontWeight: '600',
    },
    input: {
        backgroundColor: Colors.surface,
    },
    segmented: {
        marginTop: 8,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    cancelButton: {
        flex: 0.48,
        borderColor: Colors.border,
    },
    applyButton: {
        flex: 0.48,
    },
});

export default FilterModal;
