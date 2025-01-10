import React from 'react';
import { Text, View, ActivityIndicator, Platform, Image } from 'react-native';
import Styles from './style';
import { COLOR } from '../../assets/css/colors';
import { GlobalStyle } from '../../assets/css/globalStyle';
import { Imp } from '../../BasicImport';
import { StatusBar } from 'react-native';
import Util from '../../utilities/util';
import FastImage from 'react-native-fast-image';

export const LoaderIndicator = props => {
  return (
    <>
      <StatusBar
        hidden={false}
        backgroundColor={'black'}
        barStyle={Platform.OS === 'android' ? 'default' : 'light-content'}
      />
      <View style={[Styles.centerLoader]}>
        <View style={Styles.activityIndicatorWrapper}>
          <FastImage
            resizeMode="contain"
            style={{height: Util.getHeight(5), width: Util.getHeight(5)}}
            source={Imp.Image.spinner}
          />
        </View>
      </View>
    </>
  );
};
export const ViewLoaderIndicator = props => {
  const { value = 'Please wait...', color = COLOR.AppTheme.AppBackground } =
    props;
  const { loading } = true;
  return (
    <>
      <View style={[Styles.ViewCenterLoader]}>
        <View style={Styles.activityIndicatorWrapper}>
          <ActivityIndicator color={'black'} size="large" animating={loading} />
          <Text style={[Styles.colorText]}>{value}</Text>
        </View>
      </View>
    </>
  );
};


export const NoData = props => {
  const { styleView, styleText } = props;
  return (
    <View
      style={[GlobalStyle.noDataFound, styleView, { justifyContent: "center" }]}
    >
      <Text
        style={[
          GlobalStyle.fontBold,
          // GlobalStyle.fontBold,
          GlobalStyle.textCenter,

          ,
          { color: "white", fontSize: 15, justifyContent: "center" },
        ]}
      >
        No Data Available
      </Text>
    </View>
  );
};
export const SearchNoData = props => {
  const { styleView, styleText} = props;
  return (
    <View
      style={[GlobalStyle.noDataFound, styleView, {justifyContent: 'center'}]}>
      <Text
        style={[
          GlobalStyle.fontBold,
          // GlobalStyle.fontBold,
          GlobalStyle.textCenter,

          ,
          {color: 'white', fontSize: 15, justifyContent: 'center'},
        ]}>
        No search data here
      </Text>
    </View>
  );
};


export const RenderFooter = () => {
  return (
    <View
      style={{
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
      }}>
      <ActivityIndicator
        animating={true}
        color="#999999"
        style={{ marginLeft: 8 }}
      />
    </View>
  );
};

export const LoadingIndicator = props => {
  const {
    value = 'Please wait...',
    color = COLOR.AppTheme.AppBackground,
    bottom,
    height,
  } = props;
  const { loading } = true;
  return (
    <>
      <StatusBar
        hidden={false}
        backgroundColor={'rgba(52, 52, 52, 0.8)'}
        barStyle={Platform.OS === 'android' ? 'default' : 'light-content'}
      />
      <View
        style={{
          flex: 1,
          position: 'absolute',
          bottom: bottom,
          height: Imp.Util.getHeight(height),
          width: Imp.Util.getTotalWidth(),
          alignItems: 'center',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: 'white',
          zIndex: 1000,
        }}>
        <View style={Styles.activityIndicatorWrapper}>
          <ActivityIndicator color={'black'} size="large" animating={loading} />
          <Text style={[Styles.colorText]}>{value}</Text>
        </View>
      </View>
    </>
  );
};
