import React from 'react';
import {View, Modal, TouchableOpacity} from 'react-native';
import {Style} from './Style';

export function ShowModal(props) {
  const {showModal, closeModal, modal} = props;

  return (
    <>
      <View style={Style.container}>
        <Modal
          animationType={'none'}
          visible={showModal}
          onRequestClose={() => {
            closeModal;
          }}
          transparent={true}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={closeModal}
            style={Style.modalBackground}>
            <View
              onStartShouldSetResponder={() => true}
              style={Style.innerContainer}>
              {modal}
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    </>
  );
}

{
  /* <ShowModal
  showModal={showModal}
  closeModal={() => {
    setShowModal(false);
    alert("close");
  }}
  modal={modalCode()}
/>; */
}
