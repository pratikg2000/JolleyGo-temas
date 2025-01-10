import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import Util from '../../utilities/util';
import { Imp } from '../../BasicImport';
const DropDown = ({ onSelect, value, label, data, heading, language }) => {
  const [showOption, setShowOtion] = useState(false);
  return (
    <View style={{marginTop: Util.getHeight(1)}}>
      <Text
        style={[
          Imp.GlobalStyle.fontSemiBold,
          {color: 'black', marginBottom: 5, fontSize: 13},
        ]}>
        {heading}
        <Text
          style={{
            color: 'red',
            fontSize: 13,
          }}>
          *
        </Text>
      </Text>

      <TouchableOpacity
        style={styles.dropdownStyle}
        onPress={() => {
          setShowOtion(!showOption);
        }}>
        <Text style={[Imp.GlobalStyle.fontSemiBold, {color: '#757575'}]}>
          {value ? value : label}
        </Text>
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
              borderColor: Imp.COLOR.ThemeTextGray,
              borderTopColor: 'white',
              width: '99%',
              paddingVertical: 5,
              height: 200,
              borderWidth: 0.5,
              borderBottomLeftRadius: 11,
              borderBottomRightRadius: 11,
              marginLeft: 2,
              marginTop: -15,
              paddingTop: 13,
            }}>
            <ScrollView>
              {data.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={{
                      height: Util.getHeight(5),
                      width: '98%',
                      flexDirection: 'row',
                      paddingHorizontal: 10,
                      marginVertical: 5,
                      borderBottomColor: 'black',
                      borderBottomWidth: 0.2,
                    }}
                    onPress={() => {
                      onSelect(item, item.id);
                      setShowOtion(false);
                    }}>
                    <Image
                      resizeMode="contain"
                      style={{
                        height: 20,
                        width: 20,
                        marginRight: 10,
                      }}
                      source={Imp.Image.breedPlace}></Image>
                    <Text
                      style={[
                        Imp.GlobalStyle.fontSemiBold,
                        {color: '#757575'},
                      ]}>
                      {language === 'hi' ? item.title_hi : item.title_en}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </>
      )}
    </View>
  );
};

export default DropDown;

const styles = StyleSheet.create({
  dropdownStyle: {
    borderColor: Imp.COLOR.ThemeTextGray,
    borderWidth: 1,
    flexDirection: 'row',
    height: Util.getHeight(5.4),
    backgroundColor: 'white',
    borderRadius: 40,
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingLeft: 35,
    alignItems: 'center',
    zIndex: 3,
  },
});
