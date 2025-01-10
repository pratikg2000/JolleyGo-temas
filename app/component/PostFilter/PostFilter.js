import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Imp } from '../../BasicImport';
import Util from '../../utilities/util';
import FastImage from 'react-native-fast-image';

export default function PostFilter({ types, pressFilter, Language, curFilter }) {
  let data = types || [];

  return (
    <View style={{ flex:1,marginTop:Util.getHeight(-0.5)}}>
      <View style={styles.filterContainer}>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {data.map(item => {
            return (
              <TouchableOpacity
                activeOpacity={0.8}
                key={item.id}
                style={[
                  styles.filterItem,
                  {
                    borderWidth: 2,
                    borderColor:
                      curFilter.filter == item.id ? '#e4a337' : 'transparent',
                  },
                ]}
                onPress={() => pressFilter(item)}>
                <FastImage
                  source={{uri: item.animal_type_profile_url}}
                  resizeMode="cover"
                  style={styles.filterImage}
                />
                {Language === 'hi' ? (
                  <Text style={[styles.filterName]}>{item.name_hi}</Text>
                ) : (
                  <Text style={[styles.filterName]}>{item.name_en}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterLogoContainer: {
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  filterLogo: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginRight: 10,
  },
  filterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 50,
    marginRight: 10,
    marginLeft: 5,
    shadowColor: 'grey',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 12,
    overflow: 'visible',

    marginVertical: 5,
    borderTopWidth: 0.9,
    paddingLeft: 30,
    paddingVertical: 5,
  },
  filterImage: {
    width: 35,
    height: 35,
    borderRadius: 35,
    resizeMode: 'contain',
    position: 'absolute',
    borderRadius: 50,
  },
  filterName: {
    fontFamily: 'Poppins-Regular',
    paddingLeft: 15,
    paddingRight: 25,
    fontSize: Util.getWidth(3),
    fontWeight: '700',
    color: 'black',
  },
});
