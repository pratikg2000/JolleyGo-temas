import React from "react";
import { Style } from "./styles";
import Util from "../../utilities/util.js";
import { COLOR } from "../../assets/css/colors";
import { Icons } from "../Icon/index";
import { View, Text, TouchableOpacity } from "react-native";
import { GlobalStyle } from "../../assets/css/globalStyle";
import { Imp } from "../../BasicImport";

export const ButtonCustom = (props) => {
  let {
    label,
    onPress,
    styleView,
    styleText,
    iconLeft,
    iconRight,
    numberOfLines = 5,
    activeOpacity = 0.5,
    iconTypeLeft = "feather",
    iconTypeRight = "feather",
    iconColorLeft = COLOR.EXTRA_COLORS.WHITE,
    iconColorRight = COLOR.EXTRA_COLORS.WHITE,
    iconLeftStyle,
    iconRightStyle,
    iconLeftSize = 15,
    iconRightSize = 15,
    height,
  } = props;
  return (
    <TouchableOpacity
      activeOpacity={activeOpacity}
      onPress={onPress}
      delayPressIn={20}
      style={[
        Style.button,
        styleView,
        {
          bottom: 0,
          borderRadius: 8,
          height: height,
          // width: width,
        },
      ]}
    >
      <View style={[Style.tbRow]}>
        {iconLeft ? (
          <Icons
            name={iconLeft}
            type={iconTypeLeft}
            color={iconColorLeft}
            size={iconLeftSize}
            style={[Style.iconLeft, iconLeftStyle]}
          />
        ) : null}
        <Text
          numberOfLines={numberOfLines}
          style={[
            Style.buttonText,
            Imp.GlobalStyle.fontSemiBold,
            {
              fontSize: Util.normalize(14),
              marginLeft: iconRight && Util.normalize(20),
              marginRight: iconLeft && Util.normalize(20),
            },
            styleText,
            {
              fontSize: Util.normalize(14),
              borderRadius: 8,
            },
          ]}
          ellipsizeMode="tail"
        >
          {label}
        </Text>
        {iconRight ? (
          <Icons
            name={iconRight}
            type={iconTypeRight}
            color={iconColorRight}
            size={iconRightSize}
            style={[Style.iconRight, iconRightStyle]}
          />
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export function LinkButton(props) {
  let { style, onPress, label, textStyle, activeOpacity = 1 } = props;

  return (
    <TouchableOpacity
      activeOpacity={activeOpacity}
      onPress={onPress}
      style={[GlobalStyle.justifyCenter, style]}
    >
      <Text
        style={[
          GlobalStyle.fontBold,
          GlobalStyle.fontMedium,
          GlobalStyle.textAlignVerticalCenter,
          GlobalStyle.textTheme,
          textStyle,
        ]}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
export function SubmitButton(props) {
  let {
    style,
    onPress,
    label,
    textStyle,
    height,
    width,
    borderRadius,
    margin,
  } = props;

  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={{
        opacity: 0.9,
        width: width,
        height: height,
        margin: margin,
        alignSelf: "center",
        justifyContent: "center",
        elevation: 5,
        backgroundColor: "#6082B6",
        borderRadius: borderRadius,
      }}
    >
      <Text
        style={{
          justifyContent: "center",
          alignSelf: "center",
          color: "white",
          fontSize: 20,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export function ErrorText(props) {
  let { label, textStyle } = props;
  return (
    <Text
      style={[
        GlobalStyle.fontLight,
        GlobalStyle.fontSmall,
        GlobalStyle.textRed,
        GlobalStyle.mt2,
        { width: "90%" },
        textStyle,
      ]}
    >
      {label}
    </Text>
  );
}
export function ActionButton(props) {
  let {
    style,
    onPress,
    label,
    textStyle,
    height,
    width,
    borderRadius,
    disabled,
    margin,
  } = props;

  return (
    <TouchableOpacity
      onPress={props.onPress}
      disabled={disabled}
      style={{
        opacity: disabled ? 0.5 : 0.9,
        width: width,
        height: height,
        margin: margin,
        alignSelf: "center",
        justifyContent: "center",
        elevation: 5,
        backgroundColor: "#070B1F",
        borderRadius: borderRadius,
      }}
    >
      <Text
        style={{
          justifyContent: "center",
          alignSelf: "center",
          color: "white",
          fontSize: 20,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
