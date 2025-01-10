import {StyleSheet} from 'react-native';
import Util from '../../utilities/util';
import {COLOR} from '../../assets/css/colors';

export const Style = StyleSheet.create({
  buttonText: {
    color: COLOR.EXTRA_COLORS.WHITE,
    width: '100%',
    textAlign: 'center',
  },
  tbRow: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  font14: {
    fontSize: Util.normalize(1),
  },
  themeButton: {
    justifyContent: 'center',
    borderRadius: Util.normalize(20),
    backgroundColor: COLOR.WHITE,
    minWidth: Util.getWidth(20),
    height: Util.normalize(20),
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: Util.normalize(10),
  },
  button: {
    justifyContent: 'center',
    borderRadius: Util.normalize(5),
    backgroundColor: COLOR.WHITE,
    borderColor: '#757575',
    borderWidth: 1,
    width: '90%',
    height: Util.normalize(45),
    alignItems: 'flex-start',
    alignSelf: 'center',
    marginVertical: Util.normalize(10),
  },
  buttonText: {
    fontWeight: '400',
    color: COLOR.EXTRA_COLORS.BLACK,
    textAlign: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  iconLeft: {
    marginLeft: Util.normalize(20),
    marginRight: Util.normalize(15),
  },
  iconRight: {
    width: Util.normalize(15),
    height: Util.normalize(15),
    marginRight: Util.normalize(15),
    marginLeft: Util.normalize(5),
  },
});
