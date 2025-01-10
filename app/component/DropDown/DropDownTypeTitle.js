import { StyleSheet, Text, View, Image } from 'react-native';
import React, { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import Util from '../../utilities/util';
import { Imp } from '../../BasicImport';
const DropDownTypeTitle = ({
  onSelect,
  value,
  label,
  heading,
  data,
  language,
}) => {
  const [showOption, setShowOtion] = useState(false);
  console.log(heading);
  const [imageURI, setImageUri] = useState(null);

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
        {value && (
          <Image
            resizeMode="contain"
            style={{
              height: 25,
              width: 25,
              borderRadius: 25,
            }}
            source={{ uri: imageURI }}
          />
        )}
        <Text style={{ color: 'black', width: '85%' }}>
          {value ? value : label}
        </Text>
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
                      console.log(item)
                      onSelect(
                        { name_hi: item.name_hi, name_en: item.name_en, }
                      );
                      setShowOtion(false);
                      setImageUri(item.report_item_image_url);
                    }}>
                    {item.report_item_image_url && (
                      <Image
                        resizeMode="contain"
                        style={{
                          height: 25,
                          width: 25,

                          borderRadius: 25,
                          marginRight: 10,
                        }}
                        source={{
                          uri: item.report_item_image_url,
                        }}
                      />
                    )}
                    <Text
                      style={[
                        Imp.GlobalStyle.fontSemiBold,
                        { color: 'black' },
                      ]}>
                      {language === 'hi' ? item.name_hi : item.name_en}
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

export default DropDownTypeTitle;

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
