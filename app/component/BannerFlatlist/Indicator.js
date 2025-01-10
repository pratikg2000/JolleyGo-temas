import React from 'react';
import {View, StyleSheet,Text} from 'react-native';
import Util from '../../utilities/util';

export default Indicator = ({
  itemCount,
  currentIndex,
  indicatorStyle,
  indicatorContainerStyle,
  indicatorActiveColor,
  indicatorInActiveColor,
  indicatorActiveWidth = 6,
}) => {
  return (
    <View style={[styles.container, indicatorContainerStyle]}>
      {renderIndicator(
        itemCount,
        currentIndex,
        indicatorStyle,
        indicatorActiveColor,
        indicatorInActiveColor,
        indicatorActiveWidth,
      )}
    </View>
  );
};

export const renderIndicator = (
  count,
  currentIndex,
) => {
  //console.log(count,currentIndex)
  let indicators = [];
  for (let i = 0; i < count; i++) {
    indicators.push(
      <>
        <Text
          key={i}
          style={i === currentIndex ? styles.dotActive : styles.dot}
          >
          ⬤
        </Text>
      </>,
    );
  }
  return indicators;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 8,
    marginRight: 5,
  },
  active: {},
  inactive: {},
  dotWrap: {
    position: 'absolute',
    alignSelf: 'center',
  },
  dotWrap: {
    position: 'absolute',
    bottom: Util.getHeight(-3.5),
    alignSelf: 'center',
  },
  dotBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    margin: 4,
    color: '#f4b43b',
    fontSize: 8,
    paddingHorizontal: 3.8,
    paddingTop: 2,
    borderWidth: 2,
    borderColor: '#f4b43b',
    textAlign: 'center',
    borderRadius: 50,
  },
  dot: {
    margin: 4,
    color: '#c57d4c',
  },
});
