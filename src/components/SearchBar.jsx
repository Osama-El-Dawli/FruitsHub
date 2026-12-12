import { StyleSheet, TextInput, View } from 'react-native';
import SearchIcon from '../assets/svgs/search_icon.svg';
import { CairoRegular } from '../utils/fonts';

export default function SearchBar({
  style,
  placeholder = 'ابحث عن.......',
  ...inputProps
}) {
  return (
    <View style={[styles.searchBar, style]}>
      <SearchIcon style={styles.searchIcon} />
      <TextInput
        style={styles.searchText}
        placeholder={placeholder}
        {...inputProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    boxShadow: '0px 2px 9px 0px #0000000A',
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginEnd: 16,
  },
  searchText: {
    fontFamily: CairoRegular,
    fontSize: 12,
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
});
