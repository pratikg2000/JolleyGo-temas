import { StyleSheet } from 'react-native';
import { Imp } from '../../BasicImport';
import Util from '../../utilities/util';


const styles = StyleSheet.create({
  earningsBox: {
    minWidth: '90%',
    justifyContent: 'center',
    alignSelf: 'center',
    // height: Util.getHeight(37),
    marginBottom: 20,
    paddingVertical: 10,
    // backgroundColor: '#5b3d2c',
    margin: 0,
    borderWidth: 1,
    marginLeft: Util.getWidth(4),
    marginRight: Util.getWidth(4),
    borderRadius: 10,
    borderColor: '#c9c9c9',
  },
  heading: [
    Imp.GlobalStyle.fontSemiBold,
    Imp.GlobalStyle.fontS20,
    {
      color: 'black',
      textAlign: 'center',
      marginBottom: Util.getHeight(2),
      fontFamily: 'Poppins-Regular',
    },
  ],
  dateSelectorContainer: {
    flexDirection: 'row',
    marginHorizontal: 10,
  },
  dateSelectorText: [
    Imp.GlobalStyle.fontSemiBold,
    {
      textAlign: 'center',
      alignSelf: 'center',
      color: 'grey',
      fontSize: 12,
      fontFamily: 'Poppins-Regular',
    },
  ],
  selectedDate: [
    Imp.GlobalStyle.fontSemiBold,
    {
      textAlign: 'center',
      color: 'grey',
      fontSize: 10,
      fontFamily: 'Poppins-Regular',
    },
  ],
  dateSelector: {
    backgroundColor: 'white',
    alignSelf: 'flex-end',
    width: Util.getHeight(12),
    height: Util.getHeight(4),
    justifyContent: 'center',
    borderColor: 'white',
    borderRadius: 15,
    elevation: 5,
    marginTop: 10,
    marginBottom: 10,
    marginLeft: Util.getHeight(0.5),
    shadowColor: 'grey',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 5,
    overflow: 'visible',
  },
  FinalEarning: [
    Imp.GlobalStyle.fontSemiBold,
    Imp.GlobalStyle.fontS18,
    // Imp.GlobalStyle.fo,
    {
      color: 'black',
      textAlign: 'center',
      marginBottom: Util.getHeight(1),
      marginTop: Util.getHeight(2),
      fontFamily: 'Poppins-Regular',
    },
  ],
  symbol: [
    Imp.GlobalStyle.SubHeading,
    {fontSize: 20, fontFamily: 'Poppins-Regular', textAlign: 'center'},
  ],
  readMore: {
    width: Util.getWidth(35),
    alignSelf: 'center',
    padding: 0,
    marginBottom: 5,
  },
  profileBtn: {
    fontSize: 15,
    textAlign: 'center',
    paddingVertical: Util.getWidth(2),
    fontWeight: '500',
    color: '#fff',
    fontFamily: 'Poppins-Regular',
  },
});


export default styles;