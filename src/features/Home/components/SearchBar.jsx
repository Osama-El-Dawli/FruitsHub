import { StyleSheet, TextInput } from 'react-native';
import { View } from 'react-native';
import SearchIcon from '../../../assets/svgs/search_icon.svg';
import { CairoRegular } from '../../../utils/fonts';

export default function SearchBar() {
  return (
    <View style={styles.searchBar}>
      <SearchIcon style={styles.searchIcon} />
      <TextInput style={styles.searchText} placeholder="ابحث عن......." />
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
    marginHorizontal: 16,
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
