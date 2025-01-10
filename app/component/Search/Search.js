import {
  View,
  Text,
  TextInput,
  Dimensions,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {Imp} from '../../BasicImport';
import Util from '../../utilities/util';
import FastImage from 'react-native-fast-image';

const WIDTH = Dimensions.get('window').width;
const Search = ({pressSearch, typeSearch, placeHolder}) => {
  const [searchTxt, setSearchText] = useState('');
  var n = '';
  return (
    <View
      style={{
        marginLeft: "3%",
        marginRight: "3%",
        marginTop: Util.getHeight(-0.5),
        justifyContent: "center",
        position: "relative",
      }}
    >
      <View
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 1,
        }}
      >
        <FastImage
          resizeMode="contain"
          source={Imp.Image.location}
          style={{ width: 16, height: 16 }}
        />
      </View>
      <TextInput
        onChangeText={(val) => (n = val)}
        onEndEditing={() => typeSearch(n)}
        //onChangeText={txt => typeSearch(txt)}
        style={{
          color: "grey",
          borderColor: "#888",
          letterSpacing: 0.5,
          borderRadius: 50,
          paddingLeft: 50,
          paddingVertical: 5,
          marginVertical: 12,
          fontSize: Util.getWidth(3.5),
          backgroundColor: "#f3f3f3",
          width: Util.getWidth(80),
          height: Util.getWidth(8),
        }}
        //defaultValue={placeHolder}
        // value={placeHolder}
        placeholder="Search"
        placeholderTextColor={"grey"}
      />
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => pressSearch(searchTxt)}
        style={{
          flexDirection: "row",
          shadowColor: "grey",
          shadowOffset: { width: 2, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 5,
          borderRadius: 30,
          elevation: 10,
          backgroundColor: "#fff",
          position: "absolute",
          right: 2,
          width: Util.getWidth(38),
          height: Util.getWidth(8),
          alignItems: "center",
        }}
      >
        <FastImage style={{ marginHorizontal: 9 }} source={Imp.Image.gps} />
        <Text
          style={[
            Imp.GlobalStyle.fontRegular,
            { color: "grey", fontSize: Util.normalize(9.5) },
          ]}
        >
          Search
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Search;
