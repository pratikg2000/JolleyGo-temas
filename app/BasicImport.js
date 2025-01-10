import {GlobalStyle} from '../app/assets/css/globalStyle';
import {COLOR} from '../app/assets/css/colors';
import Image from '../app/assets/Images/imagePath/images';
import Util from '../app/utilities/util';
import FcmService from '../app/utilities/FcmService';
import {variableStrings, constants} from '../app/values/strings';

export const Imp = {
  GlobalStyle: GlobalStyle,
  COLOR: COLOR,
  Image: Image,
  Util: Util,
  Variable: variableStrings,
  Constant: constants,
  // FcmService: new FcmService()
};
