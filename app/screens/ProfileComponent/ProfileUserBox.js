import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Util from '../../utilities/util';
import {Imp} from '../../BasicImport';
import LinearGradient from 'react-native-linear-gradient';
const HEIGHT = Dimensions.get('window').height;
const WIDTH = Dimensions.get('window').width;
import dynamicLinks from '@react-native-firebase/dynamic-links';

const ProfileUserBox = props => {
  const {
    img,
    image,
    Name,
    Address,
    Email,
    phone,
    setShowPopup,
    askLogout,
    ReferralCode,
    navigation,
  } = props;
  const [referList, setReferList] = useState([]);
  const [url, setUrl] = useState('');
  const [, forceUpdate] = useState();

  useEffect(() => {
    async function fetchLang() {
      // You can await here
      // const getLink = await generateLink();
      // setUrl(getLink);
      // console.log(getLink,ReferralCode)
      // forceUpdate(Math.random())
      // Util.onShare(getLink);
    }
    fetchLang();
  }, []);
  useEffect(() => {
    Imp.Util.call_get_with_uri_param(Imp.Constant.GET_REFER_USER, callback);
  }, []);
  const callback = res => {
    // console.log(res)
    setReferList(res.data);
  };

  const generateLink = async () => {
    // console.log(userDetails?.data?.referral_code);
    try {
      const link = await dynamicLinks().buildShortLink(
        {
          link: `https://tabelawala.page.link/NLtk?referCode=${ReferralCode}`,
          domainUriPrefix: 'https://tabelawala.page.link',
          android: {
            packageName: 'com.tabelawala',
          },
          //  ios: {
          //    appStoreId: '123456789',
          //    bundleId: 'com.tabelawala',
          //  },
        },
        dynamicLinks.ShortLinkType.DEFAULT,
      );

      console.log('link:', link);
      return link;
    } catch (error) {
      console.log('Generating Link Error:', error);
    }
  };

  const referUrl = async () => {
    try {
      const getLink = await generateLink();
      Util.onShare(getLink);
    } catch (error) {
      console.log('Sharing Error:', error);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        width: '96%',
        justifyContent: 'center',
        alignSelf: 'center',
        marginLeft: '7%',
        borderRadius: 22,
      }}>
      <ImageBackground
        style={{
          width: '100%',
          padding: 15,
        }}
        resizeMode="stretch"
        source={Imp.Image.background}>
        <View style={{marginLeft: Util.getWidth(3)}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
            }}>
            <View
              style={{
                justifyContent: 'center',
                flexDirection: 'row',
                alignContent: 'center',
                height: Util.getHeight(15),
                alignItems: 'center',
                alignSelf: 'center',
              }}>
              <Image
                style={{
                  width: Util.getHeight(12),
                  height: Util.getHeight(12),
                  justifyContent: 'center',
                  borderRadius: Util.getHeight(12),
                }}
                resizeMode="contain"
                source={{uri: img}}
              />
              <TouchableOpacity
                activeOpacity={1}
                onPress={setShowPopup}
                style={{
                  top: Util.getHeight(2),
                  right: Util.getHeight(-0.5),
                  justifyContent: 'center',
                  position: 'absolute',
                  backgroundColor: 'white',
                  width: Util.getHeight(4),
                  height: Util.getHeight(4),
                  borderRadius: Util.getHeight(4),
                  borderWidth: 2,
                  borderColor: '#79401D',
                }}>
                <Image
                  style={{
                    width: Util.getHeight(2),
                    height: Util.getHeight(2),
                    justifyContent: 'center',
                    alignSelf: 'center',
                  }}
                  resizeMode="contain"
                  source={Imp.Image.edit}
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: 'column',
                justifyContent: 'center',
              }}>
              {/* <View style={{flexDirection: 'row'}}>
                <TouchableOpacity
                  onPress={referUrl}
                  style={{
                    justifyContent: 'center',
                    alignSelf: 'center',
                    marginBottom: Util.getHeight(1.5),
                  }}
                  activeOpacity={0.6}>
                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 5, y: 1}}
                    colors={['#B26006', '#F2C380', '#F0D49E']}
                    style={styles.share}>
                    <View style={styles.profileGifContainer}>
                      <Image
                        source={Imp.Image.shareGif}
                        style={styles.profileGifBtImg}
                      />
                    </View>
                    <Text style={styles.profileBtn}>{Languages.share}</Text>
                  </LinearGradient>
                </TouchableOpacity>
                <View
                  style={{
                    backgroundColor: 'green',
                    flexDirection: 'row',
                    height: 33,
                    alignItems: 'center',
                    borderRadius: 20,
                    paddingHorizontal: 6,
                  }}>
                  <View style={styles.profileGifContainer}>
                    <Image
                      source={Imp.Image.refral}
                      style={styles.profileGifBtImg}
                    />
                  </View>
                  <Text style={styles.profileBtn}>{ReferralCode}</Text>
                </View>
              </View> */}
              <TouchableOpacity activeOpacity={0.6} onPress={askLogout}>
                <View style={styles.logout}>
                  <View style={styles.profileGifContainer}>
                    <Image
                      resizeMode="center"
                      source={Imp.Image.exit}
                      style={{width: 12, height: 12, alignSelf: 'center'}}
                    />
                  </View>
                  
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('Refer')}
                style={{
                  backgroundColor: 'green',
                  marginLeft: Util.getWidth(4),
                  borderRadius: 15,
                  marginTop: 10,
                }}
                activeOpacity={0.5}>
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: '900',
                    paddingVertical: 10,
                    paddingHorizontal: 15,
                    color: '#fff',
                    fontFamily: 'Poppins-Bold',
                  }}>
                 
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{flexDirection: 'column', marginTop: -5}}>
            <Text
              style={[
                Imp.GlobalStyle.fontSemiBold,
                {fontSize: 20, color: '#fff', fontFamily: 'Poppins-Regular'},
              ]}>
              {Name}
            </Text>
            <View style={{marginTop: 3}}></View>
            {Address ? (
              <View style={{flexDirection: 'row', marginBottom: 5}}>
                <View
                  style={{
                    width: Util.getWidth(6),
                    height: Util.getWidth(6),
                    borderRadius: Util.getHeight(6),
                    borderWidth: 2,
                    justifyContent: 'center',
                    borderColor: '#9F755C',
                  }}>
                  <Image
                    resizeMode="contain"
                    source={Imp.Image.map}
                    style={styles.iconStyle}
                  />
                </View>
                <Text
                  style={[
                    Imp.GlobalStyle.fontSemiBold,
                    {
                      marginLeft: 5,
                      fontSize: 13,
                      width: '82%',
                      justifyContent: 'center',
                      alignSelf: 'center',
                      color: '#fff',
                      fontFamily: 'Poppins-Regular',
                    },
                  ]}>
                  {Address}
                </Text>
              </View>
            ) : (
              <></>
            )}
            {Email ? (
              <View
                style={{
                  flexDirection: 'row',
                  marginLeft: 0,
                  marginVertical: 5,
                  marginBottom: 5,
                }}>
                <View
                  style={{
                    width: Util.getWidth(6),
                    height: Util.getWidth(6),
                    borderRadius: Util.getHeight(6),
                    borderWidth: 2,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderColor: '#9F755C',
                  }}>
                  <Text
                    style={[
                      styles.iconStyle,
                      {
                        color: '#fff',
                        fontWeight: '700',
                        textAlign: 'center',
                        fontSize: 12.5,
                        fontFamily: 'Poppins-Bold',
                      },
                    ]}>
                    @
                  </Text>
                </View>
                <Text
                  style={[
                    Imp.GlobalStyle.fontSemiBold,
                    {
                      marginLeft: 5,
                      fontSize: 13,
                      justifyContent: 'center',
                      alignSelf: 'center',
                      color: '#fff',
                      fontFamily: 'Poppins-Regular',
                    },
                  ]}>
                  {Email}
                </Text>
              </View>
            ) : (
              <></>
            )}
            <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  width: Util.getWidth(6),
                  height: Util.getWidth(6),
                  borderRadius: Util.getHeight(6),
                  borderWidth: 2,
                  justifyContent: 'center',

                  borderColor: '#9F755C',
                }}>
                <Image
                  resizeMode="contain"
                  source={Imp.Image.call}
                  style={styles.iconStyle}
                />
              </View>
              <Text
                style={[
                  Imp.GlobalStyle.fontSemiBold,
                  {
                    marginLeft: 5,
                    fontSize: 13,
                    color: '#fff',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    fontFamily: 'Poppins-Regular',
                  },
                ]}>
                {phone}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginTop: 10,
                alignItems: 'center',
              }}>
              {referList.map((item, key) =>
                key > 1 ? (
                  <></>
                ) : (
                  <View key={key} style={{marginLeft: key > 0 ? -18 : 0}}>
                    <Image
                      resizeMode="contain"
                      source={{uri: item?.user?.profile?.profile_photo_url}}
                      style={{width: 30, height: 30, borderRadius: 50}}
                    />
                  </View>
                ),
              )}
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default ProfileUserBox;

