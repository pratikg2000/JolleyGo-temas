import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import Util from '../../utilities/util';
import {Imp} from '../../BasicImport';
const DropDownAnimalFilter = ({
  onSelect,
  value,
  label,
  data,
  heading,
  language,
}) => {
  const [showOption, setShowOtion] = useState(false);
  // console.log("Drop ",JSON.stringify(data))
  return (
    <View
      style={{
       marginLeft:20,
        width: '20%',
        justifyContent: 'center',
      }}>
    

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
              padding: 5,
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
                        paddingHorizontal: 2,
                        margin: 5,
                        borderBottomColor: 'black',
                        borderBottomWidth: 0.2,
                      }}
                      onPress={() => {
                        onSelect(item, item.id);
                        setShowOtion(false);
                      }}>
                      {item.animal_images[0]?.animal_profile_url && (
                        <Image
                          resizeMode="contain"
                          style={{
                            height: 25,
                            width: 25,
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
                          {color: 'black'},
                        ]}>
                        {language === 'hi' ? item.title_hi : item.title_en}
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

export default DropDownAnimalFilter;

const styles = StyleSheet.create({
  dropdownStyle: {
    borderColor: Imp.COLOR.ThemeTextGray,
    borderWidth: 1,
    flexDirection: 'row',
    height: Util.getHeight(4),
    backgroundColor: 'white',
    borderRadius: 12,
    justifyContent: 'space-between',
    paddingLeft: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    zIndex: 3,
  },
});
