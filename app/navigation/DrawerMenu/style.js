import {StyleSheet} from 'react-native';
import {Imp} from '../../screens/BasicImport';

export const Styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'absolute',
    left: 0,
    zIndex: 1,
    backgroundColor: Imp.COLOR.APP_THEME,
    alignItems: 'center',
  },
  sidebarBG: {
    width: '90%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topSidebar: {
    maxHeight: Imp.Util.normalize(20),
    minHeight: Imp.Util.normalize(10),
    alignItems: 'center',
    width: '100%',
    flexDirection: 'row',
    borderBottomColor: Imp.COLOR.EXTRA_COLORS.GREY,
    borderBottomWidth: 1,
  },
  middleSidebar: {
    width: '100%',
    flex: 1,
  },
  menu: {
    width: '80%',
    alignSelf: 'center',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: Imp.Util.normalize(3.5),
    borderBottomColor: Imp.COLOR.EXTRA_COLORS.GREY,
    borderBottomWidth: 1,
  },
  menuIcon: {
    width: Imp.Util.normalize(3),
    height: Imp.Util.normalize(3),
  },
  menuText: {
    color: Imp.COLOR.white,
    marginHorizontal: Imp.Util.normalize(1),
  },
  menuBottomText: {
    color: Imp.COLOR.EXTRA_COLORS.WHITE,
    textAlign: 'center',
    alignSelf: 'center',
    alignContent: 'center',
  },
  userImage: {
    width: Imp.Util.normalize(10),
    height: Imp.Util.normalize(10),
    backgroundColor: Imp.COLOR.APP_THEME,
    borderRadius: Imp.Util.normalize(10),
    overflow: 'hidden',
  },
  icon: {
    height: 20,
    width: 20,
  },
  flex1_5: {
    flex: 1.5,
  },
  navItemStyle: {
    padding: 10,
  },
  sectionHeadingStyle: {
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  footerContainer: {
    padding: 20,
    backgroundColor: Imp.COLOR.EXTRA_COLORS.WHITE,
  },
  menuBox: {
    height: 60,
  },
  container_text: {
    flex: 1,
    flexDirection: 'column',
    marginLeft: 2,
    justifyContent: 'center',
    height: 50,
    width: 200,
  },
  container_left: {
    flex: 1,
    flexDirection: 'column',
    marginLeft: 5,
    justifyContent: 'center',
  },
  description: {
    fontSize: 11,
    fontStyle: 'italic',
  },
  iconContainer: {
    width: 40,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photo: {
    height: Imp.Util.normalize(45),
    width: Imp.Util.normalize(45),
    borderRadius: 50,
  },
  icon: {
    height: 18,
  },
  bottomContainer: {
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    marginVertical: Imp.Util.normalize(2),
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
  },
  flex_2: {
    flex: 2,
  },
  childContainer: {
    flex: 1,
    width: '100%',
  },
  removeMarginPaddings: {
    margin: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    marginBottom: 0,
    borderRadius: 0,
    padding: 0,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 0,
    paddingRight: 0,
  },
  borderGap: {
    borderBottomColor: Imp.COLOR.EXTRA_COLORS.GREY,
    borderBottomWidth: 1,
    height: Imp.Util.normalize(8),
    justifyContent: 'center',
  },
});
