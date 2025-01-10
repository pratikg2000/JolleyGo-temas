import React from 'react';
import {Style} from './styles';
import Util from '../../utilities/util';
import {COLOR} from '../../assets/css/colors';
import {View, Text, TouchableOpacity} from 'react-native';
import {GlobalStyle} from '../../assets/css/globalStyle';

export const ButtonCustomDialog = props => {
  let {
    label,
    onPress,
    styleView,
    styleText,
    iconLeft,
    iconRight,
    size,
    numberOfLines = 5,
    activeOpacity = 0.5,
    iconTypeLeft = 'feather',
    iconTypeRight = 'feather',
    iconColorLeft = COLOR.EXTRA_COLORS.GREY,
    iconColorRight = COLOR.EXTRA_COLORS.GREY,
    iconLeftStyle,
    iconRightStyle,
    iconLeftSize = 24,
    iconRightSize = 18,
  } = props;
  return (
    <TouchableOpacity
      activeOpacity={activeOpacity}
      onPress={onPress}
      delayPressIn={20}
      style={[Style.button, styleView]}>
      <View style={[Style.tbRow]}>
        
        <Text
          numberOfLines={numberOfLines}
          style={[
            Style.buttonText,
            {
              fontSize: Util.normalize(13),
              marginLeft: iconRight && Util.normalize(20),
              marginRight: iconLeft && Util.normalize(20),
            },
            styleText,
          ]}
          ellipsizeMode="tail">
          {label}
        </Text>
        
      </View>
    </TouchableOpacity>
  );
};

export function LinkButton(props) {
  let {style, onPress, label, textStyle, activeOpacity = 1} = props;

  return (
    <TouchableOpacity
      activeOpacity={activeOpacity}
      onPress={onPress}
      style={[GlobalStyle.justifyCenter, style]}>
      <Text
        style={[
          GlobalStyle.fontBold,
          GlobalStyle.fontMedium,
          GlobalStyle.textAlignVerticalCenter,
          GlobalStyle.textTheme,
          textStyle,
        ]}
        numberOfLines={1}
        ellipsizeMode="tail">
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export function ErrorText(props) {
  let {label, textStyle} = props;
  return (
    <Text
      style={[
        GlobalStyle.fontLight,
        GlobalStyle.fontSmall,
        GlobalStyle.textRed,
        GlobalStyle.mt2,
        {width: '90%'},
        textStyle,
      ]}>
      {label}
    </Text>
  );
}

export function ErrorTextField(props) {
  let {label, textStyle,visible} = props;
  return (
    visible && (
      <Text
        style={[
          GlobalStyle.fontLight,
          GlobalStyle.fontSmall,
          GlobalStyle.textRed,
          {width: '90%', marginLeft: Util.getWidth(3)},
          textStyle,
        ]}>
        {label}
      </Text>
    )
  );
}
