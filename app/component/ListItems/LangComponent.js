import {View, Text, Image} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Imp} from '../../BasicImport';
import FastImage from 'react-native-fast-image';

const LangComponent = props => {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={[
        Imp.GlobalStyle.alignItemsCenter,
        Imp.GlobalStyle.flexRow,
        {
          elevation: 5,
          height: Imp.Util.getHeight(8),
          padding: 10,
          margin: 15,
          alignItems: 'center',
          justifyContent: 'center',
          width: '90%',
          borderRadius: 10,
          alignSelf: 'center',
          backgroundColor: 'white',
        },
      ]}>
      <View
        style={{
          flex: 0.2,
          height: '100%',
          justifyContent: 'center',
        }}>
        <FastImage
          source={
            props.status ? Imp.Image.radio_active : Imp.Image.radio_inactive
          }
        />
      </View>

      <View
        style={{
          flex: 0.6,
          height: '100%',
          justifyContent: 'center',
        }}>
        <Text style={{fontSize: 16,color:'black',fontFamily:'Poppins-Regular'}}>{props.name}</Text>
      </View>

      <View
        style={{
          flex: 0.2,
          height: '100%',
          justifyContent: 'center',
        }}>
        <FastImage source={Imp.Image.logo} />
      </View>
    </TouchableOpacity>
  );
};

export default LangComponent;
