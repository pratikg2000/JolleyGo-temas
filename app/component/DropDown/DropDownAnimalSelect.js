import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import Util from '../../utilities/util';
import { Imp } from '../../BasicImport';
const DropDownAnimalSelect = ({
  onSelect,
  value,
  label,
  data,
  heading,
  language,
}) => {
  const [showOption, setShowOtion] = useState(false);
  const [imageURI, setImageUri] = useState(null);

  return (
    <View
      style={{
        marginTop: Util.getHeight(2),
        marginBottom: Util.getHeight(2),
        width: '98.5%',
        justifyContent: 'center',
      }}>
      <Text
        numberOfLines={1}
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
        <Text
          numberOfLines={1}
          style={[
            Imp.GlobalStyle.fontSemiBold,
            { color: 'black', width: '86%', marginLeft: 5 },
          ]}>
          {value ? value : label}
        </Text>
        <Image
          resizeMode="contain"
          style={{
            height: 20,
            width: 20,
            transform: [{ rotate: showOption ? '180deg' : '0deg' }],
          }}
          source={Imp.Image.downarrow}
        />
      </TouchableOpacity>
      {showOption && (
        <>
          <View
            style={{
              borderColor: 'white',
              width: '98%',
              elevation: 2,
              backgroundColor: 'white',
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
                      height: Util.getHeight(5),
                      width: '98%',
                      marginBottom: 4,
                      flexDirection: 'row',
                      paddingHorizontal: 2,
                      alignItems: 'center',
                      backgroundColor: 'white',
                      borderRadius: 20,
                      elevation: 1,
                    }}
                    onPress={() => {
                      onSelect(item, item.id);
                      setImageUri(item.animal_images[0].animal_profile_url);
                      setShowOtion(false);
                    }}>
                    {item.animal_images[0]?.animal_profile_url && (
                      <Image
                        resizeMode="contain"
                        style={{
                          height: 25,
                          width: 25,
                          marginLeft: 10,

                          borderRadius: 25,
                          marginRight: 10,
                        }}
                        source={{
                          uri: item.animal_images[0].animal_profile_url,
                        }}
                      />
                    )}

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

export default DropDownAnimalSelect;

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
