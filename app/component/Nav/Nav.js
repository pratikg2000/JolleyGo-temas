import {
  View,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  Keyboard,
  Platform,
} from 'react-native';
import { StyleSheet } from 'react-native';
import { Imp } from '../../BasicImport';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Icons } from '../Icon';
import CustomStatusBar from '../CustomStatusBar';
import Util from '../../utilities/util';
import { useSelector } from 'react-redux';
import FastImage from 'react-native-fast-image';

const WIDTH = Dimensions.get('window').width;

const Nav = (props) => {
  const navigation = useNavigation();
  const { backgroundColor, color, title, navContainerStyle, NavBtn, route } = props;
  const count = useSelector(state => state.auth.count);

  const Dashboard = (
    <>
      <View
        style={{
          marginTop: Util.getHeight(2),
          backgroundColor: '#1B38A5',
          height: Util.getHeight(5),
          alignContent: 'center',
          justifyContent: 'center',
        }}
        onPress={() => navigation.navigate('App')}>
        <TouchableOpacity
          onPress={() => {
            Keyboard.dismiss();
            navigation.toggleDrawer();
          }}>
          <Image
            source={Imp.Image.drawer}
            style={{
              height: 25,
              width: 25,
              alignSelf: 'center',
              marginBottom: 5,
            }}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.rightSide}>
        <TouchableOpacity
          style={[
            {
              alignSelf: 'center',
              justifyContent: 'center',
            },
          ]}
          onPress={() => {
            // readNotification();
             navigation.navigate('Search');
          }}>
          <Image
            source={Imp.Image.search}
            style={{
              height: 25,
              width: 25,
              alignSelf: 'center',
              marginTop: 7,
            }}
          />
        </TouchableOpacity>
        {/* <TouchableOpacity
          activeOpacity={0.5}
          style={[styles.iconOuter, { borderWidth: 1, borderColor: '#000' }]}
          onPress={() => navigation.navigate('Profile')}>
          <Image source={Imp.Image.user} style={styles.icon} />
        </TouchableOpacity> */}
      </View>
    </>
  );
  const nav = (
    <>
      <View
        style={{
          width: '100%',
          backgroundColor: backgroundColor ? backgroundColor : '#1B38A5',
          justifyContent: 'center',
          height:
            Platform.OS === 'android' ? Util.getHeight(6) : Util.getHeight(7),
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            alignContent: 'center',
          }}>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              alignContent: 'center',
            }}>
            <View style={styles.backBtn}>
              <Icons
                onPress={() => {
                  if (route) {
                    navigation.navigate(route);
                  } else {
                    navigation.goBack();
                  }
                }}
                name="arrow-left"
                type="material-community"
                color="white"
                size={Imp.Util.normalize(20)}
                style={[
                  {
                    paddingRight: 5,
                    width: 40,
                    alignSelf: 'flex-start',
                  },
                ]}
              />
            </View>
            <Text
              style={[
                styles.navTitle,
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontSemiBold,
                Imp.GlobalStyle.fontS15,
                {
                  color: color ? color : '#fff',
                  marginLeft: 7,
                },
              ]}>
              {title}
            </Text>
          </View>
          <View>{NavBtn ? <NavBtn /> : <></>}</View>
        </View>
      </View>
    </>
  );
  return (
    <View
      style={[
        navContainerStyle,
        {backgroundColor: backgroundColor ? backgroundColor : '#1B38A5'},
      ]}>
      <CustomStatusBar background={'#1B38A5'} />
      <View style={[styles.nav]}>
        <View style={[styles.navContent]}>
          {props.Dashboard ? Dashboard : nav}
        </View>
      </View>
    </View>
  );
};

export default Nav;

const styles = StyleSheet.create({
  nav: {},
  navTitle: {
    color: '#000',
    fontSize: 18,
    fontWeight: '600',
    paddingTop: 2,
  },
  menu: {
    resizeMode: 'contain',
    width: Util.getWidth(10),
    height: Util.getWidth(10),
  },
  backBtn: {
    justifyContent: 'center',
    alignContent: 'center',
    alignSelf: 'center',
  },
  navContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  rightSide: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    alignContent:'center'
  },
  iconOuter: {
    padding: 10,
    backgroundColor: '#fff',
    elevation: 8,
    borderRadius: 50,
    marginLeft: 10,
  },
  icon: {
    resizeMode: 'contain',
    width: 17,
    height: 17,
  },
  logoImage: {
    width: WIDTH * 0.2,
    height: WIDTH * 0.13,
    resizeMode: 'contain',
  },
  btn: {
    borderRadius: 20,
    backgroundColor: '#fff',
    elevation: 10,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    paddingHorizontal: 18,
    paddingVertical: 9,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    fontFamily: 'Poppins-SemiBold',
  },
});