const styles = StyleSheet.create({
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7d431f',
    paddingHorizontal: 7,
    marginHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'white',
    overflow: 'hidden',
    height: WIDTH * 0.08,
    marginRight: WIDTH * 0.02,
    maxWidth: 110,
  },

  box: {
    height: Imp.Util.getHeight(7),
    borderRadius: 5,
    padding: 12,
    margin: 5,
    alignItems: 'center',
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  share: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7d431f',
    paddingHorizontal: 10,
    marginLeft: 20,
    borderRadius: 20,
    overflow: 'hidden',
    height: WIDTH * 0.08,
    marginRight: WIDTH * 0.01,
  },
  profileGifContainer: {
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderRadius: 50,
    width: WIDTH * 0.055,
    height: WIDTH * 0.055,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileGifBtImg: {
    width: WIDTH * 0.06,
    height: WIDTH * 0.06,
  },
  iconStyle: {
    justifyContent: 'center',
    alignSelf: 'center',
    width: Util.getWidth(2.5),
    height: Util.getHeight(2.5),
    // tintColor: '#EAAA39',
    tintColor: '#fff',
  },
  pageHeading: {
    fontSize: 25,
    color: '#000',
    fontWeight: '700',
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
  },
  profileBtn: {
    fontSize: 11,
    marginHorizontal: 5,
    fontWeight: '900',
    color: '#fff',
    fontFamily: 'Poppins-Bold',
  },
  ModalInsideView: {
    zIndex: 1000,
    backgroundColor: 'white',
    height: Imp.Util.getHeight(35),
    width: '90%',
    // padding: Imp.Util.getWidth(2),
    // paddingHorizontal: Imp.Util.getWidth(2.5),
    borderRadius: 6,
  },
  circle: {
    marginTop: Imp.Util.getHeight(5),
    justifyContent: 'center',
    width: Imp.Util.getHeight(12),
    height: Imp.Util.getHeight(12),
    borderRadius: Imp.Util.getHeight(12) / 2,
    backgroundColor: '#12880F',
  },
  form: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  formField: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 45,
  },
  formLabel: {
    color: 'black',
    fontWeight: '700',
    fontFamily: 'Poppins-Bold',
  },
  phoneNum: {
    marginTop: 10,
    fontWeight: '700',
  },
  textInput: {
    color: 'black',
    borderColor: '#ccc',
    borderBottomWidth: 1,
    width: WIDTH * 0.72,
    paddingVertical: 0,
    fontFamily: 'Poppins-Regular',
  },
  profileImageContainer: {
    backgroundColor: '#ddd',
    padding: 15,
    borderRadius: 100,
  },
  profileImage: {
    resizeMode: 'contain',
    width: WIDTH * 0.19,
    height: WIDTH * 0.19,
    alignSelf: 'center',
    borderRadius: 50,
  },
  btn: {
    flexDirection: 'row',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  btnDisableCover: {
    marginLeft: 'auto',
    marginRight: 'auto',
    height: WIDTH * 0.08,
    justifyContent: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 20,
    marginTop: 5,
    backgroundColor: '#888',
  },
  btnDisable: {
    textAlign: 'center',
    color: 'white',
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 30,
    fontFamily: 'Poppins-Bold',
  },
});
