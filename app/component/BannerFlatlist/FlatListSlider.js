import React, {Component, createRef} from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
  Dimensions,
  Pressable,
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
} from 'react-native';
import Indicator from './Indicator';
import ChildItem from './ChildItem';
import LinearGradient from 'react-native-linear-gradient';
import Util from '../../utilities/util';

export default class FlatListSlider extends Component {
  slider = createRef();

  static defaultProps = {
    data: [],
    initialScrollIndex: 0,
    imageKey: 'image',
    local: false,
    width: Math.round(Dimensions.get('window').width),
    height: 180,
    separatorWidth: 0,
    loop: true,
    indicator: true,
    indicatorStyle: {},
    indicatorContainerStyle: {},
    indicatorActiveColor: '#3498db',
    indicatorInActiveColor: '#bdc3c7',
    indicatorActiveWidth: 6,
    animation: true,
    autoscroll: true,
    timer: 4000,
    onPress: {},
    contentContainerStyle: {},
    component: <ChildItem />,
    removeClippedSubviews: true,
  };

  constructor(props) {
    super(props);
    this.state = {
      index: this.props.initialScrollIndex,
      data: this.props.sliderData,
      update: '',
    };
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }

  componentDidMount() {
    // setTimeout(() => {
    //   this.setState({update: Math.random()});
    // }, 3000);

    if (this.props.sliderData) {
      if (this.props.onRef) {
        this.props.onRef(this);
      }
      if (this.props.autoscroll) {
        this.startAutoPlay();
      }
    }
  }

  componentWillUnmount() {
    if (this.props.sliderData) {
      if (this.props.onRef) {
        this.props.onRef(undefined);
      }
      if (this.props.autoscroll) {
        this.stopAutoPlay();
      }
    }
  }

  render() {
    const itemWidth = this.props.width;
    const separatorWidth = this.props.separatorWidth;
    const totalItemWidth = itemWidth + separatorWidth;
    return (
      <>
        {this.props.sliderData && (
          <View>
            <FlatList
            style={{width:Util.getWidth(100)}}
              ref={this.slider}
               windowSize={3}
              // initialNumToRender={5}
              // maxToRenderPerBatch={5}
              removeClippedSubviews={true}
              horizontal
              pagingEnabled={true}
              snapToInterval={totalItemWidth}
              decelerationRate="normal"
              bounces={true}
              contentContainerStyle={this.props.contentContainerStyle}
              showsHorizontalScrollIndicator={false}
              renderItem={({item, index}) => (
                <ImageBackground
                  resizeMode="contain"
                  source={{uri: item.banner_image_url}}
                  key={index}
                  style={styles.bannerContainer}>
                  <View style={styles.mainBanner}>
                    <View
                      style={{
                        justifyContent: 'center',
                        paddingLeft: 30,
                        paddingRight: 30,
                        width: '48%',
                      }}>
                      <Text
                        style={{
                          fontFamily: 'Poppins-Bold',
                          fontSize: 18,
                          color: '#fff',
                        }}>
                        {this.props.Language === 'hi'
                          ? item.title_hi
                          : item.title_en}
                      </Text>
                      <TouchableOpacity>
                        <LinearGradient
                          start={{x: 0, y: 0}}
                          end={{x: 5, y: 1}}
                          colors={['#B26006', '#F2C380', '#F0D49E']}
                          style={{
                            width: Util.getWidth(25),
                            height: Util.getHeight(4),
                            justifyContent: 'center',
                            paddingLeft: 10,
                            paddingRight: 10,
                            paddingTop: 4,
                            borderRadius: 20,
                            marginTop: 5,
                          }}>
                          <Text
                            style={{
                              fontFamily: 'Poppins-Bold',
                              textAlign: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontSize: 12,
                            }}>
                            {this.props.Language === 'hi'
                              ? item.action_title_hi
                              : item.action_title_en}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                </ImageBackground>
              )}
              ItemSeparatorComponent={() => (
                <View style={{width: this.props.separatorWidth}} />
              )}
              keyExtractor={(item, index) => item.toString() + index}
              onViewableItemsChanged={this.onViewableItemsChanged}
              viewabilityConfig={this.viewabilityConfig}
              getItemLayout={(data, index) => ({
                length: totalItemWidth,
                offset: totalItemWidth * index,
                index,
              })}
              data={this.props.sliderData}
            />
            
            {this.props.indicator && (
              <Indicator
                itemCount={this.props.sliderData.length}
                currentIndex={this.state.index % this.props.sliderData.length}
                indicatorStyle={this.props.indicatorStyle}
                indicatorContainerStyle={[
                  styles.indicatorContainerStyle,
                  this.props.indicatorContainerStyle,
                ]}
                indicatorActiveColor={this.props.indicatorActiveColor}
                indicatorInActiveColor={this.props.indicatorInActiveColor}
                indicatorActiveWidth={this.props.indicatorActiveWidth}
                style={{...styles.indicator, ...this.props.indicatorStyle}}
              />
            )}
          </View>
        )}
      </>
    );
  }

  onViewableItemsChanged = ({viewableItems, changed}) => {
    if (viewableItems.length > 0) {
      let currentIndex = viewableItems[0].index;
      if (
        currentIndex % this.props.sliderData.length ===
          this.props.sliderData.length - 1 &&
        this.props.loop
      ) {
        this.setState({
          index: currentIndex,
          data: [...this.props.sliderData, ...this.props.sliderData],
        });
      } else {
        this.setState({index: currentIndex});
      }

      if (this.props.currentIndexCallback) {
        this.props.currentIndexCallback(currentIndex);
      }
    }
  };

  viewabilityConfig = {
    viewAreaCoveragePercentThreshold: 100,
  };

  incrementSliderListIndex = () => {

    let newIndex = this.state.index + 1;
    // if (this.props.animation) {
    //   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    // }

    if (this.state.index < this.props.sliderData.length - 1) {

      this.setState({index: newIndex});
    } else {
      this.setState({index: 0});
    }
      //console.log('Length : ', newIndex % this.props.sliderData.length);

    this.slider.current.scrollToIndex({
      index: newIndex % this.props.sliderData.length,
      animated: true,
    });
  };

  decrementSliderListIndex = () => {
    // if (this.props.animation) {
    //   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeIn);
    // }
    if (this.state.index < this.props.sliderData.length - 1) {
      this.setState({index: this.state.index + 1});
    } else {
      this.setState({index: 0});
    }

    this.slider.current.scrollToIndex({
      index: this.state.index,
      animated: true,
    });
  };

  startAutoPlay = () => {
    this.sliderTimer = setInterval(
      this.incrementSliderListIndex,
      this.props.timer,
    );
  };

  stopAutoPlay = () => {
    if (this.sliderTimer) {
      clearInterval(this.sliderTimer);
      this.sliderTimer = null;
    }
  };
}

const styles = StyleSheet.create({
  indicatorContainerStyle: {
    marginTop: 8,
  },
  shadow: {
    ...Platform.select({
      ios: {
        shadowColor: 'grey',
        shadowOffset: {width: 3, height: 3},
        shadowOpacity: 0.4,
        shadowRadius: 10,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  bannerContainer: {
    justifyContent:'center',
    width: Util.getWidth(100),
    height: Util.getWidth(50),
  },
  mainBanner: {
    position: 'relative',
    flexDirection: 'row',
  },
});
