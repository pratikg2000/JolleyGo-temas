import {StyleSheet, Text, View, Image} from 'react-native';
import React, {useState} from 'react';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import Util from '../../utilities/util';
import {Imp} from '../../BasicImport';
const DropDownNumber = ({onSelect, value, label, heading}) => {
  const [showOption, setShowOtion] = useState(false);
  const [data, setData] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  return (
    <View style={{marginTop: Util.getHeight(2)}}>
      <Text
        style={[
          Imp.GlobalStyle.fontSemiBold,
          {color: 'black', marginBottom: 5, marginLeft: Util.getWidth(2)},
        ]}>
        {heading}
      </Text>

      <TouchableOpacity
        style={styles.dropdownStyle}
        onPress={() => {
          setShowOtion(!showOption);
        }}>
        <Text style={{color: 'black'}}>{value ? value : label}</Text>
        <Image
          resizeMode="contain"
          style={{
            height: 20,
            width: 20,
            transform: [{rotate: showOption ? '180deg' : '0deg'}],
          }}
          source={Imp.Image.downarrow}></Image>
      </TouchableOpacity>
      {showOption && (
        <>
          <View
            style={{
              borderColor: 'grey',
              borderTopColor: 'white',
              width: '99%',
              padding: 5,
              height: 200,
              borderWidth: 0.5,
              borderBottomLeftRadius: 11,
              borderBottomRightRadius: 11,
              marginLeft: 5,
            }}>
            <ScrollView>
              {data.map((item, index) => {
                return (
                  <>
                    <TouchableOpacity
                      key={item.id}
                      style={{
                        height: Util.getHeight(5),
                        width: '98%',
                        flexDirection: 'row',
                        paddingHorizontal: 5,
                        margin: 5,
                        borderBottomColor: 'black',
                        borderBottomWidth: 0.2,
                      }}
                      onPress={() => {
                        onSelect(item);
                        setShowOtion(false);
                      }}>
                      <Text
                        style={[
                          Imp.GlobalStyle.fontSemiBold,
                          {color: 'black'},
                        ]}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  </>
                );
              })}
            </ScrollView>
          </View>
        </>
      )}
    </View>
  );
};

export default DropDownNumber;

const styles = StyleSheet.create({
  dropdownStyle: {
    borderColor: Imp.COLOR.ThemeTextGray,
    borderWidth: 1,
    flexDirection: 'row',
    height: Util.getHeight(6),
    backgroundColor: 'white',
    borderRadius: 12,
    justifyContent: 'space-between',
    paddingLeft: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    zIndex: 3,
  },
});
