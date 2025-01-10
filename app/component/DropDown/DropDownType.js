import { StyleSheet, Text, View, Image } from 'react-native';
import React, { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import Util from '../../utilities/util';
import { Imp } from '../../BasicImport';
const DropDownType = ({ onSelect, value, label, heading, data, language }) => {
  const [showOption, setShowOtion] = useState(false);

  return (
    <View
      style={{
        marginTop: Util.getHeight(1),
        marginBottom: Util.getHeight(2),

        width: '98.5%',
        justifyContent: 'center',
      }}>
      <Text
        style={[
          Imp.GlobalStyle.fontSemiBold,
          { color: 'black', marginBottom: 5, marginLeft: Util.getWidth(2) },
        ]}>
        {heading}
      </Text>

      <TouchableOpacity
        style={styles.dropdownStyle}
        onPress={() => {
          setShowOtion(!showOption);
        }}>
        <Text style={{ color: 'black' }}>{value ? value : label}</Text>
        <Image
          resizeMode="contain"
          style={{
            height: 20,
            width: 20,
            transform: [{ rotate: showOption ? '180deg' : '0deg' }],
          }}
          source={Imp.Image.downarrow}></Image>
      </TouchableOpacity>
      {showOption && (
        <>
          <View
            style={{
              borderColor: 'grey',
              borderTopColor: 'white',
              width: '98%',
              padding: 5,
              borderWidth: 0.5,
              borderBottomLeftRadius: 11,
              borderBottomRightRadius: 11,
              marginLeft: 5,

            }}>
            <ScrollView>
              {data.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={{
                      height: Util.getHeight(4),
                      width: '98%',
                      flexDirection: 'row',
                      paddingHorizontal: 5,
                      margin: 5,
                      alignItems: 'center',
                      borderRadius: 20,
                    }}
                    onPress={() => {
                      onSelect(
                        { title_hi: item.title_hi, title_en: item.title_en, }
                      );
                      setShowOtion(false);
                    }}>
                    <Text
                      style={[
                        Imp.GlobalStyle.fontSemiBold,
                        { color: 'black' },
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

export default DropDownType;

const styles = StyleSheet.create({
  dropdownStyle: {
    borderColor: Imp.COLOR.ThemeTextGray,
    borderWidth: 1,
    flexDirection: 'row',
    height: Util.getHeight(6.5),
    backgroundColor: 'white',
    borderRadius: 12,
    justifyContent: 'space-between',
    paddingLeft: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    zIndex: 3,
  },
});
