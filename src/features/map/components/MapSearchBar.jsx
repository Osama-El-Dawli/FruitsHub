import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  FlatList,
  Keyboard,
} from 'react-native';
import SearchBar from '../../../components/SearchBar';
import { CairoBold, CairoMedium } from '../../../utils/fonts';
import useMapSearch from '../hook/useMapSearch';

export default function MapSearchBar({ onSelect, style }) {
  const [query, setQuery] = useState('');
  const { results, searching, searchError, search, clear } = useMapSearch();

  const onSubmit = useCallback(() => search(query), [search, query]);

  const onChangeText = useCallback(
    text => {
      setQuery(text);
      if (text.length === 0) clear();
    },
    [clear],
  );

  const onSelectPlace = useCallback(
    place => {
      Keyboard.dismiss();
      setQuery(place.title);
      clear();
      onSelect(place);
    },
    [clear, onSelect],
  );

  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.box}>
        <SearchBar
          style={styles.bar}
          value={query}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          returnKeyType="search"
          placeholder="ابحث عن مكان..."
        />
        {searching && (
          <ActivityIndicator color="#1B5E37" style={styles.loader} />
        )}
      </View>

      {(results.length > 0 || searchError) && (
        <View style={styles.resultsBox}>
          {searchError && <Text style={styles.resultSub}>{searchError}</Text>}
          <FlatList
            data={results}
            keyExtractor={item => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                style={styles.resultItem}
                onPress={() => onSelectPlace(item)}
              >
                <Text style={styles.resultTitle}>{item.title}</Text>
                <Text style={styles.resultSub} numberOfLines={1}>
                  {item.subtitle}
                </Text>
              </Pressable>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 48,
    left: 16,
    right: 16,
    zIndex: 20,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 4,
  },
  bar: { flex: 1 },
  loader: { marginEnd: 12 },
  resultsBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 8,
    maxHeight: 220,
    elevation: 4,
  },
  resultItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  resultTitle: { fontFamily: CairoBold, fontSize: 14, color: '#000' },
  resultSub: {
    fontFamily: CairoMedium,
    fontSize: 12,
    color: '#666',
    padding: 4,
  },
});
