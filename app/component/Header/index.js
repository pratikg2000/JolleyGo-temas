import React from 'react';
import {Style} from './styles';
import Util from '../../utilities/util';
import {COLOR} from '../../assets/css/colors';
import {Icons} from '../Icon/index';
import {View, Text, TouchableOpacity} from 'react-native';
import {GlobalStyle} from '../../assets/css/globalStyle';
import {Imp} from '../../BasicImport';
import FastImage from 'react-native-fast-image';

export const ButtonCustom = props => {
  let {
    label,
    onPress,
    styleView,
    styleText,
    iconLeft,
    iconRight,
    numberOfLines = 5,
    activeOpacity = 0.5,
    iconTypeLeft = 'feather',
    iconTypeRight = 'feather',
    iconColorLeft = COLOR.EXTRA_COLORS.WHITE,
    iconColorRight = COLOR.EXTRA_COLORS.WHITE,
    iconLeftStyle,
    iconRightStyle,
    iconLeftSize = 15,
    iconRightSize = 15,
  } = props;
  return (
    <View
      style={[
        Imp.GlobalStyle.fullWidth,
        Imp.GlobalStyle.alignItemsCenter,
        Imp.GlobalStyle.flexRow,
        {height: Imp.Util.getHeight(8.5), justifyContent: 'center'},
      ]}>
      <View
        style={[
          {
            flex: 1,
            flexDirection: 'row',
            width: '100%',
            height: '35%',
            marginHorizontal: '5%',
          },
        ]}>
        <Icons
          onPress={() => {
            props.navigation.goBack();
          }}
          name="arrow-left"
          type="material-community"
          color="#000"
          size={Imp.Util.normalize(20)}
          style={[
            {
              alignSelf: 'flex-start',
              paddingLeft: '1%',
              paddingRight: '1%',
            },
          ]}
        />

        <View
          style={[
            {
              marginLeft: Imp.Util.getHeight(2),
              flexDirection: 'row',
              alignContent: 'center',
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'flex-start',
            },
          ]}>
          <Text
            style={[
              Imp.GlobalStyle.fontS15,
              Imp.GlobalStyle.textLeft,
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontSemiBold,

              {color: '#000000'},
              {
                marginTop: Imp.Util.getHeight(0.35),
                justifyContent: 'center',
                alignContent: 'flex-start',
                alignSelf: 'flex-start',
              },
            ]}>
            Participants
          </Text>
        </View>

        <View
          style={[
            {
              flex: 1,
              flexDirection: 'row',
              height: Imp.Util.getHeight(20),
              justifyContent: 'flex-end',
              flexWrap: 'wrap',
            },
          ]}>
          <Icons
            type="material-community"
            color={'#757575'}
            name="bell"
            size={Imp.Util.normalize(22)}
            style={[{marginRight: Imp.Util.normalize(15)}]}
          />

          <FastImage
            resizeMode={'contain'}
            style={[
              {justifyContent: 'center', alignSelf: 'center'},
              {
                height: Imp.Util.getHeight(3.5),
                width: Imp.Util.getHeight(3.5),
              },
            ]}
            source={Imp.Image.lady}
          />
        </View>
      </View>
    </View>
  );
};
