import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import Util from '../../utilities/util';
import { Imp } from '../../BasicImport';
const DropDownAnimalRecord = ({
  onSelect,
  value,
  label,
  data,
  heading,
  language,
}) => {
  const [showOption, setShowOtion] = useState(false);
  return (
    <View style={{margin:5, width: '100%'}}>
      {heading && (
        <>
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
        </>
      )}

      <TouchableOpacity
        style={styles.dropdownStyle}
        onPress={() => {
          setShowOtion(!showOption);
        }}>
        <Text style={[Imp.GlobalStyle.fontSemiBold, {color: 'black'}]}>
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
              borderColor: 'grey',
              borderTopColor: 'white',
              width: '98%',
              paddingVertical: 5,
              height: 200,
              borderWidth: 0.5,
              borderBottomLeftRadius: 11,
              borderBottomRightRadius: 11,
              marginLeft: 2,
              marginTop: -13,
              paddingTop: 13,
            }}>
            <ScrollView>
              {data.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={{
                      height: Util.getHeight(4.5),
                      width: '98%',
                      paddingTop: 5,
                      flexDirection: 'row',
                      paddingHorizontal: 15,
                      marginVertical: 5,
                      borderBottomColor: '#cccc',
                      borderBottomWidth: 0.3,
                    }}
                    onPress={() => {
                      onSelect(item, item.tag_number);
                      setShowOtion(false);
                    }}>
                    <Image
                      resizeMode="contain"
                      style={{
                        height: 25,
                        width: 25,
                        marginRight: 10,
                      }}
                      source={{
                        uri: item.animal_type.animal_type_profile_url,
                      }}></Image>
                    <Text
                      style={[Imp.GlobalStyle.fontSemiBold, {color: 'black'}]}>
                      {language === 'hi'
                        ? item.tag_number
                        : item.tag_number}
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

export default DropDownAnimalRecord;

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
